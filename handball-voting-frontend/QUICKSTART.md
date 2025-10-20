# 🚀 Guide de Démarrage Rapide

## 📋 Prérequis

- Node.js 18+ installé
- MetaMask ou autre wallet Ethereum
- Git installé

## ⚡ Démarrage en 5 minutes

### 1. Installer les dépendances

```bash
cd handball-voting-frontend
npm install
```

### 2. Configurer l'environnement

Créez un fichier `.env.local` :

```env
NEXT_PUBLIC_CHAIN_ID=31337
NEXT_PUBLIC_VOTING_TOKEN_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_SIMPLE_BALLOT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=YOUR_PROJECT_ID
```

### 3. Démarrer la blockchain locale

```bash
# Dans un terminal
anvil
```

### 4. Déployer les contrats

```bash
# Dans un autre terminal
cd .. # Retourner au dossier parent
forge script script/DeploySimpleBallot.s.sol --rpc-url http://localhost:8545 --private-key $PRIVATE_KEY --broadcast
```

### 5. Démarrer le frontend

```bash
# Dans le dossier handball-voting-frontend
npm run dev
```

### 6. Ouvrir l'application

Allez sur http://localhost:3000

## 🎯 Test Rapide

1. **Connecter MetaMask** : Ajoutez le réseau localhost (chain ID: 31337)
2. **Créer une élection** : Utilisez le panel admin
3. **Ajouter des candidats** : Utilisez les boutons rapides pour les légendes du handball
4. **Mint des tokens** : Donnez des tokens à votre adresse
5. **Déléguer les votes** : Cliquez sur "Déléguer mes votes"
6. **Voter** : Choisissez votre candidat préféré !

## 🏆 Candidats Prédéfinis

Le panel admin inclut des boutons pour ajouter rapidement :

- **Nikola Karabatic** 🇫🇷
- **Mikkel Hansen** 🇩🇰  
- **Arpad Sterbik** 🇪🇸
- **Ivano Balic** 🇭🇷
- **Jackson Richardson** 🇫🇷

## 🔧 Dépannage

### Erreur de connexion wallet
- Vérifiez que MetaMask est installé
- Ajoutez le réseau localhost (chain ID: 31337)
- Importez un compte avec des ETH de test

### Erreur de contrat
- Vérifiez que les contrats sont déployés
- Mettez à jour les adresses dans `.env.local`
- Redémarrez le frontend

### Erreur de vote
- Vérifiez que vous avez des tokens
- Déléguez vos votes
- Vérifiez que l'élection est active

## 📞 Support

- **Documentation** : README.md
- **Issues** : GitHub Issues
- **Discord** : [Lien Discord]

---

**Bon vote ! 🏆**

