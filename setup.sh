#!/bin/bash

# ===========================================
# SETUP SCRIPT - HANDBALL VOTING DAPP
# ===========================================

set -e  # Exit on any error

echo "🏆 Setting up Handball Voting DApp..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

print_success "Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_success "npm $(npm -v) detected"

# Install smart contract dependencies
print_status "Installing smart contract dependencies..."
cd contracts
if [ ! -f "package.json" ]; then
    print_error "package.json not found in contracts directory"
    exit 1
fi

npm install
print_success "Smart contract dependencies installed"

# Install frontend dependencies
print_status "Installing frontend dependencies..."
cd ../handball-voting-frontend
if [ ! -f "package.json" ]; then
    print_error "package.json not found in handball-voting-frontend directory"
    exit 1
fi

npm install
print_success "Frontend dependencies installed"

# Create .env.local from example
print_status "Setting up environment variables..."
if [ ! -f ".env.local" ]; then
    if [ -f "env.example" ]; then
        cp env.example .env.local
        print_success "Created .env.local from env.example"
        print_warning "Please update contract addresses in .env.local after deployment"
    else
        print_warning "env.example not found, creating basic .env.local"
        cat > .env.local << EOF
NEXT_PUBLIC_CHAIN_ID=31337
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_VOTING_TOKEN_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_SIMPLE_BALLOT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=YOUR_PROJECT_ID
EOF
    fi
else
    print_warning ".env.local already exists, skipping creation"
fi

# Check if Foundry is installed
print_status "Checking Foundry installation..."
if ! command -v forge &> /dev/null; then
    print_warning "Foundry is not installed. Installing..."
    curl -L https://foundry.paradigm.xyz | bash
    source ~/.bashrc
    foundryup
    print_success "Foundry installed"
else
    print_success "Foundry $(forge --version) detected"
fi

# Check if Anvil is available
if ! command -v anvil &> /dev/null; then
    print_error "Anvil is not available. Please install Foundry properly."
    exit 1
fi

print_success "Setup completed successfully!"

echo ""
echo "==========================================="
echo "🎉 NEXT STEPS:"
echo "==========================================="
echo ""
echo "1. 📝 Update .env.local with your contract addresses"
echo "2. 🔑 Get WalletConnect Project ID from https://cloud.walletconnect.com/"
echo "3. 🚀 Start local blockchain: anvil"
echo "4. 📦 Deploy contracts: cd contracts && forge script script/DeploySimpleBallot.s.sol --rpc-url http://127.0.0.1:8545 --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 --broadcast"
echo "5. 🌐 Start frontend: cd handball-voting-frontend && npm run dev"
echo "6. 🎯 Open http://localhost:3000"
echo ""
echo "📚 For detailed instructions, see README.md"
echo ""
echo "Happy coding! 🏆"
