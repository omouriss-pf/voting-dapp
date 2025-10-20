'use client'

import { useAccount } from 'wagmi'
import { useState } from 'react'
import { AdminModal } from './AdminModal'

export function AdminButton() {
  const { address, isConnected } = useAccount()
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  // Vérifier si l'utilisateur est l'admin (owner du contrat)
  const isAdmin = isConnected && address // Dans un vrai projet, vérifier si address === owner
  
  if (!isAdmin) {
    return null
  }
  
  return (
    <>
      {/* Bouton flottant */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Ouvrir le panel administrateur"
      >
        <div className="relative">
          {/* Effet de pulsation */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500 to-pink-500 animate-ping opacity-75"></div>
          
          {/* Bouton principal */}
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center shadow-2xl hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110 group-hover:rotate-12">
            <span className="text-2xl">⚙️</span>
          </div>
          
          {/* Tooltip */}
          <div className="absolute right-20 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
            <div className="bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg border border-gray-700 whitespace-nowrap">
              <div className="text-sm font-medium">Panel Administrateur</div>
              <div className="text-xs text-gray-400">Gestion du système</div>
            </div>
            {/* Flèche */}
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-8 border-l-gray-900 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
          </div>
        </div>
      </button>
      
      {/* Modal */}
      <AdminModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  )
}
