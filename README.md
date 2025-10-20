# 🏆 Handball Voting DApp

Une application de vote décentralisée (DApp) permettant de voter pour le meilleur joueur de handball de tous les temps, construite avec des smart contracts Solidity et une interface Next.js moderne.

## 🎯 Vue d'ensemble

Ce projet démontre l'utilisation de la blockchain Ethereum pour créer un système de vote transparent et décentralisé. Il combine :

- **Smart Contracts** : Gestion des élections et votes sur la blockchain
- **Frontend React** : Interface utilisateur moderne et responsive
- **Web3 Integration** : Connexion wallet et interaction blockchain

## 🚀 Fonctionnalités

### Pour les Votants
- 🔗 **Connexion Wallet** : MetaMask, WalletConnect, Coinbase Wallet
- 🗳️ **Vote Transparent** : Chaque vote enregistré sur la blockchain
- 📊 **Résultats en Temps Réel** : Mise à jour automatique des scores
- 🎨 **Interface Intuitive** : Design moderne avec Tailwind CSS

### Pour les Administrateurs
- ⚙️ **Gestion des Élections** : Création, configuration et annulation
- 👥 **Gestion des Candidats** : Ajout des joueurs de handball
- 🪙 **Distribution de Tokens** : Mint et distribution des tokens de vote
- 🏆 **Déclaration de Gagnant** : Finalisation automatique des élections

## 🛠️ Architecture Technique

### Smart Contracts (Solidity)
- **SimpleBallot** : Contrat principal pour les élections
- **VotingToken** : Token ERC20Votes pour le système de vote
- **Sécurité** : OpenZeppelin, ReentrancyGuard, Ownable

### Frontend (Next.js)
- **Framework** : Next.js 15 avec App Router
- **Styling** : Tailwind CSS
- **Web3** : Wagmi + RainbowKit + Viem
- **TypeScript** : Typage statique complet

## 📁 Structure du Projet

```
voting-contracts/
├── contracts/                 # Smart Contracts
│   ├── src/
│   │   ├── SimpleBallot.sol   # Contrat principal
│   │   └── VotingToken.sol    # Token de vote
│   ├── script/
│   │   └── DeploySimpleBallot.s.sol
│   └── test/
│       └── SimpleBallot.t.sol
├── handball-voting-frontend/  # Interface utilisateur
│   ├── src/
│   │   ├── app/              # Pages Next.js
│   │   ├── components/       # Composants React
│   │   ├── hooks/            # Hooks personnalisés
│   │   ├── contracts/        # ABIs et adresses
│   │   └── lib/              # Configuration
│   └── public/               # Assets statiques
└── README.md                 # Ce fichier
```

## 🚀 Installation et Configuration

### Prérequis
- Node.js 18+
- npm ou yarn
- Git
- Un wallet Ethereum (MetaMask recommandé)

### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/handball-voting-dapp.git
cd handball-voting-dapp
```

### 2. Installer les dépendances

#### Smart Contracts
```bash
cd contracts
npm install
```

#### Frontend
```bash
cd handball-voting-frontend
npm install
```

### 3. Configuration

#### Variables d'environnement
Créez un fichier `.env.local` dans `handball-voting-frontend/` :

```env
NEXT_PUBLIC_CHAIN_ID=31337
NEXT_PUBLIC_VOTING_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_SIMPLE_BALLOT_ADDRESS=0x...
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=YOUR_PROJECT_ID
```

## 🏗️ Déploiement

### 1. Déployer les Smart Contracts

#### Réseau Local (Anvil)
```bash
cd contracts

# Démarrer Anvil
anvil

# Dans un autre terminal, déployer
forge script script/DeploySimpleBallot.s.sol --rpc-url http://127.0.0.1:8545 --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 --broadcast
```

#### Réseau de Test (Sepolia)
```bash
forge script script/DeploySimpleBallot.s.sol --rpc-url $SEPOLIA_RPC_URL --private-key $PRIVATE_KEY --broadcast --verify --etherscan-api-key $ETHERSCAN_API_KEY
```

### 2. Mettre à jour les adresses
Après déploiement, mettez à jour :
- `handball-voting-frontend/.env.local`
- `handball-voting-frontend/src/contracts/addresses.ts`

### 3. Démarrer le Frontend
```bash
cd handball-voting-frontend
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000)

## 🎮 Utilisation

### Workflow Complet

1. **Déploiement** : Déployer les contrats sur un réseau
2. **Configuration** : Mettre à jour les adresses dans le frontend
3. **Création d'Élection** : Admin crée une élection
4. **Ajout de Candidats** : Admin ajoute les joueurs de handball
5. **Distribution de Tokens** : Admin distribue des tokens aux votants
6. **Vote** : Les utilisateurs votent pour leur candidat préféré
7. **Résultats** : Visualisation des résultats en temps réel

### Candidats Prédéfinis

Le système inclut des boutons rapides pour ajouter les légendes du handball :

- **Nikola Karabatic** 🇫🇷 - Triple champion du monde
- **Mikkel Hansen** 🇩🇰 - Meilleur buteur danois
- **Arpad Sterbik** 🇪🇸 - Gardien légendaire
- **Ivano Balic** 🇭🇷 - Magicien créatif
- **Jackson Richardson** 🇫🇷 - Pionnier français

## 🧪 Tests

### Smart Contracts
```bash
cd contracts
forge test
forge test --match-test testCreateElection -vvv
```

### Frontend
```bash
cd handball-voting-frontend
npm test
npm run test:e2e
```

## 🔒 Sécurité

### Smart Contracts
- ✅ **OpenZeppelin** : Bibliothèques auditées
- ✅ **ReentrancyGuard** : Protection contre les attaques de réentrance
- ✅ **Ownable** : Contrôle d'accès pour les fonctions admin
- ✅ **Validation** : Vérification des paramètres d'entrée

### Frontend
- ✅ **Validation** : Vérification des entrées utilisateur
- ✅ **Gestion d'erreurs** : Messages d'erreur clairs
- ✅ **Confirmation** : Modals de confirmation pour les actions critiques

## 🌐 Réseaux Supportés

- **Localhost** : Développement local avec Anvil
- **Sepolia** : Réseau de test Ethereum
- **Mainnet** : Réseau principal Ethereum (production)

## 📱 Compatibilité

### Wallets
- MetaMask
- WalletConnect
- Coinbase Wallet
- Rainbow Wallet

### Navigateurs
- Chrome (recommandé)
- Firefox
- Safari
- Edge

## 🤝 Contribution

1. **Fork** le projet
2. **Créer** une branche feature (`git checkout -b feature/amazing-feature`)
3. **Commit** les changements (`git commit -m 'Add amazing feature'`)
4. **Push** vers la branche (`git push origin feature/amazing-feature`)
5. **Ouvrir** une Pull Request

### Guidelines
- Suivre les conventions de code existantes
- Ajouter des tests pour les nouvelles fonctionnalités
- Mettre à jour la documentation
- Respecter les standards de sécurité

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🙏 Remerciements

- **OpenZeppelin** pour les contrats sécurisés
- **Foundry** pour l'outillage de développement
- **Next.js** pour le framework React
- **Wagmi** pour l'intégration Web3
- **Communauté Handball** pour l'inspiration

## 📞 Support

- **Issues** : [GitHub Issues](https://github.com/votre-username/handball-voting-dapp/issues)
- **Discussions** : [GitHub Discussions](https://github.com/votre-username/handball-voting-dapp/discussions)
- **Email** : votre-email@example.com

---

**Développé avec ❤️ pour la communauté handball et Web3**

*Ce projet est un MVP éducatif démontrant l'utilisation de la blockchain pour la gouvernance décentralisée.*
