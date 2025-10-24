import { supabase } from './supabase'

export interface Project {
  id: string
  name: string
  description: string | null
  project_type: 'tree_planting' | 'mangrove_restoration'
  location: {
    lat: number
    lng: number
    name: string
    country: string
    region: string
  }
  status: 'planning' | 'active' | 'completed' | 'paused'
  verification_status: 'pending' | 'verified' | 'rejected'
  start_date: string
  end_date: string | null
  target_trees: number
  planted_trees: number
  estimated_carbon_sequestration: number
  verified_carbon_sequestration: number
  community_leader_id: string
  created_at: string
  updated_at: string
}

export interface CarbonCredit {
  id: string
  project_id: string
  token_id: string | null
  amount: number
  price_per_ton: number
  status: 'pending' | 'verified' | 'sold' | 'retired'
  verification_date: string | null
  buyer_id: string | null
  purchase_date: string | null
  retirement_date: string | null
  hedera_transaction_id: string | null
  created_at: string
  updated_at: string
  project?: Project
}

export interface TreeMeasurement {
  id: string
  project_id: string
  tree_id: string | null
  measurement_date: string
  height: number | null
  diameter: number | null
  canopy_cover: number | null
  health_status: 'excellent' | 'good' | 'fair' | 'poor'
  carbon_sequestered: number
  measured_by: string
  coordinates: {
    lat: number
    lng: number
  } | null
  notes: string | null
  verification_status: 'pending' | 'verified' | 'rejected'
  hedera_transaction_id: string | null
  created_at: string
}

export interface Transaction {
  id: string
  credit_id: string
  buyer_id: string
  amount: number
  price_per_ton: number
  total_amount: number
  hedera_transaction_id: string
  status: 'pending' | 'completed' | 'failed'
  created_at: string
  carbon_credit?: CarbonCredit
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  is_read: boolean
  action_url: string | null
  created_at: string
}

export class DatabaseService {
  // Projects
  static async getProjects(userId?: string) {
    let query = supabase
      .from('projects')
      .select(`
        *,
        profiles!projects_community_leader_id_fkey(full_name, organization)
      `)
      .order('created_at', { ascending: false })

    if (userId) {
      query = query.eq('community_leader_id', userId)
    }

    const { data, error } = await query
    if (error) throw error
    return data as (Project & { profiles: { full_name: string; organization: string } })[]
  }

  static async getProjectById(id: string) {
    const { data, error } = await supabase
      .from('projects')
      .select(`
        *,
        profiles!projects_community_leader_id_fkey(full_name, organization)
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data as Project & { profiles: { full_name: string; organization: string } }
  }

  static async createProject(project: Partial<Project>) {
    const { data, error } = await supabase
      .from('projects')
      .insert([project])
      .select()
      .single()

    if (error) throw error
    return data as Project
  }

  static async updateProject(id: string, updates: Partial<Project>) {
    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as Project
  }

  // Carbon Credits
  static async getCarbonCredits(status?: string) {
    let query = supabase
      .from('carbon_credits')
      .select(`
        *,
        projects!carbon_credits_project_id_fkey(name, project_type, location),
        profiles!carbon_credits_buyer_id_fkey(full_name, organization)
      `)
      .order('created_at', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query
    if (error) throw error
    return data as (CarbonCredit & { 
      projects: { name: string; project_type: string; location: Record<string, unknown> }
      profiles?: { full_name: string; organization: string }
    })[]
  }

  static async getAvailableCredits() {
    return this.getCarbonCredits('verified')
  }

  static async getCreditsByBuyer(buyerId: string) {
    const { data, error } = await supabase
      .from('carbon_credits')
      .select(`
        *,
        projects!carbon_credits_project_id_fkey(name, project_type, location)
      `)
      .eq('buyer_id', buyerId)
      .order('purchase_date', { ascending: false })

    if (error) throw error
    return data as (CarbonCredit & { 
      projects: { name: string; project_type: string; location: Record<string, unknown> }
    })[]
  }

  // Tree Measurements
  static async getMeasurements(projectId?: string) {
    let query = supabase
      .from('tree_measurements')
      .select(`
        *,
        projects!tree_measurements_project_id_fkey(name, project_type),
        profiles!tree_measurements_measured_by_fkey(full_name)
      `)
      .order('measurement_date', { ascending: false })

    if (projectId) {
      query = query.eq('project_id', projectId)
    }

    const { data, error } = await query
    if (error) throw error
    return data as (TreeMeasurement & { 
      projects: { name: string; project_type: string }
      profiles: { full_name: string }
    })[]
  }

  static async createMeasurement(measurement: Partial<TreeMeasurement>) {
    const { data, error } = await supabase
      .from('tree_measurements')
      .insert([measurement])
      .select()
      .single()

    if (error) throw error
    return data as TreeMeasurement
  }

  // Transactions
  static async getTransactions(buyerId?: string) {
    let query = supabase
      .from('transactions')
      .select(`
        *,
        carbon_credits!transactions_credit_id_fkey(
          token_id,
          amount,
          price_per_ton,
          projects!carbon_credits_project_id_fkey(name, project_type)
        )
      `)
      .order('created_at', { ascending: false })

    if (buyerId) {
      query = query.eq('buyer_id', buyerId)
    }

    const { data, error } = await query
    if (error) throw error
    return data as (Transaction & { 
      carbon_credits: {
        token_id: string
        amount: number
        price_per_ton: number
        projects: { name: string; project_type: string }
      }
    })[]
  }

  // Notifications
  static async getNotifications(userId: string) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as Notification[]
  }

  static async markNotificationAsRead(notificationId: string) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)

    if (error) throw error
  }

  static async getUnreadNotificationCount(userId: string) {
    const { count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_read', false)

    if (error) throw error
    return count || 0
  }

  // Dashboard Stats
  static async getDashboardStats(userId: string, role: string) {
    const stats: Record<string, unknown> = {}

    if (role === 'community') {
      // Community leader stats
      const [projects, measurements] = await Promise.all([
        this.getProjects(userId),
        this.getMeasurements()
      ])

      const userProjects = projects.filter(p => p.community_leader_id === userId)
      const userMeasurements = measurements.filter(m => 
        userProjects.some(p => p.id === m.project_id)
      )

      stats.totalProjects = userProjects.length
      stats.activeProjects = userProjects.filter(p => p.status === 'active').length
      stats.totalTrees = userProjects.reduce((sum, p) => sum + p.planted_trees, 0)
      stats.totalCarbon = userProjects.reduce((sum, p) => sum + p.verified_carbon_sequestration, 0)
      stats.pendingMeasurements = userMeasurements.filter(m => m.verification_status === 'pending').length
    } else if (role === 'corporate') {
      // Corporate buyer stats
      const [credits, transactions] = await Promise.all([
        this.getCreditsByBuyer(userId),
        this.getTransactions(userId)
      ])

      stats.totalCredits = credits.length
      stats.totalTons = credits.reduce((sum, c) => sum + c.amount, 0)
      stats.totalValue = credits.reduce((sum, c) => sum + (c.amount * c.price_per_ton), 0)
      stats.totalTransactions = transactions.length
    } else if (role === 'ngo') {
      // NGO partner stats
      const [projects, measurements, credits] = await Promise.all([
        this.getProjects(),
        this.getMeasurements(),
        this.getCarbonCredits()
      ])

      stats.pendingVerifications = projects.filter(p => p.status === 'planning').length
      stats.pendingMeasurements = measurements.filter(m => m.verification_status === 'pending').length
      stats.verifiedCredits = credits.filter(c => c.status === 'verified').length
      stats.totalProjects = projects.length
    } else if (role === 'admin') {
      // Admin stats
      const [projects, credits, transactions, users] = await Promise.all([
        this.getProjects(),
        this.getCarbonCredits(),
        this.getTransactions(),
        supabase.from('profiles').select('id')
      ])

      stats.totalProjects = projects.length
      stats.totalCredits = credits.length
      stats.totalTransactions = transactions.length
      stats.totalUsers = users.data?.length || 0
      stats.totalValue = transactions
        .filter(t => t.status === 'completed')
        .reduce((sum, t) => sum + t.total_amount, 0)
    }

    return stats
  }
}

