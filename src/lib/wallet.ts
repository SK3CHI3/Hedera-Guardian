import { Client, AccountId, AccountBalanceQuery, Wallet, PrivateKey } from '@hashgraph/sdk'

export interface WalletUser {
  accountId: string
  publicKey: string
  walletType: 'hashpack' | 'blade' | 'metamask'
  isConnected: boolean
}

export interface WalletTransaction {
  transactionId: string
  status: 'pending' | 'completed' | 'failed'
  gasUsed: number
  timestamp: string
}

export class WalletService {
  private client: Client
  private isConnected: boolean = false
  private currentUser: WalletUser | null = null
  private wallet: Wallet | null = null

  constructor() {
    this.client = Client.forTestnet() // or mainnet based on environment
  }

  /**
   * Detect available wallets
   */
  detectWallets(): { hashpack: boolean; blade: boolean; metamask: boolean } {
    if (typeof window === 'undefined') {
      return { hashpack: false, blade: false, metamask: false }
    }

    return {
      hashpack: !!(window as unknown as { hashpack?: unknown }).hashpack,
      blade: !!(window as unknown as { blade?: unknown }).blade,
      metamask: !!(window as unknown as { ethereum?: unknown }).ethereum
    }
  }

  /**
   * Connect to HashPack wallet using official Hedera SDK approach
   */
  async connectHashPack(): Promise<{ success: boolean; user?: WalletUser; error?: string }> {
    try {
      if (typeof window === 'undefined' || !(window as unknown as { hashpack?: unknown }).hashpack) {
        return { success: false, error: 'HashPack wallet not found. Please install HashPack browser extension.' }
      }

      // Check if HashPack is available and request connection
      const hashpack = (window as unknown as { hashpack: { connect: () => Promise<{ account: string }> } }).hashpack
      
      // Request connection to HashPack
      const connectionResult = await hashpack.connect()
      
      if (!connectionResult || !connectionResult.account) {
        return { success: false, error: 'Failed to get account from HashPack' }
      }

      const accountId = connectionResult.account
      
      // For HashPack, we need to use their signing methods
      // The actual private key is managed by HashPack
      this.currentUser = {
        accountId: accountId,
        publicKey: '', // HashPack manages keys internally
        walletType: 'hashpack',
        isConnected: true
      }

      this.isConnected = true
      return { success: true, user: this.currentUser }
    } catch (error) {
      console.error('HashPack connection error:', error)
      return { success: false, error: 'Failed to connect to HashPack wallet' }
    }
  }

  /**
   * Connect to Blade wallet using official Hedera SDK approach
   */
  async connectBlade(): Promise<{ success: boolean; user?: WalletUser; error?: string }> {
    try {
      if (typeof window === 'undefined' || !(window as unknown as { blade?: unknown }).blade) {
        return { success: false, error: 'Blade wallet not found. Please install Blade browser extension.' }
      }

      const blade = (window as unknown as { blade: { connect: () => Promise<{ account: string }> } }).blade
      
      // Request connection to Blade
      const connectionResult = await blade.connect()
      
      if (!connectionResult || !connectionResult.account) {
        return { success: false, error: 'Failed to get account from Blade' }
      }

      const accountId = connectionResult.account
      
      this.currentUser = {
        accountId: accountId,
        publicKey: '', // Blade manages keys internally
        walletType: 'blade',
        isConnected: true
      }

      this.isConnected = true
      return { success: true, user: this.currentUser }
    } catch (error) {
      console.error('Blade connection error:', error)
      return { success: false, error: 'Failed to connect to Blade wallet' }
    }
  }

  /**
   * Connect to MetaMask (for Ethereum-compatible wallets)
   */
  async connectMetaMask(): Promise<{ success: boolean; user?: WalletUser; error?: string }> {
    try {
      if (typeof window === 'undefined' || !(window as unknown as { ethereum?: unknown }).ethereum) {
        return { success: false, error: 'MetaMask wallet not found. Please install MetaMask browser extension.' }
      }

      const ethereum = (window as unknown as { ethereum: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> } }).ethereum
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' }) as string[]
      
      if (!accounts || accounts.length === 0) {
        return { success: false, error: 'No accounts found in MetaMask' }
      }

      const account = accounts[0]

      this.currentUser = {
        accountId: account,
        publicKey: '',
        walletType: 'metamask',
        isConnected: true
      }

      this.isConnected = true
      return { success: true, user: this.currentUser }
    } catch (error) {
      console.error('MetaMask connection error:', error)
      return { success: false, error: 'Failed to connect to MetaMask wallet' }
    }
  }

  /**
   * Create a Hedera Wallet instance for local wallet operations
   * This is used when users provide their own private keys
   */
  async createLocalWallet(accountId: string, privateKey: string): Promise<{ success: boolean; wallet?: Wallet; error?: string }> {
    try {
      const accountIdObj = AccountId.fromString(accountId)
      const privateKeyObj = PrivateKey.fromString(privateKey)
      
      const wallet = new Wallet(accountIdObj, privateKeyObj)
      
      // Test the wallet by getting account balance
      await wallet.getAccountBalance()
      
      this.wallet = wallet
      this.isConnected = true
      
      this.currentUser = {
        accountId: accountId,
        publicKey: privateKeyObj.publicKey.toString(),
        walletType: 'hashpack', // Default to hashpack for local wallets
        isConnected: true
      }

      return { success: true, wallet }
    } catch (error) {
      console.error('Local wallet creation error:', error)
      return { success: false, error: 'Failed to create local wallet. Please check your account ID and private key.' }
    }
  }

  /**
   * Disconnect wallet
   */
  async disconnect(): Promise<{ success: boolean; error?: string }> {
    try {
      this.isConnected = false
      this.currentUser = null
      this.wallet = null
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Failed to disconnect wallet' }
    }
  }

  /**
   * Get current wallet instance
   */
  getWallet(): Wallet | null {
    return this.wallet
  }

  /**
   * Get current wallet user
   */
  getCurrentUser(): WalletUser | null {
    return this.currentUser
  }

  /**
   * Check if wallet is connected
   */
  isWalletConnected(): boolean {
    return this.isConnected && this.currentUser !== null
  }

  /**
   * Sign a message with the connected wallet using official Hedera SDK
   */
  async signMessage(message: string): Promise<{ success: boolean; signature?: string; error?: string }> {
    if (!this.isConnected || !this.currentUser) {
      return { success: false, error: 'Wallet not connected' }
    }

    try {
      let signature: string

      // If we have a local wallet instance, use it for signing
      if (this.wallet) {
        const messageBytes = new TextEncoder().encode(message)
        const signatureBytes = await this.wallet.sign([messageBytes])
        signature = Buffer.from(signatureBytes[0] as unknown as Uint8Array).toString('hex')
      } else {
        // Use browser wallet APIs for signing
        switch (this.currentUser.walletType) {
          case 'hashpack':
            if (!(window as unknown as { hashpack?: unknown }).hashpack) {
              return { success: false, error: 'HashPack wallet not available' }
            }
            signature = await (window as unknown as { hashpack: { signMessage: (message: string) => Promise<string> } }).hashpack.signMessage(message)
            break
          case 'blade':
            if (!(window as unknown as { blade?: unknown }).blade) {
              return { success: false, error: 'Blade wallet not available' }
            }
            signature = await (window as unknown as { blade: { signMessage: (message: string) => Promise<string> } }).blade.signMessage(message)
            break
          case 'metamask':
            if (!(window as unknown as { ethereum?: unknown }).ethereum) {
              return { success: false, error: 'MetaMask wallet not available' }
            }
            signature = await (window as unknown as { ethereum: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> } }).ethereum.request({
              method: 'personal_sign',
              params: [message, this.currentUser.accountId]
            }) as string
            break
          default:
            return { success: false, error: 'Unsupported wallet type' }
        }
      }

      return { success: true, signature }
    } catch (error) {
      console.error('Message signing error:', error)
      return { success: false, error: 'Failed to sign message' }
    }
  }

  /**
   * Get wallet balance (HBAR) using official Hedera SDK
   */
  async getBalance(): Promise<{ success: boolean; balance?: number; error?: string }> {
    if (!this.isConnected || !this.currentUser) {
      return { success: false, error: 'Wallet not connected' }
    }

    try {
      let balance: number

      // If we have a local wallet instance, use it for balance
      if (this.wallet) {
        const balanceResult = await this.wallet.getAccountBalance()
        balance = Number(balanceResult.hbars.toTinybars()) / 100_000_000
      } else {
        // Use Hedera SDK directly for balance query
        const accountId = AccountId.fromString(this.currentUser.accountId)
        const balanceResult = await new AccountBalanceQuery()
          .setAccountId(accountId)
          .execute(this.client)
        balance = Number(balanceResult.hbars.toTinybars()) / 100_000_000
      }

      return { success: true, balance }
    } catch (error) {
      console.error('Balance query error:', error)
      return { success: false, error: 'Failed to get balance' }
    }
  }

  /**
   * Check if user has required role for wallet operations
   */
  isWalletRequired(role: string): boolean {
    return ['corporate', 'ngo', 'admin'].includes(role)
  }

  /**
   * Get wallet connection instructions for role
   */
  getWalletInstructions(role: string): string {
    switch (role) {
      case 'corporate':
        return 'Connect your wallet to purchase and retire carbon credits. You can use HashPack, Blade, or MetaMask.'
      case 'ngo':
        return 'Connect your wallet to verify projects and approve carbon credit issuances. Required for verification operations.'
      case 'admin':
        return 'Connect your wallet to manage platform operations and approve transactions. Required for administrative functions.'
      default:
        return 'Wallet connection not required for this role.'
    }
  }
}

// Extend Window interface for wallet types based on official documentation
declare global {
  interface Window {
    hashpack?: {
      connect: () => Promise<{ account: string }>
      signMessage: (message: string) => Promise<string>
      disconnect: () => Promise<void>
      isConnected: () => boolean
      getAccountInfo: () => Promise<{ account: string }>
    }
    blade?: {
      connect: () => Promise<{ account: string }>
      signMessage: (message: string) => Promise<string>
      disconnect: () => Promise<void>
      isConnected: () => boolean
      getAccountInfo: () => Promise<{ account: string }>
    }
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
      isConnected: () => boolean
      selectedAddress: string | null
    }
  }
}

export const walletService = new WalletService()
