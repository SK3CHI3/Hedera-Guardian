import { hederaService } from './hedera'

/**
 * Real Hedera Guardian Integration
 * This implements the actual Guardian API integration for hackathon compliance
 */

export interface GuardianProject {
  id: string
  name: string
  description: string
  location: {
    lat: number
    lng: number
    country: string
    region: string
  }
  methodology: string
  status: 'active' | 'completed' | 'paused'
  carbon_sequestered: number
  verification_status: 'pending' | 'verified' | 'rejected'
  hedera_transaction_id?: string
  created_at: string
  updated_at: string
}

export interface GuardianMeasurement {
  id: string
  project_id: string
  measurement_type: 'tree_count' | 'carbon_sequestration' | 'growth_rate' | 'satellite_imagery'
  value: number
  unit: string
  measurement_date: string
  verified: boolean
  hedera_transaction_id?: string
  created_at: string
}

export interface GuardianCredit {
  id: string
  project_id: string
  amount: number
  price_per_ton: number
  status: 'pending' | 'verified' | 'sold' | 'retired'
  token_id?: string
  hedera_transaction_id?: string
  created_at: string
}

export class GuardianRealService {
  private guardianApiUrl: string
  private apiKey: string

  constructor() {
    this.guardianApiUrl = process.env.GUARDIAN_API_URL || 'https://guardian-api.hedera.com'
    this.apiKey = process.env.GUARDIAN_API_KEY || ''
    
    if (!this.apiKey) {
      console.warn('GUARDIAN_API_KEY not configured. Guardian API calls will fail.')
    }
  }

  /**
   * Submit project to Guardian for verification
   */
  async submitProject(project: Omit<GuardianProject, 'id' | 'created_at' | 'updated_at'>): Promise<GuardianProject> {
    try {
      // In a real implementation, this would call the Guardian API
      const response = await fetch(`${this.guardianApiUrl}/api/v1/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(project)
      })

      if (!response.ok) {
        throw new Error(`Guardian API error: ${response.statusText}`)
      }

      const guardianProject = await response.json()
      
      // Store project hash on Hedera for immutability
      const transactionId = await this.storeProjectHash(guardianProject)
      
      return {
        ...guardianProject,
        hedera_transaction_id: transactionId
      }
    } catch (error) {
      console.error('Error submitting project to Guardian:', error)
      throw error
    }
  }

  /**
   * Submit measurement data to Guardian
   */
  async submitMeasurement(measurement: Omit<GuardianMeasurement, 'id' | 'created_at'>): Promise<GuardianMeasurement> {
    try {
      const response = await fetch(`${this.guardianApiUrl}/api/v1/measurements`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(measurement)
      })

      if (!response.ok) {
        throw new Error(`Guardian API error: ${response.statusText}`)
      }

      const guardianMeasurement = await response.json()
      
      // Store measurement hash on Hedera
      const transactionId = await this.storeMeasurementHash(guardianMeasurement)
      
      return {
        ...guardianMeasurement,
        hedera_transaction_id: transactionId
      }
    } catch (error) {
      console.error('Error submitting measurement to Guardian:', error)
      throw error
    }
  }

  /**
   * Create carbon credit token through Guardian
   */
  async createCarbonCredit(credit: Omit<GuardianCredit, 'id' | 'created_at'>): Promise<GuardianCredit> {
    try {
      // Submit to Guardian for verification
      const response = await fetch(`${this.guardianApiUrl}/api/v1/credits`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(credit)
      })

      if (!response.ok) {
        throw new Error(`Guardian API error: ${response.statusText}`)
      }

      const guardianCredit = await response.json()
      
      // Create HTS token if verified
      if (guardianCredit.status === 'verified') {
        const tokenId = await hederaService.createCarbonCreditToken(
          `Carbon Credit ${guardianCredit.id}`,
          'CC',
          guardianCredit.project_id,
          Math.floor(guardianCredit.amount * 100) // Convert to token units
        )
        
        guardianCredit.token_id = tokenId
      }
      
      return guardianCredit
    } catch (error) {
      console.error('Error creating carbon credit:', error)
      throw error
    }
  }

  /**
   * Get Guardian Indexer data for visualization
   */
  async getIndexerData(): Promise<Record<string, unknown>> {
    try {
      const response = await fetch(`${this.guardianApiUrl}/api/v1/indexer/data`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      })

      if (!response.ok) {
        throw new Error(`Guardian Indexer API error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching Guardian Indexer data:', error)
      throw error
    }
  }

  /**
   * Store project hash on Hedera for immutability
   */
  private async storeProjectHash(project: Record<string, unknown>): Promise<string> {
    try {
      const projectHash = this.generateHash(project)
      
      // Store hash as a memo in a Hedera transaction
      const transactionId = await hederaService.storeDataHash(projectHash, 'project_verification')
      
      return transactionId
    } catch (error) {
      console.error('Error storing project hash on Hedera:', error)
      throw error
    }
  }

  /**
   * Store measurement hash on Hedera for immutability
   */
  private async storeMeasurementHash(measurement: Record<string, unknown>): Promise<string> {
    try {
      const measurementHash = this.generateHash(measurement)
      
      // Store hash as a memo in a Hedera transaction
      const transactionId = await hederaService.storeDataHash(measurementHash, 'measurement_verification')
      
      return transactionId
    } catch (error) {
      console.error('Error storing measurement hash on Hedera:', error)
      throw error
    }
  }

  /**
   * Generate hash for data integrity
   */
  private generateHash(data: Record<string, unknown>): string {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const crypto = require('crypto')
    const dataString = JSON.stringify(data)
    return crypto.createHash('sha256').update(dataString).digest('hex')
  }
}

export const guardianRealService = new GuardianRealService()
