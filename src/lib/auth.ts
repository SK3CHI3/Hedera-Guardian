import { supabase } from './supabase'
import { User, UserRole, LoginCredentials, RegisterData } from '@/types/auth'

export class AuthService {
  /**
   * Sign up a new user
   */
  async signUp(data: RegisterData): Promise<{ user: User | null; error: string | null }> {
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.full_name,
            role: data.role,
            organization: data.organization,
            country: data.country
          }
        }
      })

      if (authError) {
        return { user: null, error: authError.message }
      }

      if (authData.user) {
        // Create user profile
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            email: data.email,
            full_name: data.full_name,
            role: data.role,
            organization: data.organization,
            country: data.country
          })

        if (profileError) {
          return { user: null, error: profileError.message }
        }

        return { user: this.mapUser(authData.user as unknown as Record<string, unknown>, data as unknown as Record<string, unknown>), error: null }
      }

      return { user: null, error: 'Failed to create user' }
    } catch (error) {
      return { user: null, error: 'An unexpected error occurred' }
    }
  }

  /**
   * Sign in an existing user
   */
  async signIn(credentials: LoginCredentials): Promise<{ user: User | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password
      })

      if (error) {
        return { user: null, error: error.message }
      }

      if (data.user) {
        // Fetch user profile
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single()

        if (profileError) {
          return { user: null, error: 'Failed to fetch user profile' }
        }

        return { user: profile, error: null }
      }

      return { user: null, error: 'Failed to sign in' }
    } catch (error) {
      return { user: null, error: 'An unexpected error occurred' }
    }
  }

  /**
   * Sign out the current user
   */
  async signOut(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut()
      return { error: error?.message || null }
    } catch (error) {
      return { error: 'An unexpected error occurred' }
    }
  }

  /**
   * Get the current user
   */
  async getCurrentUser(): Promise<{ user: User | null; error: string | null }> {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser()

      if (!authUser) {
        return { user: null, error: null }
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single()

      if (profileError) {
        return { user: null, error: 'Failed to fetch user profile' }
      }

      return { user: profile, error: null }
    } catch (error) {
      return { user: null, error: 'An unexpected error occurred' }
    }
  }

  /**
   * Get user dashboard route based on role
   */
  getDashboardRoute(role: UserRole): string {
    switch (role) {
      case 'community':
        return '/dashboard/community'
      case 'corporate':
        return '/dashboard/corporate'
      case 'ngo':
        return '/dashboard/ngo'
      case 'admin':
        return '/dashboard/admin'
      default:
        return '/dashboard'
    }
  }

  /**
   * Get user permissions based on role
   */
  getUserPermissions(role: UserRole) {
    const permissions = {
      community: {
        canCreateProjects: true,
        canManageProjects: true,
        canViewCredits: true,
        canSellCredits: true,
        canBuyCredits: false,
        canViewAnalytics: true,
        canManageUsers: false,
        canVerifyCredits: false,
        canAccessAdmin: false,
        requiresWallet: false
      },
      corporate: {
        canCreateProjects: false,
        canManageProjects: false,
        canViewCredits: true,
        canSellCredits: false,
        canBuyCredits: true,
        canViewAnalytics: true,
        canManageUsers: false,
        canVerifyCredits: false,
        canAccessAdmin: false,
        requiresWallet: true
      },
      ngo: {
        canCreateProjects: true,
        canManageProjects: true,
        canViewCredits: true,
        canSellCredits: true,
        canBuyCredits: true,
        canViewAnalytics: true,
        canManageUsers: false,
        canVerifyCredits: true,
        canAccessAdmin: false,
        requiresWallet: true
      },
      admin: {
        canCreateProjects: true,
        canManageProjects: true,
        canViewCredits: true,
        canSellCredits: true,
        canBuyCredits: true,
        canViewAnalytics: true,
        canManageUsers: true,
        canVerifyCredits: true,
        canAccessAdmin: true,
        requiresWallet: true
      }
    }

    return permissions[role]
  }

  /**
   * Check if role requires wallet connection
   */
  requiresWallet(role: UserRole): boolean {
    return ['corporate', 'ngo', 'admin'].includes(role)
  }

  /**
   * Get wallet connection instructions for role
   */
  getWalletInstructions(role: UserRole): string {
    switch (role) {
      case 'corporate':
        return 'Connect your wallet to purchase and retire carbon credits on the blockchain'
      case 'ngo':
        return 'Connect your wallet to verify projects and approve carbon credit issuances'
      case 'admin':
        return 'Connect your wallet to manage platform operations and approve transactions'
      default:
        return 'Wallet connection not required for this role'
    }
  }

  /**
   * Map Supabase user to our User type
   */
  private mapUser(authUser: Record<string, unknown>, additionalData: Record<string, unknown>): User {
    return {
      id: authUser.id as string,
      email: authUser.email as string,
      full_name: additionalData.full_name as string,
      avatar_url: (authUser.user_metadata as Record<string, unknown>)?.avatar_url as string | undefined,
      role: additionalData.role as UserRole,
      organization: additionalData.organization as string | undefined,
      country: additionalData.country as string | undefined,
      created_at: authUser.created_at as string,
      updated_at: authUser.updated_at as string
    }
  }
}

export const authService = new AuthService()
