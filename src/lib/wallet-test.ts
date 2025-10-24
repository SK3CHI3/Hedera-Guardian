/**
 * Wallet Detection Test
 * This file tests the wallet detection functionality based on official Hedera documentation
 */

import { walletService } from './wallet'

export async function testWalletDetection() {
  console.log('🔍 Testing Wallet Detection...')
  
  // Test wallet detection
  const detectedWallets = walletService.detectWallets()
  console.log('Detected wallets:', detectedWallets)
  
  // Test connection attempts
  if (detectedWallets.hashpack) {
    console.log('🔗 HashPack detected, testing connection...')
    try {
      const result = await walletService.connectHashPack()
      console.log('HashPack connection result:', result)
    } catch (error) {
      console.error('HashPack connection error:', error)
    }
  }
  
  if (detectedWallets.blade) {
    console.log('🔗 Blade detected, testing connection...')
    try {
      const result = await walletService.connectBlade()
      console.log('Blade connection result:', result)
    } catch (error) {
      console.error('Blade connection error:', error)
    }
  }
  
  if (detectedWallets.metamask) {
    console.log('🔗 MetaMask detected, testing connection...')
    try {
      const result = await walletService.connectMetaMask()
      console.log('MetaMask connection result:', result)
    } catch (error) {
      console.error('MetaMask connection error:', error)
    }
  }
  
  // Test wallet instructions
  console.log('📋 Wallet instructions for different roles:')
  console.log('Corporate:', walletService.getWalletInstructions('corporate'))
  console.log('NGO:', walletService.getWalletInstructions('ngo'))
  console.log('Admin:', walletService.getWalletInstructions('admin'))
  console.log('Community:', walletService.getWalletInstructions('community'))
  
  console.log('✅ Wallet detection test completed')
}

// Export for use in components
export { walletService }
