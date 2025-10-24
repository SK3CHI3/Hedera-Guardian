export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'community' | 'corporate' | 'ngo' | 'admin'
          organization: string | null
          country: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role: 'community' | 'corporate' | 'ngo' | 'admin'
          organization?: string | null
          country?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'community' | 'corporate' | 'ngo' | 'admin'
          organization?: string | null
          country?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          name: string
          description: string | null
          project_type: 'tree_planting' | 'mangrove_restoration'
          location: {
            lat: number
            lng: number
            address: string
            country: string
            region: string
          }
          status: 'planning' | 'active' | 'completed' | 'paused'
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
        Insert: {
          id?: string
          name: string
          description?: string | null
          project_type: 'tree_planting' | 'mangrove_restoration'
          location: {
            lat: number
            lng: number
            address: string
            country: string
            region: string
          }
          status?: 'planning' | 'active' | 'completed' | 'paused'
          start_date: string
          end_date?: string | null
          target_trees: number
          planted_trees?: number
          estimated_carbon_sequestration: number
          verified_carbon_sequestration?: number
          community_leader_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          project_type?: 'tree_planting' | 'mangrove_restoration'
          location?: {
            lat: number
            lng: number
            address: string
            country: string
            region: string
          }
          status?: 'planning' | 'active' | 'completed' | 'paused'
          start_date?: string
          end_date?: string | null
          target_trees?: number
          planted_trees?: number
          estimated_carbon_sequestration?: number
          verified_carbon_sequestration?: number
          community_leader_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      tree_measurements: {
        Row: {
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
          }
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          tree_id?: string | null
          measurement_date: string
          height?: number | null
          diameter?: number | null
          canopy_cover?: number | null
          health_status: 'excellent' | 'good' | 'fair' | 'poor'
          carbon_sequestered: number
          measured_by: string
          coordinates: {
            lat: number
            lng: number
          }
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          tree_id?: string | null
          measurement_date?: string
          height?: number | null
          diameter?: number | null
          canopy_cover?: number | null
          health_status?: 'excellent' | 'good' | 'fair' | 'poor'
          carbon_sequestered?: number
          measured_by?: string
          coordinates?: {
            lat: number
            lng: number
          }
          notes?: string | null
          created_at?: string
        }
      }
      carbon_credits: {
        Row: {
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
        }
        Insert: {
          id?: string
          project_id: string
          token_id?: string | null
          amount: number
          price_per_ton: number
          status?: 'pending' | 'verified' | 'sold' | 'retired'
          verification_date?: string | null
          buyer_id?: string | null
          purchase_date?: string | null
          retirement_date?: string | null
          hedera_transaction_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          token_id?: string | null
          amount?: number
          price_per_ton?: number
          status?: 'pending' | 'verified' | 'sold' | 'retired'
          verification_date?: string | null
          buyer_id?: string | null
          purchase_date?: string | null
          retirement_date?: string | null
          hedera_transaction_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          credit_id: string
          buyer_id: string
          amount: number
          price_per_ton: number
          total_amount: number
          hedera_transaction_id: string
          status: 'pending' | 'completed' | 'failed'
          created_at: string
        }
        Insert: {
          id?: string
          credit_id: string
          buyer_id: string
          amount: number
          price_per_ton: number
          total_amount: number
          hedera_transaction_id: string
          status?: 'pending' | 'completed' | 'failed'
          created_at?: string
        }
        Update: {
          id?: string
          credit_id?: string
          buyer_id?: string
          amount?: number
          price_per_ton?: number
          total_amount?: number
          hedera_transaction_id?: string
          status?: 'pending' | 'completed' | 'failed'
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}







