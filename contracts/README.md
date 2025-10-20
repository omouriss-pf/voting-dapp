# 🗳️ Voting Contracts

Un système de vote décentralisé complet basé sur Solidity et OpenZeppelin, permettant de gérer des élections avec des candidats et des votes pondérés par des tokens.

## 📋 Table des Matières

- [Fonctionnalités](#-fonctionnalités)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Utilisation](#-utilisation)
- [API](#-api)
- [Tests](#-tests)
- [Déploiement](#-déploiement)
- [Sécurité](#-sécurité)
- [Contribution](#-contribution)

## 🚀 Fonctionnalités

### ✨ Fonctionnalités Principales

- **🗳️ Système d'élection complet** : Création, gestion et exécution d'élections
- **👥 Gestion des candidats** : Ajout, modification et suivi des candidats
- **⚖️ Votes pondérés** : Système de vote basé sur la possession de tokens
- **🔒 Sécurité renforcée** : Protection contre les votes multiples et les attaques
- **⏰ Contrôle temporel** : Périodes de vote configurables
- **📊 Transparence** : Tous les votes et résultats sont publics et vérifiables

### 🛡️ Sécurité

- **Vote unique** : Un utilisateur ne peut voter qu'une fois par élection
- **Pouvoir de vote minimum** : Seuls les détenteurs de suffisamment de tokens peuvent voter
- **Protection contre la réentrance** : Utilisation de `ReentrancyGuard`
- **Contrôle d'accès** : Seul le propriétaire peut gérer les élections
- **Validation des données** : Vérification complète des entrées utilisateur

## 🏗️ Architecture

### 📁 Structure du Projet

```
voting-contracts/
├── src/
│   ├── SimpleBallot.sol      # Contrat principal d'élection
│   └── VotingToken.sol       # Token ERC20 avec capacités de vote
├── test/
│   └── SimpleBallot.t.sol    # Tests complets (13 tests)
├── script/
│   └── DeploySimpleBallot.s.sol # Script de déploiement
└── lib/
    ├── forge-std/            # Bibliothèque de test Foundry
    ├── openzeppelin-contracts/ # Contrats OpenZeppelin
    └── openzeppelin-contracts-upgradeable/ # Contrats upgradeables
```

### 🔧 Contrats

#### `SimpleBallot.sol`
Le contrat principal qui gère :
- Création et configuration des élections
- Ajout et gestion des candidats
- Processus de vote et comptage
- Déclaration des résultats

#### `VotingToken.sol`
Token ERC20 avec capacités de vote :
- Hérite d'`ERC20Votes` pour le vote pondéré
- Fonctionnalités de mint/burn
- Délégation de votes

## 🛠️ Installation

### Prérequis

- [Foundry](https://book.getfoundry.sh/getting-started/installation)
- [Git](https://git-scm.com/)

### Installation

```bash
# Cloner le repository
git clone <repository-url>
cd voting-contracts

# Installer les dépendances
forge install

# Compiler les contrats
forge build
```

## 🎯 Utilisation

### Déploiement

```bash
# Déployer sur un réseau local (Anvil)
forge script script/DeploySimpleBallot.s.sol --rpc-url http://localhost:8545 --private-key <PRIVATE_KEY> --broadcast

# Déployer sur un testnet
forge script script/DeploySimpleBallot.s.sol --rpc-url <RPC_URL> --private-key <PRIVATE_KEY> --broadcast
```

### Utilisation Basique

```solidity
// 1. Créer une élection
election.createElection(
    "Election President DAO", 
    "Choose the new DAO president", 
    7 days
);

// 2. Ajouter des candidats
election.addCandidate("Alice", "Experienced leader", aliceAddress);
election.addCandidate("Bob", "Technical expert", bobAddress);

// 3. Distribuer des tokens aux votants
token.mint(voter1, 1000 * 10**18);
token.mint(voter2, 2000 * 10**18);

// 4. Déléguer les votes
token.delegate(voter1);
token.delegate(voter2);

// 5. Voter
election.vote(0); // Vote pour Alice (candidat 0)

// 6. Déclarer le gagnant (après la fin de l'élection)
election.declareWinner();
```

## 📚 API

### Fonctions Administrateur

#### `createElection(string title, string description, uint256 duration)`
Crée une nouvelle élection avec les paramètres spécifiés.

**Paramètres :**
- `title` : Titre de l'élection
- `description` : Description détaillée
- `duration` : Durée en secondes

#### `addCandidate(string name, string description, address candidateAddress)`
Ajoute un candidat à l'élection en cours.

**Paramètres :**
- `name` : Nom du candidat
- `description` : Description du candidat
- `candidateAddress` : Adresse Ethereum du candidat

#### `cancelElection()`
Annule l'élection en cours.

### Fonctions de Vote

#### `vote(uint256 candidateId)`
Vote pour un candidat spécifique.

**Paramètres :**
- `candidateId` : ID du candidat (index dans le tableau)

**Conditions :**
- L'élection doit être active
- L'utilisateur ne doit pas avoir déjà voté
- L'utilisateur doit avoir suffisamment de pouvoir de vote

### Fonctions de Consultation

#### `getElectionInfo() → ElectionInfo`
Retourne les informations complètes de l'élection.

#### `getCandidate(uint256 candidateId) → Candidate`
Retourne les informations d'un candidat spécifique.

#### `getAllCandidates() → Candidate[]`
Retourne tous les candidats de l'élection.

#### `getLeadingCandidate() → Candidate`
Retourne le candidat en tête des votes.

#### `hasUserVoted(address voter) → bool`
Vérifie si un utilisateur a voté.

#### `getUserVote(address voter) → uint256`
Retourne pour qui un utilisateur a voté.

### Fonctions de Finalisation

#### `declareWinner()`
Déclare le gagnant de l'élection. Peut être appelé par n'importe qui après la fin de l'élection.

## 🧪 Tests

Le projet inclut une suite de tests complète avec 13 tests qui couvrent tous les aspects du système.

### Exécuter les Tests

```bash
# Tous les tests
forge test

# Tests spécifiques
forge test --match-contract SimpleBallotTest

# Tests avec verbosité
forge test -vv

# Tests avec traces détaillées
forge test -vvvv
```

### Couverture des Tests

- ✅ **Initialisation** : Configuration correcte du contrat
- ✅ **Création d'élection** : Validation des paramètres
- ✅ **Gestion des candidats** : Ajout et récupération
- ✅ **Processus de vote** : Vote simple et pondéré
- ✅ **Sécurité** : Protection contre les votes multiples
- ✅ **Contrôle temporel** : Votes avant/après l'élection
- ✅ **Pouvoir de vote** : Validation du minimum requis
- ✅ **Finalisation** : Déclaration du gagnant
- ✅ **Annulation** : Annulation d'élection
- ✅ **Permissions** : Contrôle d'accès administrateur

## 🚀 Déploiement

### Configuration

1. **Variables d'environnement** :
```bash
export PRIVATE_KEY="your_private_key"
export RPC_URL="your_rpc_url"
```

2. **Script de déploiement** :
Le script `DeploySimpleBallot.s.sol` déploie automatiquement :
- Le token de vote (`VotingToken`)
- Le contrat d'élection (`SimpleBallot`)
- Configuration des permissions
- Mint initial de tokens

### Réseaux Supportés

- **Local** : Anvil (développement)
- **Testnets** : Sepolia, Goerli, Mumbai
- **Mainnet** : Ethereum, Polygon

### Exemple de Déploiement

```bash
# Déploiement local
forge script script/DeploySimpleBallot.s.sol --rpc-url http://localhost:8545 --private-key $PRIVATE_KEY --broadcast

# Déploiement testnet
forge script script/DeploySimpleBallot.s.sol --rpc-url $RPC_URL --private-key $PRIVATE_KEY --broadcast --verify
```

## 🔒 Sécurité

### Mesures de Sécurité Implémentées

1. **Contrôle d'accès** : Seul le propriétaire peut gérer les élections
2. **Vote unique** : Protection contre les votes multiples
3. **Validation des entrées** : Vérification de tous les paramètres
4. **Protection contre la réentrance** : Utilisation de `ReentrancyGuard`
5. **Pouvoir de vote minimum** : Évite les attaques par spam
6. **Contrôle temporel** : Périodes de vote strictes

### Bonnes Pratiques

- **Audit** : Faire auditer les contrats avant déploiement en production
- **Tests** : Exécuter tous les tests avant déploiement
- **Vérification** : Vérifier les contrats sur Etherscan
- **Monitoring** : Surveiller les élections actives
- **Backup** : Sauvegarder les configurations importantes

## 📊 Cas d'Usage

### 🏛️ Gouvernance DAO
- Élection de représentants
- Vote sur des propositions importantes
- Choix d'administrateurs

### 🏢 Entreprises
- Élection de dirigeants
- Vote sur des décisions stratégiques
- Sélection de délégués

### 🎓 Organisations
- Élection de responsables
- Vote sur des politiques
- Choix de représentants

## 🤝 Contribution

### Comment Contribuer

1. **Fork** le repository
2. **Créer** une branche feature (`git checkout -b feature/amazing-feature`)
3. **Commit** vos changements (`git commit -m 'Add amazing feature'`)
4. **Push** vers la branche (`git push origin feature/amazing-feature`)
5. **Ouvrir** une Pull Request

### Standards de Code

- **Solidity** : Version ^0.8.27
- **Style** : Suivre les conventions Solidity
- **Tests** : Ajouter des tests pour toute nouvelle fonctionnalité
- **Documentation** : Documenter toutes les fonctions publiques

### Tests

```bash
# Formater le code
forge fmt

# Linter
forge lint

# Tests avec couverture
forge coverage
```

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

- **Issues** : [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions** : [GitHub Discussions](https://github.com/your-repo/discussions)
- **Documentation** : [Wiki](https://github.com/your-repo/wiki)

## 🙏 Remerciements

- [OpenZeppelin](https://openzeppelin.com/) pour les contrats de base
- [Foundry](https://book.getfoundry.sh/) pour l'outillage de développement
- La communauté Solidity pour les bonnes pratiques

---

**Développé avec ❤️ pour la décentralisation et la transparence**