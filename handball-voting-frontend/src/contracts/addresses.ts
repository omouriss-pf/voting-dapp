// Adresses des contrats déployés
export const CONTRACT_ADDRESSES = {
  VotingToken: {
    1: '0x0000000000000000000000000000000000000000', // Mainnet - À remplacer après déploiement
    11155111: '0x0000000000000000000000000000000000000000', // Sepolia - À remplacer après déploiement
    31337: '0x68B1D87F95878fE05B998F19b66F4baba5De1aed', // Anvil local - DÉPLOYÉ
  },
  SimpleBallot: {
    1: '0x0000000000000000000000000000000000000000', // Mainnet - À remplacer après déploiement
    11155111: '0x0000000000000000000000000000000000000000', // Sepolia - À remplacer après déploiement
    31337: '0x3Aa5ebB10DC797CAC828524e59A333d0A371443c', // Anvil local - DÉPLOYÉ
  }
}

// Configuration des réseaux
export const SUPPORTED_CHAINS = {
  localhost: {
    id: 31337,
    name: 'Localhost',
    network: 'localhost',
    nativeCurrency: {
      decimals: 18,
      name: 'Ether',
      symbol: 'ETH',
    },
    rpcUrls: {
      default: { http: ['http://127.0.0.1:8545'] },
      public: { http: ['http://127.0.0.1:8545'] },
    },
  },
  sepolia: {
    id: 11155111,
    name: 'Sepolia',
    network: 'sepolia',
    nativeCurrency: {
      decimals: 18,
      name: 'Sepolia Ether',
      symbol: 'SEP',
    },
    rpcUrls: {
      default: { http: ['https://sepolia.infura.io/v3/YOUR_PROJECT_ID'] },
      public: { http: ['https://sepolia.infura.io/v3/YOUR_PROJECT_ID'] },
    },
  },
}

