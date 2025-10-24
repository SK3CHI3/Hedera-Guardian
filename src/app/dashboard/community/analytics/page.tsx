'use client'

import { useState, useEffect } from 'react'
// import { DatabaseService } from '@/lib/database'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Navigation from '@/components/Navigation'
import ProfileDropdown from '@/components/ProfileDropdown'
import { 
  BarChart3,
  TrendingUp,
  TreePine,
  Leaf,
  Activity,
  Calendar,
  Download,
  // Filter,
  RefreshCw
} from 'lucide-react'

interface AnalyticsData {
  totalProjects: number
  activeProjects: number
  totalTrees: number
  totalCarbon: number
  monthlyGrowth: number
  projectProgress: Array<{
    name: string
    progress: number
    trees: number
    carbon: number
  }>
  monthlyData: Array<{
    month: string
    trees: number
    carbon: number
  }>
}

export default function CommunityAnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalProjects: 0,
    activeProjects: 0,
    totalTrees: 0,
    totalCarbon: 0,
    monthlyGrowth: 0,
    projectProgress: [],
    monthlyData: []
  })
  const [loading, setLoading] = useState(true)
  // const [error, setError] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d')

  useEffect(() => {
    loadAnalytics()
  }, [timeRange])

  const loadAnalytics = async () => {
    try {
      setLoading(true)
      // Mock analytics data - in a real app, this would come from your analytics service
      const mockData: AnalyticsData = {
        totalProjects: 4,
        activeProjects: 3,
        totalTrees: 1250,
        totalCarbon: 45.2,
        monthlyGrowth: 12.5,
        projectProgress: [
          { name: 'Lamu Mangrove Restoration', progress: 75, trees: 1500, carbon: 35.2 },
          { name: 'Nairobi Urban Forest', progress: 60, trees: 900, carbon: 18.5 },
          { name: 'Mombasa Coastal Restoration', progress: 100, trees: 2000, carbon: 45.8 },
          { name: 'Kakamega Forest Expansion', progress: 25, trees: 500, carbon: 8.2 }
        ],
        monthlyData: [
          { month: 'Jan', trees: 150, carbon: 3.2 },
          { month: 'Feb', trees: 200, carbon: 4.1 },
          { month: 'Mar', trees: 300, carbon: 6.8 },
          { month: 'Apr', trees: 250, carbon: 5.5 },
          { month: 'May', trees: 350, carbon: 7.9 },
          { month: 'Jun', trees: 400, carbon: 9.2 }
        ]
      }
      setAnalytics(mockData)
    } catch (err) {
      // setError('Failed to load analytics data')
      console.error('Analytics error:', err)
    } finally {
      setLoading(false)
    }
  }

  // const getTimeRangeLabel = (range: string) => {
  //   switch (range) {
  //     case '7d': return 'Last 7 days'
  //     case '30d': return 'Last 30 days'
  //     case '90d': return 'Last 90 days'
  //     case '1y': return 'Last year'
  //     default: return 'Last 30 days'
  //   }
  // }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation userRole="community" />
        <div className="max-w-7xl mx-auto p-6 lg:ml-64">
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
      <Navigation userRole="community" />
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-gray-600">Track your environmental impact and project performance</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as '7d' | '30d' | '90d' | '1y')}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-carbon-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Data
              </Button>
              <Button variant="outline" className="flex items-center gap-2" onClick={loadAnalytics}>
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <ProfileDropdown 
                userRole="community"
                userName="Test User"
                userEmail="test@example.com"
                userOrganization="Test Organization"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:ml-64">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Projects</CardTitle>
              <TreePine className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{analytics.totalProjects}</div>
              <p className="text-xs text-gray-500">
                {analytics.activeProjects} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Trees Planted</CardTitle>
              <Leaf className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{analytics.totalTrees.toLocaleString()}</div>
              <p className="text-xs text-gray-500">
                Across all projects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Carbon Sequestered</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{analytics.totalCarbon.toFixed(1)}</div>
              <p className="text-xs text-gray-500">
                Tons of CO₂
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Monthly Growth</CardTitle>
              <Activity className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">+{analytics.monthlyGrowth}%</div>
              <p className="text-xs text-gray-500">
                vs last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Project Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Project Progress
              </CardTitle>
              <CardDescription>
                Current status of your environmental projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics.projectProgress.map((project, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">{project.name}</span>
                      <span className="text-sm text-gray-500">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-carbon-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{project.trees.toLocaleString()} trees</span>
                      <span>{project.carbon.toFixed(1)} tons CO₂</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Monthly Trends
              </CardTitle>
              <CardDescription>
                Tree planting and carbon sequestration over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics.monthlyData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{data.month}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center">
                        <div className="font-semibold text-green-600">{data.trees}</div>
                        <div className="text-xs text-gray-500">trees</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-blue-600">{data.carbon.toFixed(1)}</div>
                        <div className="text-xs text-gray-500">tons</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Impact Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Environmental Impact Summary
            </CardTitle>
            <CardDescription>
              Your contribution to climate action and community development
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <TreePine className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-600">{analytics.totalTrees.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Trees Planted</div>
                <div className="text-xs text-gray-500 mt-1">Equivalent to {Math.round(analytics.totalTrees * 0.5)} acres of forest</div>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-600">{analytics.totalCarbon.toFixed(1)}</div>
                <div className="text-sm text-gray-600">Tons CO₂ Sequestered</div>
                <div className="text-xs text-gray-500 mt-1">Equivalent to {Math.round(analytics.totalCarbon * 2.2)} car emissions offset</div>
              </div>
              
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-600">{analytics.totalProjects}</div>
                <div className="text-sm text-gray-600">Active Projects</div>
                <div className="text-xs text-gray-500 mt-1">Supporting local communities</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
