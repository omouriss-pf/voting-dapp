// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {Script, console} from "forge-std/Script.sol";
import {VotingToken} from "../src/VotingToken.sol";

contract SendTokens is Script {
    
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);
        
        // Adresse du contrat VotingToken déployé
        address tokenAddress = 0x5FbDB2315678afecb367f032d93F642f64180aa3;
        VotingToken token = VotingToken(tokenAddress);
        
        console.log("Deployer account:", deployer);
        console.log("Token contract:", tokenAddress);
        
        // Adresse du destinataire (ton adresse MetaMask)
        address recipient = 0x90F79bf6EB2c4f870365E785982E1f101E93b906;
        
        // Montant à envoyer (1000 tokens)
        uint256 amount = 1000 * 10**18;
        
        vm.startBroadcast(deployerPrivateKey);
        
        // Vérifier le solde avant
        uint256 balanceBefore = token.balanceOf(recipient);
        console.log("Balance before:", balanceBefore);
        
        // Mint des tokens pour le destinataire
        token.mint(recipient, amount);
        console.log("Minted", amount / 10**18, "tokens to", recipient);
        
        // Déléguer les votes
        token.delegate(recipient);
        console.log("Delegated votes to", recipient);
        
        vm.stopBroadcast();
        
        // Vérifier le solde après
        uint256 balanceAfter = token.balanceOf(recipient);
        console.log("Balance after:", balanceAfter);
        console.log("Voting power:", token.getVotes(recipient));
    }
}
