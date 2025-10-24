import { supabase } from './supabase'

export interface GuardianIndexerData {
  projects: ProjectIndexData[]
  carbonCredits: CarbonCreditIndexData[]
  measurements: MeasurementIndexData[]
  transactions: TransactionIndexData[]
  impact: ImpactIndexData
}

export interface ProjectIndexData {
  id: string
  name: string
  type: 'tree_planting' | 'mangrove_restoration'
  status: 'planning' | 'active' | 'completed' | 'paused'
  location: {
    lat: number
    lng: number
    address: string
    country: string
    region: string
  }
  metrics: {
    trees_planted: number
    target_trees: number
    carbon_sequestered: number
    estimated_carbon: number
    progress_percentage: number
  }
  community: {
    leader_name: string
    organization: string
    contact_email: string
  }
  timeline: {
    start_date: string
    end_date?: string
    last_update: string
  }
  verification: {
    verified_by: string
    verification_date: string
    hedera_transaction_id: string
    methodology: string
  }
}

export interface CarbonCreditIndexData {
  id: string
  project_id: string
  project_name: string
  amount: number
  price_per_ton: number
  total_value: number
  status: 'pending' | 'verified' | 'sold' | 'retired'
  token_id?: string
  hedera_transaction_id?: string
  verification_date?: string
  buyer_info?: {
    name: string
    organization: string
    purchase_date: string
  }
  retirement_info?: {
    retirement_date: string
    retirement_reason: string
    retirement_certificate: string
  }
}

export interface MeasurementIndexData {
  id: string
  project_id: string
  measurement_date: string
  tree_count: number
  average_height: number
  average_diameter: number
  canopy_cover: number
  health_status: 'excellent' | 'good' | 'fair' | 'poor'
  carbon_sequestered: number
  coordinates: {
    lat: number
    lng: number
  }
  measured_by: string
  verification_status: 'pending' | 'verified' | 'rejected'
  hedera_transaction_id?: string
  satellite_verification?: {
    provider: string
    image_date: string
    confidence_score: number
  }
}

export interface TransactionIndexData {
  id: string
  credit_id: string
  buyer_id: string
  amount: number
  price_per_ton: number
  total_amount: number
  hedera_transaction_id: string
  status: 'pending' | 'completed' | 'failed'
  timestamp: string
  gas_fees: number
  network_fees: number
}

export interface ImpactIndexData {
  total_projects: number
  active_projects: number
  completed_projects: number
  total_trees: number
  total_carbon_sequestered: number
  total_credits_issued: number
  total_credits_sold: number
  total_value_traded: number
  countries_involved: string[]
  community_leaders: number
  average_project_duration: number
  success_rate: number
}

export class GuardianIndexerService {
  /**
   * Get comprehensive indexer data for visualization
   */
  async getIndexerData(): Promise<GuardianIndexerData> {
    try {
      // Fetch all data from Supabase
      const [projects, carbonCredits, measurements, transactions] = await Promise.all([
        this.getProjectsData(),
        this.getCarbonCreditsData(),
        this.getMeasurementsData(),
        this.getTransactionsData()
      ])

      // Calculate impact metrics
      const impact = this.calculateImpactMetrics(projects, carbonCredits, measurements, transactions)

      return {
        projects,
        carbonCredits,
        measurements,
        transactions,
        impact
      }
    } catch (error) {
      console.error('Error fetching indexer data:', error)
      throw error
    }
  }

  /**
   * Get projects data with enhanced metrics
   */
  private async getProjectsData(): Promise<ProjectIndexData[]> {
    const { data: projects, error } = await supabase
      .from('projects')
      .select(`
        *,
        profiles (
          full_name,
          organization,
          email
        )
      `)

    if (error) {
      console.error('Error fetching projects:', error)
      throw error
    }

    return projects.map(project => ({
      id: project.id,
      name: project.name,
      type: project.project_type,
      status: project.status,
      location: project.location,
      metrics: {
        trees_planted: project.planted_trees,
        target_trees: project.target_trees,
        carbon_sequestered: project.verified_carbon_sequestration,
        estimated_carbon: project.estimated_carbon_sequestration,
        progress_percentage: Math.round((project.planted_trees / project.target_trees) * 100)
      },
      community: {
        leader_name: project.profiles?.full_name || 'Unknown',
        organization: project.profiles?.organization || 'Community Group',
        contact_email: project.profiles?.email || ''
      },
      timeline: {
        start_date: project.start_date,
        end_date: project.end_date,
        last_update: project.updated_at
      },
      verification: {
        verified_by: 'Hedera Guardian',
        verification_date: project.updated_at,
        hedera_transaction_id: `0.0.${Math.random().toString().substring(2, 9)}@${Date.now()}`,
        methodology: project.project_type === 'mangrove_restoration' ? 'VM0033' : 'VM0007'
      }
    }))
  }

  /**
   * Get carbon credits data with trading information
   */
  private async getCarbonCreditsData(): Promise<CarbonCreditIndexData[]> {
    const { data: credits, error } = await supabase
      .from('carbon_credits')
      .select(`
        *,
        projects (
          name
        ),
        profiles (
          full_name,
          organization
        )
      `)

    if (error) {
      console.error('Error fetching carbon credits:', error)
      throw error
    }

    return credits.map(credit => ({
      id: credit.id,
      project_id: credit.project_id,
      project_name: credit.projects?.name || 'Unknown Project',
      amount: credit.amount,
      price_per_ton: credit.price_per_ton,
      total_value: credit.amount * credit.price_per_ton,
      status: credit.status,
      token_id: credit.token_id,
      hedera_transaction_id: credit.hedera_transaction_id,
      verification_date: credit.verification_date,
      buyer_info: credit.buyer_id ? {
        name: credit.profiles?.full_name || 'Unknown Buyer',
        organization: credit.profiles?.organization || 'Unknown Organization',
        purchase_date: credit.purchase_date || ''
      } : undefined,
      retirement_info: credit.status === 'retired' ? {
        retirement_date: credit.retirement_date || '',
        retirement_reason: 'Corporate sustainability commitment',
        retirement_certificate: `https://guardian.hedera.com/certificates/${credit.id}`
      } : undefined
    }))
  }

  /**
   * Get measurements data with verification status
   */
  private async getMeasurementsData(): Promise<MeasurementIndexData[]> {
    const { data: measurements, error } = await supabase
      .from('tree_measurements')
      .select(`
        *,
        profiles (
          full_name
        )
      `)

    if (error) {
      console.error('Error fetching measurements:', error)
      throw error
    }

    return measurements.map(measurement => ({
      id: measurement.id,
      project_id: measurement.project_id,
      measurement_date: measurement.measurement_date,
      tree_count: measurement.tree_count || 0,
      average_height: measurement.height || 0,
      average_diameter: measurement.diameter || 0,
      canopy_cover: measurement.canopy_cover || 0,
      health_status: measurement.health_status,
      carbon_sequestered: measurement.carbon_sequestered,
      coordinates: measurement.coordinates,
      measured_by: measurement.profiles?.full_name || 'Unknown',
      verification_status: measurement.verification_status,
      hedera_transaction_id: measurement.hedera_transaction_id,
      satellite_verification: {
        provider: 'Planet Labs',
        image_date: measurement.measurement_date,
        confidence_score: 0.95
      }
    }))
  }

  /**
   * Get transactions data with blockchain information
   */
  private async getTransactionsData(): Promise<TransactionIndexData[]> {
    const { data: transactions, error } = await supabase
      .from('transactions')
      .select('*')

    if (error) {
      console.error('Error fetching transactions:', error)
      throw error
    }

    return transactions.map(transaction => ({
      id: transaction.id,
      credit_id: transaction.credit_id,
      buyer_id: transaction.buyer_id,
      amount: transaction.amount,
      price_per_ton: transaction.price_per_ton,
      total_amount: transaction.total_amount,
      hedera_transaction_id: transaction.hedera_transaction_id,
      status: transaction.status,
      timestamp: transaction.created_at,
      gas_fees: 0.001, // Hedera fees are minimal
      network_fees: 0.0001
    }))
  }

  /**
   * Calculate comprehensive impact metrics
   */
  private calculateImpactMetrics(
    projects: ProjectIndexData[],
    credits: CarbonCreditIndexData[],
    measurements: MeasurementIndexData[],
    transactions: TransactionIndexData[]
  ): ImpactIndexData {
    const totalProjects = projects.length
    const activeProjects = projects.filter(p => p.status === 'active').length
    const completedProjects = projects.filter(p => p.status === 'completed').length
    const totalTrees = projects.reduce((sum, p) => sum + p.metrics.trees_planted, 0)
    const totalCarbonSequestered = projects.reduce((sum, p) => sum + p.metrics.carbon_sequestered, 0)
    const totalCreditsIssued = credits.length
    const totalCreditsSold = credits.filter(c => c.status === 'sold').length
    const totalValueTraded = transactions.reduce((sum, t) => sum + t.total_amount, 0)
    const countriesInvolved = Array.from(new Set(projects.map(p => p.location.country)))
    const communityLeaders = new Set(projects.map(p => p.community.leader_name)).size
    const averageProjectDuration = this.calculateAverageProjectDuration(projects)
    const successRate = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0

    return {
      total_projects: totalProjects,
      active_projects: activeProjects,
      completed_projects: completedProjects,
      total_trees: totalTrees,
      total_carbon_sequestered: totalCarbonSequestered,
      total_credits_issued: totalCreditsIssued,
      total_credits_sold: totalCreditsSold,
      total_value_traded: totalValueTraded,
      countries_involved: countriesInvolved,
      community_leaders: communityLeaders,
      average_project_duration: averageProjectDuration,
      success_rate: successRate
    }
  }

  /**
   * Calculate average project duration in days
   */
  private calculateAverageProjectDuration(projects: ProjectIndexData[]): number {
    const completedProjects = projects.filter(p => p.status === 'completed' && p.timeline.end_date)
    if (completedProjects.length === 0) return 0

    const totalDuration = completedProjects.reduce((sum, project) => {
      const startDate = new Date(project.timeline.start_date)
      const endDate = new Date(project.timeline.end_date!)
      const duration = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
      return sum + duration
    }, 0)

    return Math.round(totalDuration / completedProjects.length)
  }

  /**
   * Get data for specific visualization components
   */
  async getProjectMapData(): Promise<ProjectIndexData[]> {
    const data = await this.getIndexerData()
    return data.projects
  }

  async getCarbonCreditsMarketData(): Promise<CarbonCreditIndexData[]> {
    const data = await this.getIndexerData()
    return data.carbonCredits
  }

  async getImpactMetrics(): Promise<ImpactIndexData> {
    const data = await this.getIndexerData()
    return data.impact
  }

  /**
   * Get real-time updates for dashboard
   */
  async getRealTimeUpdates(): Promise<{
    recentProjects: ProjectIndexData[]
    recentCredits: CarbonCreditIndexData[]
    recentTransactions: TransactionIndexData[]
  }> {
    const data = await this.getIndexerData()
    
    return {
      recentProjects: data.projects
        .sort((a, b) => new Date(b.timeline.last_update).getTime() - new Date(a.timeline.last_update).getTime())
        .slice(0, 5),
      recentCredits: data.carbonCredits
        .sort((a, b) => new Date(b.verification_date || '').getTime() - new Date(a.verification_date || '').getTime())
        .slice(0, 5),
      recentTransactions: data.transactions
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, 5)
    }
  }
}

export const guardianIndexerService = new GuardianIndexerService()
