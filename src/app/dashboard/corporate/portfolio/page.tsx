'use client'

import { useState, useEffect } from 'react'
import { DatabaseService, CarbonCredit } from '@/lib/database'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import CreditModal from '@/components/modals/CreditModal'
import { 
  Package,
  Search,
  Filter,
  Leaf,
  MapPin,
  Calendar,
  DollarSign,
  Eye,
  CheckCircle,
  BarChart3,
  TrendingUp,
  Download
} from 'lucide-react'

type CreditWithProject = CarbonCredit & { 
  projects: { name: string; project_type: string; location: Record<string, unknown> }
}

export default function CorporatePortfolioPage() {
  const [credits, setCredits] = useState<CreditWithProject[]>([])
  const [selectedCredit, setSelectedCredit] = useState<CreditWithProject | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    loadCredits()
  }, [])

  const loadCredits = async () => {
    try {
      setLoading(true)
      const data = await DatabaseService.getCreditsByBuyer('d55e7eeb-6440-4ce8-a6fd-506293031914')
      setCredits(data)
    } catch (error) {
      console.error('Failed to load credits:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreditClick = (credit: CreditWithProject) => {
    setSelectedCredit(credit)
    setIsModalOpen(true)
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

  const filteredCredits = credits.filter(credit => {
    const matchesSearch = credit.project?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         credit.token_id?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || credit.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const totalValue = credits.reduce((sum, credit) => sum + (credit.amount * credit.price_per_ton), 0)
  const totalTons = credits.reduce((sum, credit) => sum + credit.amount, 0)
  const retiredCredits = credits.filter(c => c.status === 'retired').length
  const activeCredits = credits.filter(c => c.status === 'sold').length

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Portfolio</h1>
              <p className="text-gray-600">Manage your carbon credit investments</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Portfolio
              </Button>
              <Button className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Credits</CardTitle>
              <Package className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{credits.length}</div>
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
              <div className="text-2xl font-bold text-gray-900">{totalTons.toFixed(1)}</div>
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
              <div className="text-2xl font-bold text-gray-900">${totalValue.toLocaleString()}</div>
              <p className="text-xs text-gray-500">
                Total investment
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Retired Credits</CardTitle>
              <CheckCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{retiredCredits}</div>
              <p className="text-xs text-gray-500">
                Credits retired
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search credits..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-carbon-500"
                >
                  <option value="all">All Status</option>
                  <option value="sold">Active</option>
                  <option value="retired">Retired</option>
                  <option value="verified">Verified</option>
                </select>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Credits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCredits.map((credit) => (
            <Card key={credit.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleCreditClick(credit)}>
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
                  {credit.projects?.project_type.replace('_', ' ').toUpperCase()}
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
                  
                  {credit.projects?.location && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      {(credit.projects.location as { name: string }).name}
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    {credit.purchase_date ? 
                      `Purchased ${new Date(credit.purchase_date).toLocaleDateString()}` :
                      `Verified ${credit.verification_date ? new Date(credit.verification_date).toLocaleDateString() : 'Recently'}`
                    }
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    {credit.status === 'sold' && (
                      <Button size="sm" className="flex-1">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Retire
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCredits.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No credits in portfolio</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Start building your carbon credit portfolio'
                }
              </p>
              <Button>
                <Leaf className="w-4 h-4 mr-2" />
                Browse Marketplace
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Portfolio Summary */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Portfolio Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{activeCredits}</div>
                  <div className="text-sm text-gray-500">Active Credits</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{retiredCredits}</div>
                  <div className="text-sm text-gray-500">Retired Credits</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">${totalValue.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">Total Value</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Credit Modal */}
      {selectedCredit && (
        <CreditModal
          credit={selectedCredit}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onUpdate={loadCredits}
          userRole="corporate"
        />
      )}
    </div>
  )
}




