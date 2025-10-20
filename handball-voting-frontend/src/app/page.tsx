'use client'

import { ElectionCard } from '@/components/ElectionCard'
import { CandidateList } from '@/components/CandidateList'
import { WalletConnect } from '@/components/WalletConnect'
import { AdminButton } from '@/components/AdminButton'
import { DebugPanel } from '@/components/DebugPanel'
import { useAccount } from 'wagmi'

export default function Home() {
  const { } = useAccount()
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center pt-16 pb-8 animate-slide-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-6 animate-pulse-glow">
            <span className="text-3xl">🏆</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black gradient-text mb-6 leading-tight">
            Vote Handball
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Découvrez et votez pour le <span className="text-purple-400 font-semibold">meilleur joueur de handball</span> de tous les temps
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Blockchain</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span>Transparent</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <span>Décentralisé</span>
            </div>
          </div>
        </div>
        
        {/* Wallet Connection */}
        <div className="max-w-4xl mx-auto px-4 mb-12">
          <WalletConnect />
        </div>
        
        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 pb-16">
          <div className="space-y-8">
            <ElectionCard />
            <CandidateList />
          </div>
        </div>
        
        {/* Admin Button */}
        <AdminButton />
        
        {/* Debug Panel */}
        <DebugPanel />
        
        {/* Footer */}
        <div className="relative z-10 border-t border-gray-800 bg-black/20 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Technologie Blockchain</h3>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Ce système de vote utilise la blockchain Ethereum pour garantir la <span className="text-blue-400">transparence</span> et l&apos;<span className="text-purple-400">immutabilité</span> des résultats.
                <br />
                Chaque vote est enregistré de manière <span className="text-green-400">permanente</span> et <span className="text-yellow-400">vérifiable</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}