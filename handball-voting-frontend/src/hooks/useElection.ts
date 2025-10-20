import { useReadContract, useWriteContract, useAccount } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/contracts/addresses'
import { SIMPLE_BALLOT_ABI } from '@/contracts/abis'
import { useState } from 'react'
import { useChainId } from 'wagmi'

export interface ElectionInfo {
  title: string
  description: string
  startTime: bigint
  endTime: bigint
  isActive: boolean
  isCompleted: boolean
  winner: string
  totalVotes: bigint
}

export interface Candidate {
  name: string
  description: string
  candidateAddress: string
  voteCount: bigint
  isActive: boolean
}

export function useElection() {
  const { address } = useAccount()
  const chainId = useChainId()
  const [error, setError] = useState<string | null>(null)
  
  // Adresse du contrat basée sur la chaîne
  const contractAddress = CONTRACT_ADDRESSES.SimpleBallot[chainId as keyof typeof CONTRACT_ADDRESSES.SimpleBallot] as `0x${string}`
  
  // Vérification de l'adresse du contrat
  if (!contractAddress || contractAddress === '0x0000000000000000000000000000000000000000') {
    console.error('❌ Adresse du contrat invalide:', contractAddress, 'pour chainId:', chainId)
  }
  
  // Lecture des informations de l'élection - utiliser getBallotInfo
  const { data: electionInfo, refetch: refetchElectionInfo, error: electionInfoError } = useReadContract({
    address: contractAddress,
    abi: SIMPLE_BALLOT_ABI,
    functionName: 'getBallotInfo',
  }) as { data: ElectionInfo | undefined, refetch: () => void, error: Error | null }
  
  // Debug logs pour les informations de l'élection
  console.log('🔍 Election Info Debug:', {
    contractAddress,
    chainId,
    electionInfo,
    electionInfoError,
    hasElectionInfo: !!electionInfo
  })
  
  // Lecture du nombre de candidats
  const { data: candidateCount, refetch: refetchCandidateCount } = useReadContract({
    address: contractAddress,
    abi: SIMPLE_BALLOT_ABI,
    functionName: 'getCandidateCount',
  }) as { data: bigint | undefined, refetch: () => void }
  
  // Lecture de tous les candidats
  const { data: allCandidates, refetch: refetchAllCandidates } = useReadContract({
    address: contractAddress,
    abi: SIMPLE_BALLOT_ABI,
    functionName: 'getAllCandidates',
  }) as { data: Candidate[] | undefined, refetch: () => void }
  
  // Vérification si l'utilisateur a voté
  const { data: hasVoted, refetch: refetchHasVoted } = useReadContract({
    address: contractAddress,
    abi: SIMPLE_BALLOT_ABI,
    functionName: 'hasUserVoted',
    args: address ? [address] : undefined,
  }) as { data: boolean | undefined, refetch: () => void }
  
  // Vote de l'utilisateur
  const { data: userVote, refetch: refetchUserVote } = useReadContract({
    address: contractAddress,
    abi: SIMPLE_BALLOT_ABI,
    functionName: 'getUserVote',
    args: address ? [address] : undefined,
  }) as { data: bigint | undefined, refetch: () => void }
  
  // Écriture des contrats - utiliser une seule instance
  const { writeContract, isPending: isCreatingElection } = useWriteContract()
  const { writeContract: writeContract2, isPending: isAddingCandidate } = useWriteContract()
  const { writeContract: writeContract3, isPending: isVoting } = useWriteContract()
  const { writeContract: writeContract4, isPending: isDeclaringWinner } = useWriteContract()
  const { writeContract: writeContract5, isPending: isCancellingElection } = useWriteContract()
  
  // Fonction pour créer une élection
  const createElection = async ({ args }: { args: [string, string, bigint] }) => {
    try {
      setError(null)
      console.log('🚀 Tentative de création d\'élection avec les arguments:', args)
      console.log('📍 Adresse du contrat:', contractAddress)
      console.log('🔗 Chain ID:', chainId)
      
      await writeContract({
        address: contractAddress,
        abi: SIMPLE_BALLOT_ABI,
        functionName: 'createBallot',
        args,
      })
      
      console.log('✅ Élection créée avec succès')
      // Rafraîchir les données après la création
      setTimeout(() => {
        refetchElectionInfo()
      }, 2000)
    } catch (err: unknown) {
      console.error('❌ Erreur lors de la création de l\'élection:', err)
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la création de l\'élection'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour ajouter un candidat
  const addCandidate = async ({ args }: { args: [string, string, `0x${string}`] }) => {
    try {
      setError(null)
      await writeContract2({
        address: contractAddress,
        abi: SIMPLE_BALLOT_ABI,
        functionName: 'addCandidate',
        args,
      })
      // Rafraîchir les données après l'ajout
      setTimeout(() => {
        refetchAllCandidates()
        refetchCandidateCount()
      }, 2000)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'ajout du candidat'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour voter
  const vote = async ({ args }: { args: [bigint] }) => {
    try {
      setError(null)
      await writeContract3({
        address: contractAddress,
        abi: SIMPLE_BALLOT_ABI,
        functionName: 'vote',
        args,
      })
      // Rafraîchir les données après le vote
      setTimeout(() => {
        refetchAllCandidates()
        refetchHasVoted()
        refetchUserVote()
        refetchElectionInfo()
      }, 2000)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du vote'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour déclarer le gagnant
  const declareWinner = async () => {
    try {
      setError(null)
      await writeContract4({
        address: contractAddress,
        abi: SIMPLE_BALLOT_ABI,
        functionName: 'declareWinner',
      })
      // Rafraîchir les données après la déclaration
      setTimeout(() => {
        refetchElectionInfo()
        refetchAllCandidates()
      }, 2000)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la déclaration du gagnant'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour annuler l'élection
  const cancelElection = async () => {
    try {
      setError(null)
      await writeContract5({
        address: contractAddress,
        abi: SIMPLE_BALLOT_ABI,
        functionName: 'cancelBallot',
      })
      // Rafraîchir les données après l'annulation
      setTimeout(() => {
        refetchElectionInfo()
      }, 2000)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'annulation de l\'élection'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour rafraîchir toutes les données
  const refetchAll = () => {
    refetchElectionInfo()
    refetchCandidateCount()
    refetchAllCandidates()
    refetchHasVoted()
    refetchUserVote()
  }
  
  return {
    electionInfo,
    candidateCount,
    allCandidates,
    hasVoted,
    userVote,
    createElection,
    addCandidate,
    vote,
    declareWinner,
    cancelElection,
    isCreatingElection,
    isAddingCandidate,
    isVoting,
    isDeclaringWinner,
    isCancellingElection,
    error,
    setError,
    refetchAll,
  }
}
