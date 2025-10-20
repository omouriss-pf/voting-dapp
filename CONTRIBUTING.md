# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer au projet Handball Voting DApp ! Ce guide vous aidera à contribuer efficacement.

## 🚀 Démarrage Rapide

1. **Fork** le repository
2. **Clone** votre fork : `git clone https://github.com/votre-username/handball-voting-dapp.git`
3. **Créez** une branche : `git checkout -b feature/amazing-feature`
4. **Installez** les dépendances : `./setup.sh`
5. **Commitez** vos changements : `git commit -m 'Add amazing feature'`
6. **Push** vers votre branche : `git push origin feature/amazing-feature`
7. **Ouvrez** une Pull Request

## 📋 Types de Contributions

### 🐛 Bug Reports
- Utilisez le template d'issue pour les bugs
- Incluez les étapes pour reproduire le problème
- Spécifiez votre environnement (OS, Node.js version, etc.)

### ✨ Nouvelles Fonctionnalités
- Ouvrez d'abord une issue pour discuter de la fonctionnalité
- Assurez-vous que la fonctionnalité s'aligne avec la vision du projet
- Incluez des tests pour les nouvelles fonctionnalités

### 📚 Documentation
- Améliorez la documentation existante
- Ajoutez des exemples d'utilisation
- Corrigez les erreurs de typographie

### 🧪 Tests
- Ajoutez des tests pour les nouvelles fonctionnalités
- Améliorez la couverture de tests existante
- Corrigez les tests cassés

## 🛠️ Standards de Code

### Smart Contracts (Solidity)
- Suivez les [Solidity Style Guide](https://docs.soliditylang.org/en/v0.8.19/style-guide.html)
- Utilisez OpenZeppelin pour la sécurité
- Ajoutez des commentaires NatSpec
- Écrivez des tests complets

```solidity
/**
 * @title SimpleBallot
 * @dev Contrat pour gérer des élections avec des candidats et des votes
 * @notice Permet de créer des élections, ajouter des candidats, voter et déclarer un gagnant
 */
contract SimpleBallot is Ownable, ReentrancyGuard {
    // ...
}
```

### Frontend (TypeScript/React)
- Suivez les conventions ESLint/Prettier
- Utilisez TypeScript strict
- Écrivez des composants réutilisables
- Ajoutez des tests unitaires

```typescript
interface ElectionInfo {
  title: string;
  description: string;
  startTime: bigint;
  endTime: bigint;
  isActive: boolean;
  isCompleted: boolean;
  winner: `0x${string}`;
  totalVotes: bigint;
}
```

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

## 📝 Messages de Commit

Utilisez des messages de commit clairs et descriptifs :

```
feat: add candidate management functionality
fix: resolve voting power calculation bug
docs: update README with deployment instructions
test: add unit tests for election creation
refactor: simplify wallet connection logic
```

### Format
- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `test:` Tests
- `refactor:` Refactoring
- `style:` Formatage
- `chore:` Maintenance

## 🔍 Processus de Review

### Pour les Contributeurs
1. Assurez-vous que tous les tests passent
2. Mettez à jour la documentation si nécessaire
3. Répondez aux commentaires de review
4. Gardez les commits atomiques

### Pour les Reviewers
1. Vérifiez la qualité du code
2. Testez les changements localement
3. Vérifiez la sécurité des smart contracts
4. Suggérez des améliorations

## 🚨 Sécurité

### Smart Contracts
- **NE JAMAIS** exposer de clés privées
- Utilisez des bibliothèques auditées (OpenZeppelin)
- Testez les cas d'edge et les attaques
- Vérifiez les reentrancy attacks

### Frontend
- Validez toutes les entrées utilisateur
- Utilisez HTTPS en production
- Ne stockez jamais de clés privées côté client
- Implémentez une gestion d'erreurs robuste

## 📋 Checklist avant Pull Request

- [ ] Code suit les standards du projet
- [ ] Tests passent (unitaires et intégration)
- [ ] Documentation mise à jour
- [ ] Pas de secrets exposés
- [ ] Messages de commit clairs
- [ ] Branche à jour avec main
- [ ] Description de PR détaillée

## 🎯 Roadmap

### Fonctionnalités Prioritaires
- [ ] Support multi-réseaux (Polygon, Arbitrum)
- [ ] Interface mobile optimisée
- [ ] Système de délégation de votes
- [ ] Analytics et métriques
- [ ] Tests E2E automatisés

### Améliorations Techniques
- [ ] Optimisation gas des smart contracts
- [ ] Cache des données blockchain
- [ ] Support des wallets hardware
- [ ] Internationalisation (i18n)

## 💬 Communication

- **Issues** : Pour les bugs et demandes de fonctionnalités
- **Discussions** : Pour les questions générales
- **Pull Requests** : Pour les contributions de code
- **Email** : Pour les questions sensibles

## 📄 Licence

En contribuant, vous acceptez que vos contributions soient sous licence MIT.

## 🙏 Remerciements

Merci à tous les contributeurs qui rendent ce projet possible !

---

**Happy Contributing! 🏆**
