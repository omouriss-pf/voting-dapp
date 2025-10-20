// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {ERC20Votes} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title SimpleBallot
 * @dev Contrat pour gérer des élections avec des candidats et des votes
 * @notice Permet de créer des élections, ajouter des candidats, voter et déclarer un gagnant
 */
contract SimpleBallot is Ownable, ReentrancyGuard {
    
    // ============ STRUCTS ============
    
    struct Candidate {
        string name;
        string description;
        address candidateAddress;
        uint256 voteCount;
        bool isActive;
    }
    
    struct BallotInfo {
        string title;
        string description;
        uint256 startTime;
        uint256 endTime;
        bool isActive;
        bool isCompleted;
        address winner;
        uint256 totalVotes;
    }
    
    // ============ STATE VARIABLES ============
    
    BallotInfo public currentBallot;
    Candidate[] public candidates;
    mapping(address => bool) public hasVoted;
    mapping(address => uint256) public voterToCandidate;
    
    // Token de vote (optionnel)
    ERC20Votes public votingToken;
    uint256 public minVotingPower;
    
    // Événements
    event BallotCreated(string title, uint256 startTime, uint256 endTime);
    event CandidateAdded(uint256 candidateId, string name, address candidateAddress);
    event VoteCast(address voter, uint256 candidateId, uint256 votingPower);
    event BallotCompleted(address winner, uint256 totalVotes);
    event BallotCancelled();
    
    // ============ MODIFIERS ============
    
    modifier onlyDuringBallot() {
        _onlyDuringBallot();
        _;
    }
    
    modifier onlyAfterBallot() {
        _onlyAfterBallot();
        _;
    }
    
    modifier hasNotVoted() {
        _hasNotVoted();
        _;
    }
    
    modifier hasEnoughVotingPower() {
        _hasEnoughVotingPower();
        _;
    }

    function _onlyDuringBallot() internal view {
        require(
            block.timestamp >= currentBallot.startTime && 
            block.timestamp <= currentBallot.endTime && 
            currentBallot.isActive,
            "Ballot not active"
        );
    }
    
    function _onlyAfterBallot() internal view {
        require(
            block.timestamp > currentBallot.endTime || 
            currentBallot.isCompleted,
            "Ballot still active"
        );
    }

    function _hasEnoughVotingPower() internal view {
        if (address(votingToken) != address(0)) {
            require(
                votingToken.getVotes(msg.sender) >= minVotingPower,
                "Insufficient voting power"
            );
        }
    }
    
    function _hasNotVoted() internal view {
        require(!hasVoted[msg.sender], "Already voted");
    }

    // ============ CONSTRUCTOR ============
    
    constructor(
        address _votingToken,
        uint256 _minVotingPower
    ) Ownable(msg.sender) {
        votingToken = ERC20Votes(_votingToken);
        minVotingPower = _minVotingPower;
        
        // Initialiser currentBallot avec des valeurs par défaut valides
        currentBallot = BallotInfo({
            title: "No Election",
            description: "No active election",
            startTime: 0,
            endTime: 0,
            isActive: false,
            isCompleted: false,
            winner: address(0),
            totalVotes: 0
        });
    }
    
    // ============ ADMIN FUNCTIONS ============
    
    /**
     * @dev Crée une nouvelle élection
     * @param _title Titre de l'élection
     * @param _description Description de l'élection
     * @param _duration Durée de l'élection en secondes
     */
    function createBallot(
        string memory _title,
        string memory _description,
        uint256 _duration
    ) external {
        require(!currentBallot.isActive, "Ballot already active");
        require(_duration > 0, "Duration must be positive");
        
        currentBallot = BallotInfo({
            title: _title,
            description: _description,
            startTime: block.timestamp,
            endTime: block.timestamp + _duration,
            isActive: true,
            isCompleted: false,
            winner: address(0),
            totalVotes: 0
        });
        
        // Réinitialiser les candidats et votes
        delete candidates;
        
        emit BallotCreated(_title, currentBallot.startTime, currentBallot.endTime);
    }
    
    /**
     * @dev Ajoute un candidat à l'élection
     * @param _name Nom du candidat
     * @param _description Description du candidat
     * @param _candidateAddress Adresse du candidat
     */
    function addCandidate(
        string memory _name,
        string memory _description,
        address _candidateAddress
    ) external onlyOwner {
        require(currentBallot.isActive, "No active election");
        require(_candidateAddress != address(0), "Invalid address");
        
        candidates.push(Candidate({
            name: _name,
            description: _description,
            candidateAddress: _candidateAddress,
            voteCount: 0,
            isActive: true
        }));
        
        emit CandidateAdded(candidates.length - 1, _name, _candidateAddress);
    }
    
    /**
     * @dev Annule l'élection en cours
     */
    function cancelBallot() external onlyOwner {
        require(currentBallot.isActive, "No active election");
        
        currentBallot.isActive = false;
        currentBallot.isCompleted = true;
        
        emit BallotCancelled();
    }
        
    // ============ VOTING FUNCTIONS ============
    
    /**
     * @dev Vote pour un candidat
     * @param _candidateId ID du candidat (index dans le tableau)
     */
    function vote(uint256 _candidateId) 
        external 
        onlyDuringBallot 
        hasNotVoted 
        hasEnoughVotingPower 
        nonReentrant 
    {
        require(_candidateId < candidates.length, "Invalid candidate");
        require(candidates[_candidateId].isActive, "Candidate not active");
        
        uint256 votingPower = 1; // Vote simple
        if (address(votingToken) != address(0)) {
            votingPower = votingToken.getVotes(msg.sender);
        }
        
        // Enregistrer le vote
        hasVoted[msg.sender] = true;
        voterToCandidate[msg.sender] = _candidateId;
        candidates[_candidateId].voteCount += votingPower;
        currentBallot.totalVotes += votingPower;
        
        emit VoteCast(msg.sender, _candidateId, votingPower);
    }
    
    // ============ VIEW FUNCTIONS ============
    
    /**
     * @dev Retourne les informations de l'élection
     */
    function getBallotInfo() external view returns (BallotInfo memory) {
        return currentBallot;
    }
    
    /**
     * @dev Vérifie si une élection est active
     */
    function hasActiveElection() external view returns (bool) {
        return currentBallot.isActive;
    }
    
    /**
     * @dev Retourne le titre de l'élection
     */
    function getElectionTitle() external view returns (string memory) {
        return currentBallot.title;
    }
    
    /**
     * @dev Retourne le nombre de candidats
     */
    function getCandidateCount() external view returns (uint256) {
        return candidates.length;
    }
    
    /**
     * @dev Retourne les informations d'un candidat
     * @param _candidateId ID du candidat
     */
    function getCandidate(uint256 _candidateId) external view returns (Candidate memory) {
        require(_candidateId < candidates.length, "Invalid candidate");
        return candidates[_candidateId];
    }
    
    /**
     * @dev Retourne tous les candidats
     */
    function getAllCandidates() external view returns (Candidate[] memory) {
        return candidates;
    }
    
    /**
     * @dev Retourne le candidat en tête
     */
    function getLeadingCandidate() external view returns (Candidate memory) {
        require(candidates.length > 0, "No candidates");
        
        uint256 leadingIndex = 0;
        uint256 maxVotes = candidates[0].voteCount;
        
        for (uint256 i = 1; i < candidates.length; i++) {
            if (candidates[i].voteCount > maxVotes) {
                maxVotes = candidates[i].voteCount;
                leadingIndex = i;
            }
        }
        
        return candidates[leadingIndex];
    }
    
    /**
     * @dev Vérifie si l'élection est terminée
     */
    function isBallotOver() external view returns (bool) {
        return block.timestamp > currentBallot.endTime || currentBallot.isCompleted;
    }
    
    /**
     * @dev Vérifie si un utilisateur a voté
     * @param _voter Adresse du votant
     */
    function hasUserVoted(address _voter) external view returns (bool) {
        return hasVoted[_voter];
    }
    
    /**
     * @dev Retourne pour qui un utilisateur a voté
     * @param _voter Adresse du votant
     */
    function getUserVote(address _voter) external view returns (uint256) {
        require(hasVoted[_voter], "User has not voted");
        return voterToCandidate[_voter];
    }
    
    // ============ COMPLETION FUNCTIONS ============
    
    /**
     * @dev Déclare le gagnant de l'élection
     * @notice Peut être appelé par n'importe qui après la fin de l'élection
     */
    function declareWinner() external onlyAfterBallot {
        require(!currentBallot.isCompleted, "Ballot already completed");
        require(candidates.length > 0, "No candidates");
        
        uint256 winnerIndex = 0;
        uint256 maxVotes = candidates[0].voteCount;
        
        // Trouver le candidat avec le plus de votes
        for (uint256 i = 1; i < candidates.length; i++) {
            if (candidates[i].voteCount > maxVotes) {
                maxVotes = candidates[i].voteCount;
                winnerIndex = i;
            }
        }
        
        // Déclarer le gagnant
        currentBallot.winner = candidates[winnerIndex].candidateAddress;
        currentBallot.isCompleted = true;
        currentBallot.isActive = false;
        
        emit BallotCompleted(currentBallot.winner, currentBallot.totalVotes);
    }
    
    // ============ UTILITY FUNCTIONS ============
    
    /**
     * @dev Met à jour le token de vote
     * @param _newToken Nouveau token de vote
     */
    function setVotingToken(address _newToken) external onlyOwner {
        votingToken = ERC20Votes(_newToken);
    }
    
    /**
     * @dev Met à jour le pouvoir de vote minimum
     * @param _newMinPower Nouveau pouvoir de vote minimum
     */
    function setMinVotingPower(uint256 _newMinPower) external onlyOwner {
        minVotingPower = _newMinPower;
    }
    
    /**
     * @dev Désactive un candidat
     * @param _candidateId ID du candidat
     */
    function deactivateCandidate(uint256 _candidateId) external onlyOwner {
        require(_candidateId < candidates.length, "Invalid candidate");
        candidates[_candidateId].isActive = false;
    }
}
