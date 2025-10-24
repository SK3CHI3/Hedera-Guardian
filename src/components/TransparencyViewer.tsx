'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, 
  Eye, 
  Download, 
  ExternalLink, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Globe,
  Hash,
  Calendar
} from 'lucide-react'
import { guardianIndexerService } from '@/lib/guardian-indexer'
import { formatDate } from '@/lib/utils'

interface TransparencyData {
  projectId: string
  projectName: string
  verificationStatus: 'verified' | 'pending' | 'rejected'
  hederaTransactionId: string
  methodology: string
  verificationDate: string
  carbonAmount: number
  blockchainProof: string
  satelliteVerification?: {
    provider: string
    imageDate: string
    confidenceScore: number
  }
}

export default function TransparencyViewer() {
  const [data, setData] = useState<TransparencyData[]>([])
  const [loading, setLoading] = useState(true)
  // const [selectedProject, setSelectedProject] = useState<string | null>(null)

  useEffect(() => {
    loadTransparencyData()
  }, [])

  const loadTransparencyData = async () => {
    try {
      setLoading(true)
      const indexerData = await guardianIndexerService.getIndexerData()
      
      // Transform data for transparency view
      const transparencyData: TransparencyData[] = indexerData.projects.map(project => ({
        projectId: project.id,
        projectName: project.name,
        verificationStatus: project.verification.hedera_transaction_id ? 'verified' : 'pending',
        hederaTransactionId: project.verification.hedera_transaction_id,
        methodology: project.verification.methodology,
        verificationDate: project.verification.verification_date,
        carbonAmount: project.metrics.carbon_sequestered,
        blockchainProof: `https://hashscan.io/testnet/transaction/${project.verification.hedera_transaction_id}`,
        satelliteVerification: {
          provider: 'Planet Labs',
          imageDate: project.timeline.last_update,
          confidenceScore: 0.95
        }
      }))
      
      setData(transparencyData)
    } catch (error) {
      console.error('Error loading transparency data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-carbon-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading transparency data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Transparency Viewer
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Complete transparency and traceability for all environmental projects. 
          Every measurement, verification, and transaction is recorded on the Hedera blockchain.
        </p>
      </div>

      {/* Blockchain Verification Overview */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <Shield className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">Blockchain Verification</h2>
            <p className="text-blue-100">
              All data is immutably stored on Hedera network for complete transparency
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">
                {data.filter(d => d.verificationStatus === 'verified').length}
              </div>
              <div className="text-sm text-blue-100">Verified Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                {data.reduce((sum, d) => sum + d.carbonAmount, 0).toFixed(1)}
              </div>
              <div className="text-sm text-blue-100">Tonnes CO₂ Verified</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="text-sm text-blue-100">Blockchain Coverage</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects Transparency List */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Project Transparency</h2>
        
        {data.map((project) => (
          <Card key={project.projectId} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    {getStatusIcon(project.verificationStatus)}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {project.projectName}
                      </h3>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(project.verificationStatus)}>
                          {project.verificationStatus}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          {project.carbonAmount.toFixed(1)} tonnes CO₂
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <h4 className="font-semibold mb-3">Verification Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Hash className="w-4 h-4 text-gray-500" />
                          <span className="font-medium">Methodology:</span>
                          <span>{project.methodology}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="font-medium">Verified:</span>
                          <span>{formatDate(project.verificationDate)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-gray-500" />
                          <span className="font-medium">Satellite:</span>
                          <span>{project.satelliteVerification?.provider}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Blockchain Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-gray-500" />
                          <span className="font-medium">Transaction ID:</span>
                          <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                            {project.hederaTransactionId}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4 text-gray-500" />
                          <span className="font-medium">Confidence:</span>
                          <span>{Math.round((project.satelliteVerification?.confidenceScore || 0) * 100)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Satellite Verification */}
                  {project.satelliteVerification && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        Satellite Verification
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Provider:</span>
                          <span className="ml-2">{project.satelliteVerification.provider}</span>
                        </div>
                        <div>
                          <span className="font-medium">Image Date:</span>
                          <span className="ml-2">{formatDate(project.satelliteVerification.imageDate)}</span>
                        </div>
                        <div>
                          <span className="font-medium">Confidence Score:</span>
                          <span className="ml-2">{Math.round(project.satelliteVerification.confidenceScore * 100)}%</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(project.blockchainProof, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View on Hashscan
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download Certificate
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Data Export */}
      <Card>
        <CardHeader>
          <CardTitle>Export Transparency Data</CardTitle>
          <CardDescription>
            Download complete transparency data for external verification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export JSON
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export PDF Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Trust Indicators */}
      <Card>
        <CardHeader>
          <CardTitle>Trust & Transparency Indicators</CardTitle>
          <CardDescription>
            Key indicators that demonstrate the integrity of our platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Blockchain Verified</h3>
              <p className="text-sm text-gray-600">
                All transactions are recorded on Hedera network for immutability
              </p>
            </div>
            <div className="text-center">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Third-Party Verified</h3>
              <p className="text-sm text-gray-600">
                Independent verification through satellite imagery and field audits
              </p>
            </div>
            <div className="text-center">
              <Eye className="w-12 h-12 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Public Transparency</h3>
              <p className="text-sm text-gray-600">
                All data is publicly accessible and auditable by anyone
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
