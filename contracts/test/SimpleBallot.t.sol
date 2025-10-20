// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {Test} from "forge-std/Test.sol";
import {SimpleBallot} from "../src/SimpleBallot.sol";
import {VotingToken} from "../src/VotingToken.sol";

contract SimpleBallotTest is Test {
    SimpleBallot public election;
    VotingToken public token;
    
    address public owner = address(0x1);
    address public voter1 = address(0x2);
    address public voter2 = address(0x3);
    address public voter3 = address(0x4);
    address public candidate1 = address(0x5);
    address public candidate2 = address(0x6);
    address public candidate3 = address(0x7);
    
    uint256 public constant INITIAL_SUPPLY = 1000000 * 10**18;
    uint256 public constant MIN_VOTING_POWER = 100 * 10**18;
    
    function setUp() public {
        // Déployer le token de vote
        token = new VotingToken();
        
        // Déployer le contrat d'élection avec le bon owner
        vm.startPrank(owner);
        election = new SimpleBallot(address(token), MIN_VOTING_POWER);
        vm.stopPrank();
        
        // Distribuer des tokens aux votants
        token.mint(voter1, 200 * 10**18);
        token.mint(voter2, 300 * 10**18);
        token.mint(voter3, 150 * 10**18);
        
        // Déléguer les votes
        vm.startPrank(voter1);
        token.delegate(voter1);
        vm.stopPrank();
        
        vm.startPrank(voter2);
        token.delegate(voter2);
        vm.stopPrank();
        
        vm.startPrank(voter3);
        token.delegate(voter3);
        vm.stopPrank();
        
        // Avancer d'un bloc pour que les délégations soient effectives
        vm.roll(block.number + 1);
    }
    
    function testInitialization() public view {
        assertEq(address(election.votingToken()), address(token));
        assertEq(election.minVotingPower(), MIN_VOTING_POWER);
        assertEq(election.owner(), owner);
    }
    
    function testCreateBallot() public {
        string memory title = "Ballot President DAO";
        string memory description = "Ballot of DAO President";
        uint256 duration = 7 days;
        
        vm.startPrank(owner);
        election.createBallot(title, description, duration);
        vm.stopPrank();
        
        SimpleBallot.BallotInfo memory electionInfo = election.getBallotInfo();
        
        assertEq(electionInfo.title, title);
        assertEq(electionInfo.isActive, true);
        assertEq(electionInfo.endTime, electionInfo.startTime + duration);
    }
    
    function testAddCandidates() public {
        // Créer une élection d'abord
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        
        // Ajouter des candidats
        election.addCandidate("Alice", "Experienced leader", candidate1);
        election.addCandidate("Bob", "Technical expert", candidate2);
        election.addCandidate("Charlie", "Community manager", candidate3);
        vm.stopPrank();
        
        assertEq(election.getCandidateCount(), 3);
        
        SimpleBallot.Candidate memory candidate1Info = election.getCandidate(0);
        assertEq(candidate1Info.name, "Alice");
        assertEq(candidate1Info.candidateAddress, candidate1);
        
        SimpleBallot.Candidate memory candidate2Info = election.getCandidate(1);
        assertEq(candidate2Info.name, "Bob");
        assertEq(candidate2Info.candidateAddress, candidate2);
    }
    
    function testVote() public {
        // Setup: créer élection et candidats
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        election.addCandidate("Bob", "Technical expert", candidate2);
        vm.stopPrank();
        
        // Voter
        vm.startPrank(voter1);
        election.vote(0); // Vote pour Alice
        vm.stopPrank();
        
        vm.startPrank(voter2);
        election.vote(0); // Vote pour Alice
        vm.stopPrank();
        
        vm.startPrank(voter3);
        election.vote(1); // Vote pour Bob
        vm.stopPrank();
        
        // Vérifier les votes
        assertTrue(election.hasUserVoted(voter1));
        assertTrue(election.hasUserVoted(voter2));
        assertTrue(election.hasUserVoted(voter3));
        
        assertEq(election.getUserVote(voter1), 0);
        assertEq(election.getUserVote(voter2), 0);
        assertEq(election.getUserVote(voter3), 1);
        
        // Vérifier les compteurs de votes (pondérés par le pouvoir de vote)
        SimpleBallot.Candidate memory aliceInfo = election.getCandidate(0);
        SimpleBallot.Candidate memory bobInfo = election.getCandidate(1);
        
        // Alice: voter1 (200 tokens) + voter2 (300 tokens) = 500 tokens
        // Bob: voter3 (150 tokens) = 150 tokens
        assertEq(aliceInfo.voteCount, 500 * 10**18);
        assertEq(bobInfo.voteCount, 150 * 10**18);
    }
    
    function testCannotVoteTwice() public {
        // Setup
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        vm.stopPrank();
        
        // Premier vote
        vm.startPrank(voter1);
        election.vote(0);
        vm.stopPrank();
        
        // Tenter de voter une deuxième fois
        vm.startPrank(voter1);
        vm.expectRevert("Already voted");
        election.vote(0);
        vm.stopPrank();
    }
    
    function testCannotVoteBeforeBallot() public {
        // Créer une élection et ajouter des candidats
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        vm.stopPrank();
        
        // Attendre que l'élection commence (mais voter avant)
        vm.warp(block.timestamp - 1); // Juste avant le début de l'élection
        
        // Tenter de voter avant que l'élection commence
        vm.startPrank(voter1);
        vm.expectRevert("Ballot not active");
        election.vote(0);
        vm.stopPrank();
    }
    
    function testCannotVoteAfterBallot() public {
        // Créer une élection très courte
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 1 seconds);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        vm.stopPrank();
        
        // Attendre la fin de l'élection
        vm.warp(block.timestamp + 2 seconds);
        
        // Tenter de voter
        vm.startPrank(voter1);
        vm.expectRevert("Ballot not active");
        election.vote(0);
        vm.stopPrank();
    }
    
    function testInsufficientVotingPower() public {
        // Créer un votant avec peu de tokens
        address poorVoter = address(0x8);
        token.mint(poorVoter, 50 * 10**18); // Moins que MIN_VOTING_POWER
        
        vm.startPrank(poorVoter);
        token.delegate(poorVoter);
        vm.stopPrank();
        
        vm.roll(block.number + 1);
        
        // Setup élection
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        vm.stopPrank();
        
        // Tenter de voter
        vm.startPrank(poorVoter);
        vm.expectRevert("Insufficient voting power");
        election.vote(0);
        vm.stopPrank();
    }
    
    function testDeclareWinner() public {
        // Setup élection
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        election.addCandidate("Bob", "Technical expert", candidate2);
        vm.stopPrank();
        
        // Voter
        vm.startPrank(voter1);
        election.vote(0); // Alice
        vm.stopPrank();
        
        vm.startPrank(voter2);
        election.vote(0); // Alice
        vm.stopPrank();
        
        vm.startPrank(voter3);
        election.vote(1); // Bob
        vm.stopPrank();
        
        // Attendre la fin de l'élection
        vm.warp(block.timestamp + 8 days);
        
        // Déclarer le gagnant
        election.declareWinner();
        
        // Vérifier le gagnant
        SimpleBallot.BallotInfo memory finalBallotInfo = election.getBallotInfo();
        assertTrue(finalBallotInfo.isCompleted);
        assertEq(finalBallotInfo.winner, candidate1); // Alice devrait gagner
        
        // Vérifier le candidat en tête
        SimpleBallot.Candidate memory leadingCandidate = election.getLeadingCandidate();
        assertEq(leadingCandidate.name, "Alice");
        assertEq(leadingCandidate.candidateAddress, candidate1);
    }
    
    function testCancelBallot() public {
        // Créer une élection
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        vm.stopPrank();
        
        // Annuler l'élection
        vm.startPrank(owner);
        election.cancelBallot();
        vm.stopPrank();
        
        // Vérifier que l'élection est annulée
        SimpleBallot.BallotInfo memory cancelledBallotInfo = election.getBallotInfo();
        assertFalse(cancelledBallotInfo.isActive);
        assertTrue(cancelledBallotInfo.isCompleted);
        
        // Vérifier qu'on ne peut plus voter
        vm.startPrank(voter1);
        vm.expectRevert("Ballot not active");
        election.vote(0);
        vm.stopPrank();
    }
    
    function testGetAllCandidates() public {
        // Setup
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        election.addCandidate("Bob", "Technical expert", candidate2);
        election.addCandidate("Charlie", "Community manager", candidate3);
        vm.stopPrank();
        
        // Récupérer tous les candidats
        SimpleBallot.Candidate[] memory allCandidates = election.getAllCandidates();
        
        assertEq(allCandidates.length, 3);
        assertEq(allCandidates[0].name, "Alice");
        assertEq(allCandidates[1].name, "Bob");
        assertEq(allCandidates[2].name, "Charlie");
    }
    
    function testVotingPowerBasedVotes() public {
        // Setup
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        election.addCandidate("Alice", "Experienced leader", candidate1);
        election.addCandidate("Bob", "Technical expert", candidate2);
        vm.stopPrank();
        
        // Voter avec différents pouvoirs de vote
        vm.startPrank(voter1); // 200 tokens
        election.vote(0); // Alice
        vm.stopPrank();
        
        vm.startPrank(voter2); // 300 tokens
        election.vote(1); // Bob
        vm.stopPrank();
        
        vm.startPrank(voter3); // 150 tokens
        election.vote(0); // Alice
        vm.stopPrank();
        
        // Vérifier les votes pondérés
        SimpleBallot.Candidate memory aliceInfo = election.getCandidate(0);
        SimpleBallot.Candidate memory bobInfo = election.getCandidate(1);
        
        // Alice: 200 + 150 = 350 votes
        // Bob: 300 votes
        assertEq(aliceInfo.voteCount, 350 * 10**18);
        assertEq(bobInfo.voteCount, 300 * 10**18);
    }
    
    function testOnlyOwnerFunctions() public {
        // Tester que seul le owner peut créer une élection
        vm.startPrank(voter1);
        vm.expectRevert();
        election.createBallot("Test", "Test", 1 days);
        vm.stopPrank();
        
        // Tester que seul le owner peut ajouter des candidats
        vm.startPrank(owner);
        election.createBallot("Test Ballot", "Description", 7 days);
        vm.stopPrank();
        
        vm.startPrank(voter1);
        vm.expectRevert();
        election.addCandidate("Alice", "Test", candidate1);
        vm.stopPrank();
    }
}
