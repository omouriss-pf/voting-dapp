#!/bin/bash

# Script de configuration pour le frontend de vote handball

echo "🏆 Configuration du frontend Vote Handball"
echo "=========================================="

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Vérifier si npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

echo "✅ Node.js et npm sont installés"

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dépendances installées avec succès"
else
    echo "❌ Erreur lors de l'installation des dépendances"
    exit 1
fi

# Créer le fichier .env.local s'il n'existe pas
if [ ! -f .env.local ]; then
    echo "📝 Création du fichier .env.local..."
    cat > .env.local << EOF
# Configuration pour le développement local
NEXT_PUBLIC_CHAIN_ID=31337
NEXT_PUBLIC_VOTING_TOKEN_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_SIMPLE_BALLOT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=YOUR_PROJECT_ID
EOF
    echo "✅ Fichier .env.local créé"
else
    echo "ℹ️  Le fichier .env.local existe déjà"
fi

echo ""
echo "🎉 Configuration terminée !"
echo ""
echo "📋 Prochaines étapes :"
echo "1. Démarrer Anvil (blockchain locale) : anvil"
echo "2. Déployer les contrats : forge script script/DeploySimpleBallot.s.sol --rpc-url http://localhost:8545 --private-key \$PRIVATE_KEY --broadcast"
echo "3. Mettre à jour les adresses dans .env.local si nécessaire"
echo "4. Démarrer le frontend : npm run dev"
echo ""
echo "🌐 Le frontend sera disponible sur http://localhost:3000"




