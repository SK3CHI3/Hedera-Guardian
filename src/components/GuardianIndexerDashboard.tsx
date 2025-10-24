'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  TreePine, 
  TrendingUp, 
  Shield, 
  DollarSign, 
  Globe,
  Activity,
  BarChart3,
  Eye,
  Download
} from 'lucide-react'
import { guardianIndexerService, type GuardianIndexerData, type ImpactIndexData } from '@/lib/guardian-indexer'
import { formatCurrency, formatNumber, formatDate } from '@/lib/utils'

export default function GuardianIndexerDashboard() {
  const [data, setData] = useState<GuardianIndexerData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadIndexerData()
  }, [])

  const loadIndexerData = async () => {
    try {
      setLoading(true)
      const indexerData = await guardianIndexerService.getIndexerData()
      setData(indexerData)
    } catch (err) {
      setError('Failed to load Guardian Indexer data')
      console.error('Error loading indexer data:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-carbon-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Guardian Indexer data...</p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">{error}</p>
        <Button onClick={loadIndexerData}>Retry</Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Guardian Indexer Dashboard
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Transparent, real-time sustainability data from Hedera Guardian. 
          Making environmental impact accessible to everyone.
        </p>
      </div>

      {/* Impact Overview */}
      <ImpactOverview impact={data.impact} />

      {/* Key Metrics Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        <MetricCard
          title="Total Projects"
          value={data.impact.total_projects}
          icon={<TreePine className="w-6 h-6" />}
          color="carbon"
          description="Active restoration projects"
        />
        <MetricCard
          title="Carbon Sequestered"
          value={`${data.impact.total_carbon_sequestered.toFixed(1)} tonnes`}
          icon={<TrendingUp className="w-6 h-6" />}
          color="green"
          description="CO₂ removed from atmosphere"
        />
        <MetricCard
          title="Credits Traded"
          value={data.impact.total_credits_sold}
          icon={<DollarSign className="w-6 h-6" />}
          color="blue"
          description="Carbon credits sold"
        />
        <MetricCard
          title="Countries"
          value={data.impact.countries_involved.length}
          icon={<Globe className="w-6 h-6" />}
          color="purple"
          description="Countries involved"
        />
      </div>

      {/* Projects Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Projects Overview
          </CardTitle>
          <CardDescription>
            Real-time project status and progress tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-4">Project Status Distribution</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Projects</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${(data.impact.active_projects / data.impact.total_projects) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{data.impact.active_projects}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Completed Projects</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{ width: `${(data.impact.completed_projects / data.impact.total_projects) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{data.impact.completed_projects}</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Success Metrics</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Success Rate</span>
                  <span className="font-semibold">{data.impact.success_rate.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Avg. Duration</span>
                  <span className="font-semibold">{data.impact.average_project_duration} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Community Leaders</span>
                  <span className="font-semibold">{data.impact.community_leaders}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Carbon Credits Market */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Carbon Credits Market
          </CardTitle>
          <CardDescription>
            Verified carbon credits available for trading
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {data.carbonCredits.length}
              </div>
              <div className="text-sm text-gray-600">Total Credits</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {data.impact.total_credits_sold}
              </div>
              <div className="text-sm text-gray-600">Credits Sold</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {formatCurrency(data.impact.total_value_traded)}
              </div>
              <div className="text-sm text-gray-600">Total Value</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Latest updates from the Guardian network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.projects.slice(0, 3).map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {project.type === 'mangrove_restoration' ? '🌊' : '🌳'}
                  </div>
                  <div>
                    <div className="font-semibold">{project.name}</div>
                    <div className="text-sm text-gray-600">
                      {project.location.address} • {project.metrics.trees_planted} trees
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={
                    project.status === 'active' ? 'bg-green-100 text-green-800' :
                    project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }>
                    {project.status}
                  </Badge>
                  <div className="text-xs text-gray-600 mt-1">
                    {formatDate(project.timeline.last_update)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Transparency */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Blockchain Transparency
          </CardTitle>
          <CardDescription>
            All data is immutably stored on Hedera network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Verification Status</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Verified Projects</span>
                  <span className="font-semibold text-green-600">
                    {data.projects.filter(p => p.verification.hedera_transaction_id).length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Tokenized Credits</span>
                  <span className="font-semibold text-blue-600">
                    {data.carbonCredits.filter(c => c.token_id).length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Blockchain Transactions</span>
                  <span className="font-semibold text-purple-600">
                    {data.transactions.length}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Data Integrity</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-sm">All measurements verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Immutable audit trails</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Transparent transactions</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export and Share */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-2">Export Data</h3>
              <p className="text-sm text-gray-600">
                Download sustainability data for external analysis
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                CSV Export
              </Button>
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                View Raw Data
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

interface MetricCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color: 'carbon' | 'green' | 'blue' | 'purple'
  description: string
}

function MetricCard({ title, value, icon, color, description }: MetricCardProps) {
  const colorClasses = {
    carbon: 'bg-carbon-100 text-carbon-600',
    green: 'bg-green-100 text-green-600',
    blue: 'bg-blue-100 text-blue-600',
    purple: 'bg-purple-100 text-purple-600'
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
            {icon}
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            <div className="text-sm text-gray-600">{title}</div>
            <div className="text-xs text-gray-500">{description}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface ImpactOverviewProps {
  impact: ImpactIndexData
}

function ImpactOverview({ impact }: ImpactOverviewProps) {
  return (
    <Card className="bg-gradient-to-r from-carbon-600 to-mangrove-600 text-white">
      <CardContent className="p-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold mb-2">Environmental Impact</h2>
          <p className="text-carbon-100">
            Transparent, verifiable, and accessible to everyone
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">{formatNumber(impact.total_trees)}</div>
            <div className="text-sm text-carbon-100">Trees Planted</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">{impact.total_carbon_sequestered.toFixed(1)}</div>
            <div className="text-sm text-carbon-100">Tonnes CO₂ Sequestered</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">{impact.countries_involved.length}</div>
            <div className="text-sm text-carbon-100">Countries</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">{impact.community_leaders}</div>
            <div className="text-sm text-carbon-100">Community Leaders</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
