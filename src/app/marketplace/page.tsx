'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import { TreePine, MapPin, Calendar, Shield, TrendingUp, Users, ShoppingCart, LogIn } from 'lucide-react'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { useRouter } from 'next/navigation'

// Mock data for carbon credits marketplace
const mockCarbonCredits = [
  {
    id: 'credit_1',
    project_id: 'proj_1',
    project_name: 'Lamu Mangrove Restoration',
    project_type: 'mangrove_restoration',
    amount: 45.2,
    price_per_ton: 25.00,
    total_value: 1130.00,
    status: 'verified',
    verification_date: '2024-01-15',
    location: 'Lamu, Kenya',
    community_leader: 'Ahmed Hassan',
    token_id: '0.0.1234567',
    hedera_transaction_id: '0.0.9876543@1642234567.000000000'
  },
  {
    id: 'credit_2',
    project_id: 'proj_2',
    project_name: 'Nairobi Urban Forest',
    project_type: 'tree_planting',
    amount: 28.5,
    price_per_ton: 30.00,
    total_value: 855.00,
    status: 'verified',
    verification_date: '2024-02-01',
    location: 'Nairobi, Kenya',
    community_leader: 'Grace Wanjiku',
    token_id: '0.0.1234568',
    hedera_transaction_id: '0.0.9876544@1642234568.000000000'
  },
  {
    id: 'credit_3',
    project_id: 'proj_3',
    project_name: 'Mombasa Coastal Restoration',
    project_type: 'mangrove_restoration',
    amount: 120.8,
    price_per_ton: 35.00,
    total_value: 4228.00,
    status: 'sold',
    verification_date: '2023-12-01',
    location: 'Mombasa, Kenya',
    community_leader: 'Fatuma Ali',
    token_id: '0.0.1234569',
    hedera_transaction_id: '0.0.9876545@1642234569.000000000'
  },
  {
    id: 'credit_4',
    project_id: 'proj_4',
    project_name: 'Kakamega Forest Expansion',
    project_type: 'tree_planting',
    amount: 15.3,
    price_per_ton: 28.00,
    total_value: 428.40,
    status: 'pending',
    verification_date: null,
    location: 'Kakamega, Kenya',
    community_leader: 'Peter Mwangi',
    token_id: null,
    hedera_transaction_id: null
  }
]

export default function MarketplacePage() {
  const router = useRouter()

  const handleBuyCredits = (creditId: string) => {
    // Check if user is logged in (in a real app, this would check auth state)
    const isLoggedIn = false // This should come from your auth context
    
    if (!isLoggedIn) {
      // Redirect to login page
      router.push('/auth/login?redirect=/marketplace')
      return
    }
    
    // If logged in, proceed with purchase
    console.log('Purchasing credit:', creditId)
    // In a real app, this would trigger the purchase flow
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800'
      case 'sold':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getProjectIcon = (type: string) => {
    return type === 'mangrove_restoration' ? '🌊' : '🌳'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userRole="corporate" />
      <div className="container mx-auto px-4 py-8 lg:ml-64">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Carbon Credit Marketplace
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Buy verified carbon credits from African tree planting and mangrove restoration projects. 
            All credits are tokenized on Hedera and verified through our dMRV system.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {mockCarbonCredits.length}
                  </div>
                  <div className="text-sm text-gray-600">Available Credits</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {mockCarbonCredits.filter(c => c.status === 'verified').length}
                  </div>
                  <div className="text-sm text-gray-600">Verified Credits</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {formatNumber(mockCarbonCredits.reduce((sum, c) => sum + c.amount, 0))}
                  </div>
                  <div className="text-sm text-gray-600">Tonnes CO₂ Available</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-carbon-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-carbon-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {formatCurrency(mockCarbonCredits.reduce((sum, c) => sum + c.total_value, 0))}
                  </div>
                  <div className="text-sm text-gray-600">Total Value</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Filter by:</span>
                  <Button variant="outline" size="sm">All Projects</Button>
                  <Button variant="outline" size="sm">Tree Planting</Button>
                  <Button variant="outline" size="sm">Mangrove Restoration</Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Status:</span>
                  <Button variant="outline" size="sm">Verified</Button>
                  <Button variant="outline" size="sm">Pending</Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Price Range:</span>
                  <Button variant="outline" size="sm">$20-30</Button>
                  <Button variant="outline" size="sm">$30-40</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Carbon Credits List */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Available Carbon Credits
          </h2>
          
          {mockCarbonCredits.map((credit) => (
            <Card key={credit.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-2xl">
                        {getProjectIcon(credit.project_type)}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {credit.project_name}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{credit.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600">Carbon Amount</div>
                        <div className="text-lg font-semibold text-carbon-600">
                          {credit.amount.toFixed(1)} tonnes CO₂
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600">Price per Tonne</div>
                        <div className="text-lg font-semibold">
                          {formatCurrency(credit.price_per_ton)}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600">Total Value</div>
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(credit.total_value)}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600">Status</div>
                        <Badge className={getStatusColor(credit.status)}>
                          {credit.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>Led by {credit.community_leader}</span>
                      </div>
                      {credit.verification_date && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Verified {new Date(credit.verification_date).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    {/* Blockchain Information */}
                    {credit.token_id && (
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="w-4 h-4 text-blue-600" />
                          <span className="font-medium text-sm">Blockchain Verification</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-2 text-xs text-gray-600">
                          <div>
                            <span className="font-medium">Token ID:</span> {credit.token_id}
                          </div>
                          <div>
                            <span className="font-medium">Transaction:</span> {credit.hedera_transaction_id}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 ml-4">
                    {credit.status === 'verified' && (
                      <Button 
                        className="carbon-gradient text-white flex items-center gap-2"
                        onClick={() => handleBuyCredits(credit.id)}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Buy Credits
                      </Button>
                    )}
                    {credit.status === 'sold' && (
                      <Button variant="outline" disabled>
                        Sold
                      </Button>
                    )}
                    {credit.status === 'pending' && (
                      <Button variant="outline" disabled>
                        Pending Verification
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      View Project
                    </Button>
                    <Button variant="outline" size="sm">
                      View Certificate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Login Prompt */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-carbon-600 to-mangrove-600 text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Offset Your Carbon Footprint?
              </h2>
              <p className="text-xl text-carbon-100 mb-6 max-w-2xl mx-auto">
                Support African communities while achieving your sustainability goals. 
                All credits are verified, tokenized, and traceable on the blockchain.
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="secondary"
                  onClick={() => router.push('/auth/login?redirect=/marketplace')}
                  className="flex items-center gap-2"
                >
                  <LogIn className="w-5 h-5" />
                  Login to Purchase Credits
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-white border-white hover:bg-white hover:text-carbon-600"
                  onClick={() => router.push('/auth/register')}
                >
                  Create Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
