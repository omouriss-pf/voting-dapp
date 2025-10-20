# 🏆 Vote Handball Frontend

Frontend pour le système de vote décentralisé permettant de voter pour le meilleur joueur de handball de tous les temps.

## 🚀 Fonctionnalités

- **Connexion Wallet** : Support MetaMask, WalletConnect et autres wallets
- **Vote Transparent** : Chaque vote est enregistré sur la blockchain
- **Interface Moderne** : Design responsive avec Tailwind CSS
- **Panel Admin** : Gestion des élections et candidats
- **Temps Réel** : Mise à jour automatique des résultats

## 🛠️ Technologies

- **Next.js 15** : Framework React avec App Router
- **TypeScript** : Typage statique
- **Tailwind CSS** : Styling utilitaire
- **Wagmi** : Hooks React pour Ethereum
- **RainbowKit** : Interface de connexion wallet
- **Viem** : Client Ethereum moderne

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Créer le fichier .env.local
cp .env.example .env.local

# Modifier les adresses des contrats dans .env.local
```

## ⚙️ Configuration

### Variables d'environnement

Créez un fichier `.env.local` avec :

```env
NEXT_PUBLIC_CHAIN_ID=31337
NEXT_PUBLIC_VOTING_TOKEN_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_SIMPLE_BALLOT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=YOUR_PROJECT_ID
```

### Adresses des contrats

Après avoir déployé les contrats, mettez à jour les adresses dans :
- `.env.local`
- `src/contracts/addresses.ts`

## 🚀 Développement

```bash
# Démarrer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

## 🏗️ Build et Déploiement

```bash
# Build de production
npm run build

# Démarrer en production
npm start

# Déploiement Vercel
vercel --prod
```

## 🎯 Utilisation

### Pour les Votants

1. **Connecter le wallet** : Cliquez sur "Connect Wallet"
2. **Déléguer les votes** : Si vous avez des tokens, déléguez vos votes
3. **Voter** : Choisissez votre candidat et confirmez le vote

### Pour les Administrateurs

1. **Créer une élection** : Définissez le titre, description et durée
2. **Ajouter des candidats** : Ajoutez les joueurs de handball
3. **Distribuer des tokens** : Mint des tokens pour les votants
4. **Déclarer le gagnant** : Après la fin de l'élection

## 🏆 Candidats Prédéfinis

Le panel admin inclut des boutons rapides pour ajouter les légendes du handball :

- **Nikola Karabatic** : Légende française, triple champion du monde
- **Mikkel Hansen** : Meilleur buteur danois de l'histoire
- **Arpad Sterbik** : Gardien légendaire espagnol
- **Ivano Balic** : Magicien croate, génie créatif
- **Jackson Richardson** : Pionnier français du handball moderne

## 🔧 Structure du Projet

```
src/
├── app/                 # Pages Next.js
├── components/          # Composants React
│   ├── ElectionCard.tsx
│   ├── CandidateList.tsx
│   ├── WalletConnect.tsx
│   └── AdminPanel.tsx
├── hooks/              # Hooks personnalisés
│   ├── useElection.ts
│   └── useVotingToken.ts
├── contracts/          # ABIs et adresses
│   ├── abis.ts
│   └── addresses.ts
├── lib/               # Configuration
│   └── wagmi.ts
└── config/            # Variables d'environnement
    └── env.ts
```

## 🎨 Design

- **Responsive** : Compatible mobile et desktop
- **Moderne** : Interface claire et intuitive
- **Accessible** : Respect des standards d'accessibilité
- **Thème** : Dégradé bleu-violet avec accents colorés

## 🔒 Sécurité

- **Validation** : Vérification des entrées utilisateur
- **Confirmation** : Modal de confirmation pour les votes
- **Gestion d'erreurs** : Messages d'erreur clairs
- **Protection** : Contrôle d'accès pour les fonctions admin

## 📱 Compatibilité

- **Wallets** : MetaMask, WalletConnect, Coinbase Wallet
- **Réseaux** : Localhost, Sepolia, Mainnet
- **Navigateurs** : Chrome, Firefox, Safari, Edge

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature
3. Commit les changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

MIT License - Voir le fichier LICENSE pour plus de détails.

---

**Développé avec ❤️ pour la communauté handball**