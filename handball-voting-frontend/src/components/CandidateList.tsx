'use client'

import { useElection } from '@/hooks/useElection'
import { useVotingToken } from '@/hooks/useVotingToken'
import { useAccount } from 'wagmi'
import { formatEther } from 'viem'
import { useState } from 'react'

export function CandidateList() {
  const { isConnected } = useAccount()
  const { 
    electionInfo, 
    allCandidates, 
    hasVoted, 
    userVote, 
    vote, 
    isVoting, 
    setError 
  } = useElection()
  const { canVote } = useVotingToken()
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)
  
  if (!allCandidates || allCandidates.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 hover-lift animate-slide-in">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
            <span className="text-xl">🏆</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Candidats</h3>
            <p className="text-gray-400 text-sm">Liste des participants à l&apos;élection</p>
          </div>
        </div>
        
        <div className="text-center py-12">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">👥</span>
          </div>
          <h4 className="text-xl font-semibold text-white mb-3">Aucun candidat ajouté</h4>
          <p className="text-gray-400 max-w-md mx-auto">
            Aucun candidat n&apos;a été ajouté pour le moment. Utilisez le panel administrateur pour ajouter des candidats.
          </p>
        </div>
      </div>
    )
  }
  
  const isElectionActive = electionInfo?.isActive && 
    Date.now() / 1000 >= Number(electionInfo.startTime) &&
    Date.now() / 1000 <= Number(electionInfo.endTime)
  
  const handleVote = async (candidateId: number) => {
    if (!isConnected) {
      setError('Veuillez connecter votre wallet pour voter')
      return
    }
    
    if (hasVoted) {
      setError('Vous avez déjà voté pour cette élection')
      return
    }
    
    if (!canVote) {
      setError('Pouvoir de vote insuffisant (minimum 100 tokens)')
      return
    }
    
    if (!isElectionActive) {
      setError('L\'élection n\'est pas active')
      return
    }
    
    setSelectedCandidate(candidateId)
    setShowConfirm(true)
  }
  
  const confirmVote = async () => {
    if (selectedCandidate !== null) {
      try {
        await vote({ args: [BigInt(selectedCandidate)] })
        setShowConfirm(false)
        setSelectedCandidate(null)
      } catch (err) {
        console.error('Erreur lors du vote:', err)
      }
    }
  }
  
  const cancelVote = () => {
    setShowConfirm(false)
    setSelectedCandidate(null)
  }
  
  return (
    <div className="glass rounded-2xl p-8 hover-lift animate-slide-in">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
          <span className="text-xl">🏆</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Candidats au titre de meilleur joueur de handball</h3>
          <p className="text-gray-400 text-sm">Votez pour votre favori</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allCandidates.map((candidate, index) => (
          <div 
            key={index} 
            className={`glass-dark rounded-xl p-6 transition-all duration-300 hover-lift ${
              hasVoted && Number(userVote) === index
                ? 'border-2 border-green-500/50 bg-gradient-to-br from-green-500/20 to-emerald-500/20'
                : 'border border-gray-700/50 hover:border-purple-500/50'
            }`}
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {candidate.name.charAt(0)}
              </div>
              
              <h4 className="text-xl font-bold text-white mb-2">{candidate.name}</h4>
              <p className="text-gray-300 mb-4 text-sm leading-relaxed">{candidate.description}</p>
              
              <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30">
                <div className="text-2xl font-bold text-white">
                  {formatEther(candidate.voteCount || BigInt(0))}
                </div>
                <div className="text-sm text-gray-400">tokens de vote</div>
              </div>
              
              {hasVoted && Number(userVote) === index && (
                <div className="mb-4 p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg">
                  <div className="text-green-400 font-semibold flex items-center justify-center space-x-2">
                    <span className="text-lg">✅</span>
                    <span>Votre vote</span>
                  </div>
                </div>
              )}
              
              {isConnected && !hasVoted && canVote && isElectionActive && (
                <button
                  onClick={() => handleVote(index)}
                  disabled={isVoting}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                >
                  {isVoting ? 'Vote en cours...' : 'Voter'}
                </button>
              )}
              
              {isConnected && !canVote && (
                <div className="p-3 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-lg">
                  <div className="text-red-400 text-sm font-medium flex items-center justify-center space-x-2">
                    <span>❌</span>
                    <span>Pouvoir de vote insuffisant</span>
                  </div>
                </div>
              )}
              
              {!isConnected && (
                <div className="p-3 bg-gradient-to-r from-gray-500/20 to-slate-500/20 border border-gray-500/30 rounded-lg">
                  <div className="text-gray-400 text-sm flex items-center justify-center space-x-2">
                    <span>🔗</span>
                    <span>Connectez votre wallet pour voter</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Modal de confirmation */}
      {showConfirm && selectedCandidate !== null && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="glass rounded-2xl p-8 max-w-md w-full mx-4 animate-slide-in">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🗳️</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Confirmer votre vote</h3>
              <p className="text-gray-300 leading-relaxed">
                Êtes-vous sûr de vouloir voter pour <span className="text-purple-400 font-semibold">{allCandidates[selectedCandidate]?.name}</span> ?
              </p>
              <div className="mt-3 p-3 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-lg">
                <p className="text-red-400 text-sm font-medium">⚠️ Cette action est irréversible</p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={confirmVote}
                disabled={isVoting}
                className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
              >
                {isVoting ? 'Vote en cours...' : 'Confirmer le vote'}
              </button>
              <button
                onClick={cancelVote}
                disabled={isVoting}
                className="flex-1 bg-gradient-to-r from-gray-500 to-slate-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-gray-600 hover:to-slate-600 transition-all duration-300 transform hover:scale-105"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

