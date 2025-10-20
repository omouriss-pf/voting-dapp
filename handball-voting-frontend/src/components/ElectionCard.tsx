'use client'

import { useElection } from '@/hooks/useElection'
import { useVotingToken } from '@/hooks/useVotingToken'
import { useAccount } from 'wagmi'
import { formatEther } from 'viem'

export function ElectionCard() {
  const { isConnected } = useAccount()
  const { electionInfo, allCandidates, hasVoted, userVote } = useElection()
  const { balance, canVote } = useVotingToken()
  
  if (!electionInfo) {
    return (
      <div className="glass rounded-2xl p-8 mb-8 hover-lift animate-slide-in">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <span className="text-xl">📊</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Informations de l&apos;élection</h2>
            <p className="text-gray-400 text-sm">État actuel du système de vote</p>
          </div>
        </div>
        
        <div className="text-center py-12">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center mx-auto mb-6 animate-pulse">
            <span className="text-4xl">🗳️</span>
          </div>
          <h3 className="text-2xl font-semibold text-white mb-3">Aucune élection active</h3>
          <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
            Créez une nouvelle élection depuis le panel administrateur pour commencer le vote.
          </p>
        </div>
      </div>
    )
  }
  
  const now = Date.now() / 1000
  const startTime = Number(electionInfo.startTime)
  const endTime = Number(electionInfo.endTime)
  
  const isElectionActive = electionInfo.isActive && now >= startTime && now <= endTime
  const isElectionPending = electionInfo.isActive && now < startTime
  const isElectionEnded = !electionInfo.isActive || now > endTime
  
  const getStatusInfo = () => {
    if (isElectionPending) {
      return {
        status: 'En attente',
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        icon: '⏳'
      }
    } else if (isElectionActive) {
      return {
        status: 'Active',
        color: 'bg-green-100 text-green-800 border-green-200',
        icon: '🟢'
      }
    } else if (isElectionEnded) {
      return {
        status: 'Terminée',
        color: 'bg-gray-100 text-gray-800 border-gray-200',
        icon: '🔒'
      }
    }
    return {
      status: 'Inactive',
      color: 'bg-red-100 text-red-800 border-red-200',
      icon: '❌'
    }
  }
  
  const statusInfo = getStatusInfo()
  
  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  const getTimeRemaining = () => {
    if (isElectionPending) {
      const remaining = startTime - now
      const days = Math.floor(remaining / (24 * 60 * 60))
      const hours = Math.floor((remaining % (24 * 60 * 60)) / (60 * 60))
      return `Commence dans ${days}j ${hours}h`
    } else if (isElectionActive) {
      const remaining = endTime - now
      const days = Math.floor(remaining / (24 * 60 * 60))
      const hours = Math.floor((remaining % (24 * 60 * 60)) / (60 * 60))
      return `Se termine dans ${days}j ${hours}h`
    }
    return 'Élection terminée'
  }
  
  const totalVotes = allCandidates?.reduce((sum, candidate) => 
    sum + Number(formatEther(candidate.voteCount || BigInt(0))), 0
  ) || 0
  
  return (
    <div className="glass rounded-2xl p-8 mb-8 hover-lift animate-slide-in">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <span className="text-xl">📊</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Informations de l&apos;élection</h2>
            <p className="text-gray-400 text-sm">État actuel du système de vote</p>
          </div>
        </div>
        <div className={`px-4 py-2 rounded-full border text-sm font-semibold ${statusInfo.color} backdrop-blur-sm`}>
          <span className="flex items-center space-x-2">
            <span className="text-lg">{statusInfo.icon}</span>
            <span>{statusInfo.status}</span>
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Informations générales */}
        <div className="glass-dark rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center">
              <span className="text-sm">📝</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Détails</h3>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-gray-400 text-sm">Titre:</span>
              <p className="text-white font-medium">{electionInfo.title}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Description:</span>
              <p className="text-gray-300 text-sm leading-relaxed">{electionInfo.description}</p>
            </div>
          </div>
        </div>
        
        {/* Dates et timing */}
        <div className="glass-dark rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
              <span className="text-sm">⏰</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Planning</h3>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-gray-400 text-sm">Début:</span>
              <p className="text-white font-medium text-sm">{formatDate(startTime)}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Fin:</span>
              <p className="text-white font-medium text-sm">{formatDate(endTime)}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Statut:</span>
              <p className="text-white font-medium text-sm">{getTimeRemaining()}</p>
            </div>
          </div>
        </div>
        
        {/* Statistiques */}
        <div className="glass-dark rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
              <span className="text-sm">📈</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Statistiques</h3>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-gray-400 text-sm">Candidats:</span>
              <p className="text-white font-semibold text-lg">{allCandidates?.length || 0}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Total des votes:</span>
              <p className="text-white font-semibold text-lg">{totalVotes.toLocaleString()} tokens</p>
            </div>
            {isConnected && (
              <>
                <div>
                  <span className="text-gray-400 text-sm">Vos tokens:</span>
                  <p className="text-white font-semibold text-lg">{formatEther(balance || BigInt(0))}</p>
                </div>
                <div className="mt-3 p-2 rounded-lg bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30">
                  <p className={`text-sm font-medium ${canVote ? 'text-green-400' : 'text-red-400'} flex items-center space-x-2`}>
                    <span className="text-lg">{canVote ? '✅' : '❌'}</span>
                    <span>{canVote ? 'Suffisant' : 'Insuffisant'}</span>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Statut du vote utilisateur */}
      {isConnected && hasVoted && (
        <div className="mt-8 glass-dark rounded-xl p-6 border border-green-500/30 bg-gradient-to-r from-green-500/10 to-emerald-500/10">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
              <span className="text-2xl">✅</span>
            </div>
            <div>
              <h4 className="font-semibold text-white text-lg">Vote enregistré</h4>
              <p className="text-gray-300">
                Vous avez voté pour: <span className="text-green-400 font-semibold">{allCandidates?.[Number(userVote)]?.name}</span>
              </p>
            </div>
          </div>
        </div>
      )}
      
      {isConnected && !hasVoted && isElectionActive && (
        <div className="mt-8 glass-dark rounded-xl p-6 border border-blue-500/30 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center">
              <span className="text-2xl">🗳️</span>
            </div>
            <div>
              <h4 className="font-semibold text-white text-lg">Prêt à voter</h4>
              <p className="text-gray-300">
                {canVote 
                  ? 'Vous pouvez participer au vote ci-dessous.'
                  : 'Vous devez posséder au moins 100 tokens pour voter.'
                }
              </p>
            </div>
          </div>
        </div>
      )}
      
      {!isConnected && (
        <div className="mt-8 glass-dark rounded-xl p-6 border border-gray-500/30 bg-gradient-to-r from-gray-500/10 to-slate-500/10">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-gray-400 to-slate-500 flex items-center justify-center">
              <span className="text-2xl">🔗</span>
            </div>
            <div>
              <h4 className="font-semibold text-white text-lg">Wallet non connecté</h4>
              <p className="text-gray-300">
                Connectez votre wallet pour participer au vote.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
