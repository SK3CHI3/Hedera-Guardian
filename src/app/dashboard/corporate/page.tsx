'use client'

import { useState, useEffect } from 'react'
import { DatabaseService, CarbonCredit, Transaction } from '@/lib/database'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import ProfileDropdown from '@/components/ProfileDropdown'
import { 
  ShoppingCart, 
  TrendingUp, 
  DollarSign, 
  Package,
  Eye,
  Download,
  Filter,
  Search,
  Leaf,
  MapPin,
  Calendar,
  CheckCircle,
  Clock
} from 'lucide-react'

interface DashboardStats {
  totalCredits: number
  totalTons: number
  totalValue: number
  totalTransactions: number
}

export default function CorporateDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCredits: 0,
    totalTons: 0,
    totalValue: 0,
    totalTransactions: 0
  })
  const [availableCredits, setAvailableCredits] = useState<CarbonCredit[]>([])
  const [myCredits, setMyCredits] = useState<CarbonCredit[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'marketplace' | 'portfolio'>('marketplace')

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [statsData, availableData, myCreditsData, transactionsData] = await Promise.all([
        DatabaseService.getDashboardStats('d55e7eeb-6440-4ce8-a6fd-506293031914', 'corporate'),
        DatabaseService.getAvailableCredits(),
        DatabaseService.getCreditsByBuyer('d55e7eeb-6440-4ce8-a6fd-506293031914'),
        DatabaseService.getTransactions('d55e7eeb-6440-4ce8-a6fd-506293031914')
      ])

      setStats(statsData as unknown as DashboardStats)
      setAvailableCredits(availableData)
      setMyCredits(myCreditsData)
      setTransactions(transactionsData)
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
      console.error('Dashboard error:', err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800 border-green-200'
      case 'sold': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'retired': return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getProjectTypeIcon = (type: string) => {
    switch (type) {
      case 'tree_planting': return <Leaf className="w-5 h-5" />
      case 'mangrove_restoration': return <Leaf className="w-5 h-5" />
      default: return <Leaf className="w-5 h-5" />
    }
  }

  const handlePurchaseCredit = async (creditId: string) => {
    // In a real app, this would trigger a blockchain transaction
    console.log('Purchasing credit:', creditId)
    // For now, just reload data
    loadDashboardData()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userRole="corporate" />
      {/* Header */}
      <div className="bg-white border-b border-gray-200 lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Corporate Dashboard</h1>
              <p className="text-gray-600">Purchase and manage your carbon credit portfolio</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex items-center gap-2" onClick={() => window.location.href = '/dashboard/corporate/reports'}>
                <Download className="w-4 h-4" />
                Export Report
              </Button>
              <Button className="flex items-center gap-2" onClick={() => setActiveTab('marketplace')}>
                <ShoppingCart className="w-4 h-4" />
                Buy Credits
              </Button>
              <ProfileDropdown 
                userRole="corporate"
                userName="Corporate Buyer"
                userEmail="corporate@example.com"
                userOrganization="Green Corp Ltd"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:ml-64">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Credits</CardTitle>
              <Package className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalCredits}</div>
              <p className="text-xs text-gray-500">
                In your portfolio
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Tons</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalTons.toFixed(1)}</div>
              <p className="text-xs text-gray-500">
                CO₂ equivalent
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Portfolio Value</CardTitle>
              <DollarSign className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">${stats.totalValue.toLocaleString()}</div>
              <p className="text-xs text-gray-500">
                Total investment
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Transactions</CardTitle>
              <ShoppingCart className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalTransactions}</div>
              <p className="text-xs text-gray-500">
                Completed purchases
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('marketplace')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'marketplace'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Marketplace
              </button>
              <button
                onClick={() => setActiveTab('portfolio')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'portfolio'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Portfolio
              </button>
            </nav>
          </div>
        </div>

        {/* Marketplace Tab */}
        {activeTab === 'marketplace' && (
          <div className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search projects..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Available Credits */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {availableCredits.map((credit) => (
                <Card key={credit.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getProjectTypeIcon(credit.project?.project_type || 'tree_planting')}
                        <CardTitle className="text-lg">{credit.project?.name}</CardTitle>
                      </div>
                      <Badge className={getStatusColor(credit.status)}>
                        {credit.status}
                      </Badge>
                    </div>
                    <CardDescription>
                      {credit.project?.project_type.replace('_', ' ').toUpperCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Amount</span>
                        <span className="font-semibold">{credit.amount} tons</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Price per ton</span>
                        <span className="font-semibold">${credit.price_per_ton}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Value</span>
                        <span className="font-semibold text-lg">${(credit.amount * credit.price_per_ton).toLocaleString()}</span>
                      </div>
                      
                      {credit.project?.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <MapPin className="w-4 h-4" />
                          {credit.project.location.name}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        Verified {credit.verification_date ? new Date(credit.verification_date).toLocaleDateString() : 'Recently'}
                      </div>

                      <Button 
                        className="w-full" 
                        onClick={() => handlePurchaseCredit(credit.id)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Purchase Credits
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {availableCredits.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No credits available</h3>
                  <p className="text-gray-500">Check back later for new carbon credit offerings</p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Portfolio Tab */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            {/* My Credits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  My Carbon Credits
                </CardTitle>
                <CardDescription>
                  Your purchased carbon credit portfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                {myCredits.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No credits purchased</h3>
                    <p className="text-gray-500 mb-4">Start building your carbon credit portfolio</p>
                    <Button onClick={() => setActiveTab('marketplace')}>
                      Browse Marketplace
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myCredits.map((credit) => (
                      <div key={credit.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            {getProjectTypeIcon(credit.project?.project_type || 'tree_planting')}
                            <div>
                              <h3 className="font-semibold text-gray-900">{credit.project?.name}</h3>
                              <p className="text-sm text-gray-500">{credit.project?.project_type.replace('_', ' ').toUpperCase()}</p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(credit.status)}>
                            {credit.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <div className="text-gray-500">Amount</div>
                            <div className="font-semibold">{credit.amount} tons</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Price per ton</div>
                            <div className="font-semibold">${credit.price_per_ton}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Total Value</div>
                            <div className="font-semibold">${(credit.amount * credit.price_per_ton).toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Purchase Date</div>
                            <div className="font-semibold">
                              {credit.purchase_date ? new Date(credit.purchase_date).toLocaleDateString() : 'N/A'}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm" className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            View Details
                          </Button>
                          {credit.status === 'sold' && (
                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                              <CheckCircle className="w-4 h-4" />
                              Retire Credits
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Transaction History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Transaction History
                </CardTitle>
                <CardDescription>
                  Your carbon credit purchase history
                </CardDescription>
              </CardHeader>
              <CardContent>
                {transactions.length === 0 ? (
                  <div className="text-center py-6">
                    <Clock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">No transactions yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {transactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-carbon-100 rounded-full flex items-center justify-center">
                            <ShoppingCart className="w-5 h-5 text-carbon-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {transaction.carbon_credit?.project?.name || 'Unknown Project'}
                            </div>
                            <div className="text-sm text-gray-500">
                              {transaction.amount} tons • ${transaction.price_per_ton}/ton
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-gray-900">
                            ${transaction.total_amount.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500">
                            {new Date(transaction.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}