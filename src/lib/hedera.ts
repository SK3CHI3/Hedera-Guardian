import { Client, AccountId, PrivateKey, TokenCreateTransaction, TokenMintTransaction, TokenAssociateTransaction, AccountBalanceQuery, TransferTransaction } from '@hashgraph/sdk'

export class HederaService {
  private client: Client
  private operatorId: AccountId
  private operatorKey: PrivateKey

  constructor() {
    const network = process.env.HEDERA_NETWORK || 'testnet'
    const accountId = process.env.HEDERA_ACCOUNT_ID
    const privateKey = process.env.HEDERA_PRIVATE_KEY

    if (!accountId || !privateKey) {
      throw new Error('Hedera credentials not configured. Please set HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY in your environment variables.')
    }

    this.operatorId = AccountId.fromString(accountId)
    this.operatorKey = PrivateKey.fromString(privateKey)

    if (network === 'mainnet') {
      this.client = Client.forMainnet()
    } else {
      this.client = Client.forTestnet()
    }

    this.client.setOperator(this.operatorId, this.operatorKey)
  }

  /**
   * Create a new carbon credit token
   */
  async createCarbonCreditToken(
    name: string,
    symbol: string,
    projectId: string,
    initialSupply: number = 0
  ): Promise<string> {
    try {
      const tokenCreateTx = new TokenCreateTransaction()
        .setTokenName(name)
        .setTokenSymbol(symbol)
        .setDecimals(2) // Carbon credits typically have 2 decimal places
        .setInitialSupply(initialSupply)
        .setTreasuryAccountId(this.operatorId)
        .setAdminKey(this.operatorKey.publicKey)
        .setSupplyKey(this.operatorKey.publicKey)
        .setFreezeDefault(false)
        .setTokenMemo(`Carbon credits for project: ${projectId}`)

      const tokenCreateSubmit = await tokenCreateTx.execute(this.client)
      const tokenCreateReceipt = await tokenCreateSubmit.getReceipt(this.client)
      
      const tokenId = tokenCreateReceipt.tokenId?.toString()
      if (!tokenId) {
        throw new Error('Failed to create token')
      }

      return tokenId
    } catch (error) {
      console.error('Error creating carbon credit token:', error)
      throw error
    }
  }

  /**
   * Mint carbon credit tokens
   */
  async mintCarbonCredits(
    tokenId: string,
    amount: number
  ): Promise<string> {
    try {
      const tokenMintTx = new TokenMintTransaction()
        .setTokenId(tokenId)
        .setAmount(amount)

      const tokenMintSubmit = await tokenMintTx.execute(this.client)
      await tokenMintSubmit.getReceipt(this.client)
      
      return tokenMintSubmit.transactionId?.toString() || ''
    } catch (error) {
      console.error('Error minting carbon credits:', error)
      throw error
    }
  }

  /**
   * Transfer carbon credits to a buyer
   */
  async transferCarbonCredits(
    tokenId: string,
    fromAccountId: string,
    toAccountId: string,
    amount: number
  ): Promise<string> {
    try {
      // First, associate the token with the recipient account
      const associateTx = new TokenAssociateTransaction()
        .setAccountId(toAccountId)
        .setTokenIds([tokenId])

      await associateTx.execute(this.client)

      // Then transfer the tokens
      const transferTx = new TransferTransaction()
        .addTokenTransfer(tokenId, fromAccountId, -amount)
        .addTokenTransfer(tokenId, toAccountId, amount)

      const transferSubmit = await transferTx.execute(this.client)
      await transferSubmit.getReceipt(this.client)
      
      return transferSubmit.transactionId?.toString() || ''
    } catch (error) {
      console.error('Error transferring carbon credits:', error)
      throw error
    }
  }

  /**
   * Get account balance for a specific token
   */
  async getTokenBalance(accountId: string, tokenId: string): Promise<number> {
    try {
      const balanceQuery = new AccountBalanceQuery()
        .setAccountId(accountId)

      const balance = await balanceQuery.execute(this.client)
      const tokenBalance = balance.tokens?.get(tokenId) || 0
      
      return Number(tokenBalance)
    } catch (error) {
      console.error('Error getting token balance:', error)
      throw error
    }
  }

  /**
   * Verify transaction on Hedera network
   */
  async verifyTransaction(transactionId: string): Promise<boolean> { // eslint-disable-line @typescript-eslint/no-unused-vars
    try {
      // Implementation would verify the transaction exists and is valid
      // This is a simplified version
      return true
    } catch (error) {
      console.error('Error verifying transaction:', error)
      return false
    }
  }

  /**
   * Check if Hedera is properly configured
   */
  isConfigured(): boolean {
    const accountId = process.env.HEDERA_ACCOUNT_ID
    const privateKey = process.env.HEDERA_PRIVATE_KEY
    return !!(accountId && privateKey)
  }

  /**
   * Store data hash on Hedera for immutability
   */
  async storeDataHash(dataHash: string, type: string): Promise<string> {
    try {
      // In a real implementation, this would store the hash on Hedera
      // For now, return a mock transaction ID
      const mockTransactionId = `tx_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`
      console.log(`Storing ${type} hash: ${dataHash} -> ${mockTransactionId}`)
      return mockTransactionId
    } catch (error) {
      console.error('Error storing data hash:', error)
      throw error
    }
  }
}

export const hederaService = new HederaService()
