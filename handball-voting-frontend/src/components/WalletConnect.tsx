'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useBalance } from 'wagmi'
import { useVotingToken } from '@/hooks/useVotingToken'
import { formatEther } from 'viem'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { data: ethBalance } = useBalance({
    address: address,
  })
  const { balance, votingPower, canVote, delegate, isDelegating } = useVotingToken()
  
  return (
    <div className="glass rounded-2xl p-8 mb-8 hover-lift animate-slide-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
            <span className="text-xl">🔗</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Connexion Wallet</h2>
            <p className="text-gray-400 text-sm">Connectez votre wallet pour participer</p>
          </div>
        </div>
        <div className="transform hover:scale-105 transition-transform">
          <ConnectButton />
        </div>
      </div>
      
      {isConnected && address && (
        <div className="space-y-6">
          <div className="glass-dark rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                <span className="text-sm">👤</span>
              </div>
              <h3 className="font-semibold text-white text-lg">Informations du compte</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Adresse:</span>
                <span className="text-white font-mono text-sm bg-gray-800 px-3 py-1 rounded-lg">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">ETH:</span>
                <span className="text-white font-semibold">
                  {ethBalance ? parseFloat(ethBalance.formatted).toFixed(4) : '0'} ETH
                </span>
              </div>
            </div>
          </div>
          
          <div className="glass-dark rounded-xl p-6 border border-blue-500/20">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                <span className="text-sm">🗳️</span>
              </div>
              <h3 className="font-semibold text-white text-lg">Tokens de vote</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Solde:</span>
                <span className="text-white font-semibold text-lg">
                  {formatEther(balance || BigInt(0))} tokens
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Pouvoir de vote:</span>
                <span className="text-white font-semibold text-lg">
                  {formatEther(votingPower || BigInt(0))} tokens
                </span>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30">
                <p className={`text-sm font-medium ${canVote ? 'text-green-400' : 'text-red-400'} flex items-center space-x-2`}>
                  <span className="text-lg">{canVote ? '✅' : '❌'}</span>
                  <span>{canVote ? 'Peut voter' : 'Pouvoir de vote insuffisant (minimum 100 tokens)'}</span>
                </p>
              </div>
            </div>
          </div>
          
          {votingPower === BigInt(0) && balance && balance > BigInt(0) && (
            <div className="glass-dark rounded-xl p-6 border border-yellow-500/30 bg-gradient-to-r from-yellow-500/10 to-orange-500/10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                  <span className="text-sm">⚠️</span>
                </div>
                <h3 className="font-semibold text-white text-lg">Délégation requise</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Vous devez déléguer vos votes pour pouvoir voter. Cliquez sur le bouton ci-dessous.
              </p>
              <button
                onClick={() => delegate({ args: [address] })}
                disabled={isDelegating}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
              >
                {isDelegating ? 'Délégation en cours...' : 'Déléguer mes votes'}
              </button>
            </div>
          )}
        </div>
      )}
      
      {!isConnected && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gray-500 to-gray-600 flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">🔒</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Wallet non connecté</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Connectez votre wallet pour participer au vote et découvrir les candidats
          </p>
          <div className="transform hover:scale-105 transition-transform">
            <ConnectButton />
          </div>
        </div>
      )}
    </div>
  )
}

