'use client'

import { useElection } from '@/hooks/useElection'
import { useVotingToken } from '@/hooks/useVotingToken'
import { useState } from 'react'
import { X } from 'lucide-react'

interface AdminModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AdminModal({ isOpen, onClose }: AdminModalProps) {
  const [activeTab, setActiveTab] = useState<'election' | 'candidates' | 'tokens' | 'actions'>('election')
  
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
  
  const handballLegends = [
    { name: 'Nikola Karabatic', description: 'Légende française, triple champion du monde', address: '0x1111111111111111111111111111111111111111' },
    { name: 'Mikkel Hansen', description: 'Meilleur buteur danois de l\'histoire', address: '0x2222222222222222222222222222222222222222' },
    { name: 'Arpad Sterbik', description: 'Gardien légendaire espagnol', address: '0x3333333333333333333333333333333333333333' },
    { name: 'Ivano Balic', description: 'Magicien croate, génie créatif', address: '0x4444444444444444444444444444444444444444' },
    { name: 'Jackson Richardson', description: 'Pionnier français du handball moderne', address: '0x5555555555555555555555555555555555555555' }
  ]
  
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
  
  if (!isOpen) return null
  
  const tabs = [
    { id: 'election', label: 'Élection', icon: '📝' },
    { id: 'candidates', label: 'Candidats', icon: '👤' },
    { id: 'tokens', label: 'Tokens', icon: '🪙' },
    { id: 'actions', label: 'Actions', icon: '⚡' }
  ]
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700 bg-gradient-to-r from-red-500/10 to-pink-500/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center">
              <span className="text-lg">⚙️</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Panel Administrateur</h2>
              <p className="text-gray-400 text-sm">Gestion du système de vote</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-700 bg-gray-800/50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'text-white bg-gradient-to-r from-red-500/20 to-pink-500/20 border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        
        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
              <div className="flex items-center space-x-3">
                <span className="text-red-400">⚠️</span>
                <p className="text-red-400 font-medium">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="text-red-400 hover:text-red-300 transition-colors ml-auto"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
          
          {/* Tab Election */}
          {activeTab === 'election' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Créer une nouvelle élection</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Titre</label>
                    <input
                      type="text"
                      value={electionForm.title}
                      onChange={(e) => setElectionForm({...electionForm, title: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                      placeholder="Ex: Meilleur joueur de handball"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea
                      value={electionForm.description}
                      onChange={(e) => setElectionForm({...electionForm, description: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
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
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                      placeholder="7"
                    />
                  </div>
                  <button
                    onClick={handleCreateElection}
                    disabled={isCreatingElection}
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {isCreatingElection ? 'Création...' : 'Créer l\'élection'}
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Tab Candidates */}
          {activeTab === 'candidates' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Ajouter un candidat</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Nom</label>
                    <input
                      type="text"
                      value={candidateForm.name}
                      onChange={(e) => setCandidateForm({...candidateForm, name: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                      placeholder="Ex: Nikola Karabatic"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea
                      value={candidateForm.description}
                      onChange={(e) => setCandidateForm({...candidateForm, description: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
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
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all font-mono text-sm"
                      placeholder="0x..."
                    />
                  </div>
                  <button
                    onClick={handleAddCandidate}
                    disabled={isAddingCandidate}
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {isAddingCandidate ? 'Ajout...' : 'Ajouter le candidat'}
                  </button>
                </div>
              </div>
              
              {/* Boutons rapides pour les légendes du handball */}
              <div>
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
                      className="text-left p-3 text-sm bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border border-gray-600 hover:border-red-500/50 transition-all duration-300"
                    >
                      <div className="font-medium text-white">{legend.name}</div>
                      <div className="text-gray-400 text-xs mt-1">{legend.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Tab Tokens */}
          {activeTab === 'tokens' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Mint des tokens de vote</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Adresse destinataire</label>
                    <input
                      type="text"
                      value={mintForm.to}
                      onChange={(e) => setMintForm({...mintForm, to: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all font-mono text-sm"
                      placeholder="0x..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Montant (tokens)</label>
                    <input
                      type="number"
                      value={mintForm.amount}
                      onChange={(e) => setMintForm({...mintForm, amount: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                      placeholder="1000"
                    />
                  </div>
                  <button
                    onClick={handleMint}
                    disabled={isMinting}
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {isMinting ? 'Mint...' : 'Mint des tokens'}
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Tab Actions */}
          {activeTab === 'actions' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Actions sur l'élection</h3>
                <div className="space-y-4">
                  <button
                    onClick={() => declareWinner()}
                    disabled={isDeclaringWinner}
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {isDeclaringWinner ? 'Déclaration...' : 'Déclarer le gagnant'}
                  </button>
                  <button
                    onClick={() => cancelElection()}
                    disabled={isCancellingElection}
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {isCancellingElection ? 'Annulation...' : 'Annuler l\'élection'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
