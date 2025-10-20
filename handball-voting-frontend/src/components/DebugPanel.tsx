'use client'

import { useAccount, useChainId } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/contracts/addresses'

export function DebugPanel() {
  const { address, isConnected, chainId: accountChainId } = useAccount()
  const chainId = useChainId()
  
  const contractAddress = CONTRACT_ADDRESSES.SimpleBallot[chainId as keyof typeof CONTRACT_ADDRESSES.SimpleBallot]
  
  return (
    <div className="fixed top-4 left-4 z-50 bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-xs font-mono max-w-sm">
      <h3 className="text-white font-bold mb-2">🔧 Debug Panel</h3>
      <div className="space-y-1 text-gray-300">
        <div>Connected: <span className={isConnected ? "text-green-400" : "text-red-400"}>{isConnected ? "✅" : "❌"}</span></div>
        <div>Address: <span className="text-blue-400">{address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "N/A"}</span></div>
        <div>Chain ID: <span className="text-yellow-400">{chainId}</span></div>
        <div>Account Chain: <span className="text-yellow-400">{accountChainId}</span></div>
        <div>Contract: <span className="text-purple-400">{contractAddress ? `${contractAddress.slice(0, 6)}...${contractAddress.slice(-4)}` : "N/A"}</span></div>
        <div>RPC: <span className="text-cyan-400">http://127.0.0.1:8545</span></div>
      </div>
    </div>
  )
}
