import { useReadContract, useWriteContract, useAccount } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/contracts/addresses'
import { VOTING_TOKEN_ABI } from '@/contracts/abis'
import { useState } from 'react'
import { useChainId } from 'wagmi'

export function useVotingToken() {
  const { address } = useAccount()
  const chainId = useChainId()
  const [error, setError] = useState<string | null>(null)
  
  // Adresse du contrat basée sur la chaîne
  const contractAddress = CONTRACT_ADDRESSES.VotingToken[chainId as keyof typeof CONTRACT_ADDRESSES.VotingToken] as `0x${string}`
  
  // Lecture du solde de l'utilisateur
  const { data: balance, refetch: refetchBalance } = useReadContract({
    address: contractAddress,
    abi: VOTING_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  }) as { data: bigint | undefined, refetch: () => void }
  
  // Lecture du pouvoir de vote de l'utilisateur
  const { data: votingPower, refetch: refetchVotingPower } = useReadContract({
    address: contractAddress,
    abi: VOTING_TOKEN_ABI,
    functionName: 'getVotes',
    args: address ? [address] : undefined,
  }) as { data: bigint | undefined, refetch: () => void }
  
  // Lecture des informations du token
  const { data: name } = useReadContract({
    address: contractAddress,
    abi: VOTING_TOKEN_ABI,
    functionName: 'name',
  }) as { data: string | undefined }
  
  const { data: symbol } = useReadContract({
    address: contractAddress,
    abi: VOTING_TOKEN_ABI,
    functionName: 'symbol',
  }) as { data: string | undefined }
  
  const { data: decimals } = useReadContract({
    address: contractAddress,
    abi: VOTING_TOKEN_ABI,
    functionName: 'decimals',
  }) as { data: number | undefined }
  
  const { data: totalSupply } = useReadContract({
    address: contractAddress,
    abi: VOTING_TOKEN_ABI,
    functionName: 'totalSupply',
  }) as { data: bigint | undefined }
  
  // Écriture des contrats
  const { writeContract: writeContract, isPending: isMinting } = useWriteContract()
  const { writeContract: writeContract2, isPending: isDelegating } = useWriteContract()
  
  // Fonction pour mint des tokens
  const mint = async ({ args }: { args: [`0x${string}`, bigint] }) => {
    try {
      setError(null)
      await writeContract({
        address: contractAddress,
        abi: VOTING_TOKEN_ABI,
        functionName: 'mint',
        args,
      })
      // Rafraîchir les données après le mint
      setTimeout(() => {
        refetchBalance()
        refetchVotingPower()
      }, 2000)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du mint des tokens'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour déléguer des votes
  const delegate = async ({ args }: { args: [`0x${string}`] }) => {
    try {
      setError(null)
      await writeContract2({
        address: contractAddress,
        abi: VOTING_TOKEN_ABI,
        functionName: 'delegate',
        args,
      })
      // Rafraîchir les données après la délégation
      setTimeout(() => {
        refetchVotingPower()
      }, 2000)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la délégation'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour rafraîchir toutes les données
  const refetchAll = () => {
    refetchBalance()
    refetchVotingPower()
  }
  
  // Vérifier si l'utilisateur peut voter (minimum 100 tokens)
  const canVote = balance ? balance >= BigInt(100 * 10**18) : false
  
  return {
    balance,
    votingPower,
    name,
    symbol,
    decimals,
    totalSupply,
    mint,
    delegate,
    isMinting,
    isDelegating,
    canVote,
    error,
    setError,
    refetchAll,
  }
}
