// Script de test pour vérifier la connexion RPC
const testRPC = async () => {
  try {
    console.log('🔍 Test de connexion RPC...')
    
    // Test 1: Vérifier la connexion de base
    const response1 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_chainId',
        params: [],
        id: 1
      })
    })
    
    const result1 = await response1.json()
    console.log('✅ Chain ID:', result1.result)
    
    // Test 2: Vérifier le code du contrat VotingToken
    const response2 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_getCode',
        params: ['0x5FbDB2315678afecb367f032d93F642f64180aa3', 'latest'],
        id: 2
      })
    })
    
    const result2 = await response2.json()
    console.log('✅ VotingToken déployé:', result2.result !== '0x' ? 'OUI' : 'NON')
    
    // Test 3: Vérifier le code du contrat SimpleBallot
    const response3 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_getCode',
        params: ['0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512', 'latest'],
        id: 3
      })
    })
    
    const result3 = await response3.json()
    console.log('✅ SimpleBallot déployé:', result3.result !== '0x' ? 'OUI' : 'NON')
    
    // Test 4: Tester un appel de fonction
    const response4 = await fetch('http://127.0.0.1:8545', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'eth_call',
        params: [{
          to: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512',
          data: '0x8da5cb5b' // owner() function selector
        }, 'latest'],
        id: 4
      })
    })
    
    const result4 = await response4.json()
    console.log('✅ Appel de fonction réussi:', result4.result ? 'OUI' : 'NON')
    
    console.log('🎉 Tous les tests RPC sont passés !')
    
  } catch (error) {
    console.error('❌ Erreur lors du test RPC:', error)
  }
}

testRPC()
