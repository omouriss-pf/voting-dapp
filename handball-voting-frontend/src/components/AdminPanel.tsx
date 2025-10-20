'use client'

import { useElection } from '@/hooks/useElection'
import { useVotingToken } from '@/hooks/useVotingToken'
import { useAccount } from 'wagmi'
import { useState } from 'react'

export function AdminPanel() {
  const { address, isConnected } = useAccount()
  const { 
    createElection, 
    addCandidate, 
    declareWinner, 
    cancelElection,
    isCreatingElection,
    isAddingCandidate,
    isDeclaringWinner,
    isCancellingElection,
    error,
    setError
  } = useElection()
  const { mint, isMinting } = useVotingToken()
  
  const [electionForm, setElectionForm] = useState({
    title: 'Meilleur joueur de handball de tous les temps',
    description: 'Votez pour le plus grand joueur de handball de l\'histoire',
    duration: 7 * 24 * 60 * 60 // 7 jours en secondes
  })
  
  const [candidateForm, setCandidateForm] = useState({
    name: '',
    description: '',
    address: ''
  })
  
  const [mintForm, setMintForm] = useState({
    to: '',
    amount: '1000'
  })
  
  // Vérifier si l'utilisateur est l'admin (owner du contrat)
  const isAdmin = isConnected && address // Dans un vrai projet, vérifier si address === owner
  
  if (!isAdmin) {
    return (
      <div className="glass rounded-2xl p-8 hover-lift animate-slide-in">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center">
            <span className="text-xl">🔒</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Panel Administrateur</h2>
            <p className="text-gray-400 text-sm">Accès restreint</p>
          </div>
        </div>
        
        <div className="text-center py-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🚫</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Accès refusé</h3>
          <p className="text-gray-400">
            Seuls les administrateurs peuvent accéder à ce panel.
          </p>
        </div>
      </div>
    )
  }
  
  const handleCreateElection = async () => {
    try {
      await createElection({ 
        args: [electionForm.title, electionForm.description, BigInt(electionForm.duration)] 
      })
      setElectionForm({
        title: 'Meilleur joueur de handball de tous les temps',
        description: 'Votez pour le plus grand joueur de handball de l\'histoire',
        duration: 7 * 24 * 60 * 60
      })
    } catch (err) {
      console.error('Erreur création élection:', err)
    }
  }
  
  const handleAddCandidate = async () => {
    try {
      await addCandidate({ 
        args: [candidateForm.name, candidateForm.description, candidateForm.address as `0x${string}`] 
      })
      setCandidateForm({ name: '', description: '', address: '' })
    } catch (err) {
      console.error('Erreur ajout candidat:', err)
    }
  }
  
  const handleMint = async () => {
    try {
      await mint({ 
        args: [mintForm.to as `0x${string}`, BigInt(parseFloat(mintForm.amount) * 10**18)] 
      })
      setMintForm({ to: '', amount: '1000' })
    } catch (err) {
      console.error('Erreur mint:', err)
    }
  }
  
  const handballLegends = [
    { name: 'Nikola Karabatic', description: 'Légende française, triple champion du monde', address: '0x1111111111111111111111111111111111111111' },
    { name: 'Mikkel Hansen', description: 'Meilleur buteur danois de l\'histoire', address: '0x2222222222222222222222222222222222222222' },
    { name: 'Arpad Sterbik', description: 'Gardien légendaire espagnol', address: '0x3333333333333333333333333333333333333333' },
    { name: 'Ivano Balic', description: 'Magicien croate, génie créatif', address: '0x4444444444444444444444444444444444444444' },
    { name: 'Jackson Richardson', description: 'Pionnier français du handball moderne', address: '0x5555555555555555555555555555555555555555' }
  ]
  
  return (
    <div className="glass rounded-2xl p-8 hover-lift animate-slide-in">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center">
          <span className="text-xl">⚙️</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Panel Administrateur</h2>
          <p className="text-gray-400 text-sm">Gestion du système de vote</p>
        </div>
      </div>
      
      {error && (
        <div className="mb-6 p-4 glass-dark rounded-xl border border-red-500/30 bg-gradient-to-r from-red-500/10 to-orange-500/10">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-400 to-orange-500 flex items-center justify-center">
              <span className="text-sm">⚠️</span>
            </div>
            <div className="flex-1">
              <p className="text-red-400 font-medium">{error}</p>
            </div>
            <button 
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
      
      <div className="space-y-8">
        {/* Créer une élection */}
        <div className="glass-dark rounded-xl p-6 border border-blue-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center">
              <span className="text-sm">📝</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Créer une élection</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Titre</label>
              <input
                type="text"
                value={electionForm.title}
                onChange={(e) => setElectionForm({...electionForm, title: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Ex: Meilleur joueur de handball"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                value={electionForm.description}
                onChange={(e) => setElectionForm({...electionForm, description: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                rows={3}
                placeholder="Description de l'élection..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Durée (jours)</label>
              <input
                type="number"
                value={electionForm.duration / (24 * 60 * 60)}
                onChange={(e) => setElectionForm({...electionForm, duration: parseFloat(e.target.value) * 24 * 60 * 60})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="7"
              />
            </div>
            <button
              onClick={handleCreateElection}
              disabled={isCreatingElection}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              {isCreatingElection ? 'Création...' : 'Créer l&apos;élection'}
            </button>
          </div>
        </div>
        
        {/* Ajouter des candidats */}
        <div className="glass-dark rounded-xl p-6 border border-green-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
              <span className="text-sm">👤</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Ajouter un candidat</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Nom</label>
              <input
                type="text"
                value={candidateForm.name}
                onChange={(e) => setCandidateForm({...candidateForm, name: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                placeholder="Ex: Nikola Karabatic"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                value={candidateForm.description}
                onChange={(e) => setCandidateForm({...candidateForm, description: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                rows={2}
                placeholder="Ex: Légende française, triple champion du monde"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Adresse</label>
              <input
                type="text"
                value={candidateForm.address}
                onChange={(e) => setCandidateForm({...candidateForm, address: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all font-mono text-sm"
                placeholder="0x..."
              />
            </div>
            <button
              onClick={handleAddCandidate}
              disabled={isAddingCandidate}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              {isAddingCandidate ? 'Ajout...' : 'Ajouter le candidat'}
            </button>
          </div>
          
          {/* Boutons rapides pour les légendes du handball */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-300 mb-3">Légendes du handball (cliquez pour ajouter)</h4>
            <div className="grid grid-cols-1 gap-2">
              {handballLegends.map((legend, index) => (
                <button
                  key={index}
                  onClick={() => setCandidateForm({
                    name: legend.name,
                    description: legend.description,
                    address: legend.address
                  })}
                  className="text-left p-3 text-sm bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border border-gray-600 hover:border-green-500/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="font-medium text-white">{legend.name}</div>
                  <div className="text-gray-400 text-xs mt-1">{legend.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Actions d'élection */}
        <div className="glass-dark rounded-xl p-6 border border-yellow-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
              <span className="text-sm">⚡</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Actions d&apos;élection</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <button
              onClick={() => declareWinner()}
              disabled={isDeclaringWinner}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              {isDeclaringWinner ? 'Déclaration...' : 'Déclarer le gagnant'}
            </button>
            <button
              onClick={() => cancelElection()}
              disabled={isCancellingElection}
              className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              {isCancellingElection ? 'Annulation...' : 'Annuler l&apos;élection'}
            </button>
          </div>
        </div>
        
        {/* Mint des tokens */}
        <div className="glass-dark rounded-xl p-6 border border-purple-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
              <span className="text-sm">🪙</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Mint des tokens</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Adresse destinataire</label>
              <input
                type="text"
                value={mintForm.to}
                onChange={(e) => setMintForm({...mintForm, to: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all font-mono text-sm"
                placeholder="0x..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Montant (tokens)</label>
              <input
                type="number"
                value={mintForm.amount}
                onChange={(e) => setMintForm({...mintForm, amount: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="1000"
              />
            </div>
            <button
              onClick={handleMint}
              disabled={isMinting}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              {isMinting ? 'Mint...' : 'Mint des tokens'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

