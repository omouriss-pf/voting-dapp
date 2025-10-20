// Configuration des variables d'environnement
export const config = {
  chainId: parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '31337'),
  votingTokenAddress: process.env.NEXT_PUBLIC_VOTING_TOKEN_ADDRESS || '0x5FbDB2315678afecb367f032d93F642f64180aa3',
  simpleBallotAddress: process.env.NEXT_PUBLIC_SIMPLE_BALLOT_ADDRESS || '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512',
  rpcUrl: process.env.NEXT_PUBLIC_RPC_URL || 'http://127.0.0.1:8545',
  walletConnectProjectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID',
} as const





