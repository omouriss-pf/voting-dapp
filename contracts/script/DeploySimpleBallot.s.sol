// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {Script, console} from "forge-std/Script.sol";
import {SimpleBallot} from "../src/SimpleBallot.sol";
import {VotingToken} from "../src/VotingToken.sol";

contract DeploySimpleBallot is Script {
    
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);
        
        console.log("Deploying contracts with account:", deployer);
        console.log("Account balance:", deployer.balance);
        
        vm.startBroadcast(deployerPrivateKey);
        
        // 1. Déployer le token de vote
        VotingToken token = new VotingToken();
        console.log("VotingToken deployed at:", address(token));
        
        // 2. Déployer le contrat d'élection
        uint256 minVotingPower = 100 * 10**18; // 100 tokens minimum pour voter
        SimpleBallot election = new SimpleBallot(address(token), minVotingPower);
        console.log("SimpleBallot deployed at:", address(election));
        
        // 3. Mint des tokens pour le déployeur
        token.mint(deployer, 10000 * 10**18);
        console.log("Minted 10000 tokens to deployer");
        
        // 4. Déléguer les votes
        token.delegate(deployer);
        console.log("Delegated votes to deployer");
        
        vm.stopBroadcast();
        
        console.log("\n=== DEPLOYMENT SUMMARY ===");
        console.log("VotingToken:", address(token));
        console.log("SimpleBallot:", address(election));
        console.log("Min Voting Power:", minVotingPower);
        console.log("Owner:", deployer);
        
        console.log("\n=== NEXT STEPS ===");
        console.log("1. Create an election: election.createBallot(title, description, duration)");
        console.log("2. Add candidates: election.addCandidate(name, description, address)");
        console.log("3. Distribute tokens to voters: token.mint(voter, amount)");
        console.log("4. Voters delegate: token.delegate(voter)");
        console.log("5. Voters vote: election.vote(candidateId)");
        console.log("6. Declare winner: election.declareWinner()");
    }
}
