// Script de test pour vérifier le contrat
const testContract = async () => {
  try {
    console.log('🔍 Test du contrat SimpleBallot...')
    
    const contractAddress = '0x0B306BF915C4d645ff596e518fAf3F9669b97016'
    
    // Test 1: Vérifier l'owner
    const response1 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_call',
        params: [{
          to: contractAddress,
          data: '0x8da5cb5b' // owner()
        }, 'latest'],
        id: 1
      })
    })
    
    const result1 = await response1.json()
    console.log('✅ Owner:', result1.result)
    
    // Test 2: Vérifier hasActiveElection
    const response2 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_call',
        params: [{
          to: contractAddress,
          data: '0x7dc68e27' // hasActiveElection()
        }, 'latest'],
        id: 2
      })
    })
    
    const result2 = await response2.json()
    console.log('✅ Has Active Election:', result2)
    
    // Test 3: Vérifier getElectionTitle
    const response3 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_call',
        params: [{
          to: contractAddress,
          data: '0x8c5be1e5' // getElectionTitle()
        }, 'latest'],
        id: 3
      })
    })
    
    const result3 = await response3.json()
    console.log('✅ Election Title:', result3)
    
    // Test 4: Vérifier getCandidateCount
    const response4 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_call',
        params: [{
          to: contractAddress,
          data: '0x8f4f1a4b' // getCandidateCount()
        }, 'latest'],
        id: 4
      })
    })
    
    const result4 = await response4.json()
    console.log('✅ Candidate Count:', result4)
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error)
  }
}

testContract()
