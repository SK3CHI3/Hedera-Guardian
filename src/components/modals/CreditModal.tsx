'use client'

import { useState } from 'react'
import { DatabaseService, CarbonCredit } from '@/lib/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Leaf, 
  MapPin, 
  Calendar, 
  DollarSign,
  ShoppingCart,
  CheckCircle,
  XCircle,
  BarChart3,
  Shield
} from 'lucide-react'

interface CreditModalProps {
  credit: CarbonCredit & { 
    projects: { name: string; project_type: string; location: any }
    profiles?: { full_name: string; organization: string }
  }
  isOpen: boolean
  onClose: () => void
  onUpdate: () => void
  userRole: string
}

export default function CreditModal({ credit, isOpen, onClose, onUpdate, userRole }: CreditModalProps) {
  const [loading, setLoading] = useState(false)
  const [showPurchaseForm, setShowPurchaseForm] = useState(false)

  const handlePurchase = async () => {
    try {
      setLoading(true)
      // In a real app, this would trigger a blockchain transaction
      console.log('Purchasing credit:', credit.id)
      onUpdate()
      onClose()
    } catch (error) {
      console.error('Failed to purchase credit:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRetire = async () => {
    try {
      setLoading(true)
      // In a real app, this would trigger a retirement transaction
      console.log('Retiring credit:', credit.id)
      onUpdate()
      onClose()
    } catch (error) {
      console.error('Failed to retire credit:', error)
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

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-3xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Leaf className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-semibold text-gray-900">{credit.projects.name}</h3>
              <Badge className={getStatusColor(credit.status)}>
                {credit.status}
              </Badge>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <XCircle className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="p-6 max-h-96 overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Credit Details */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Credit Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-500">Token ID</div>
                        <div className="font-mono text-sm bg-gray-100 p-2 rounded">{credit.token_id}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Amount</div>
                        <div className="font-semibold text-lg">{credit.amount} tons</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-500">Price per ton</div>
                        <div className="font-semibold">${credit.price_per_ton}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Total Value</div>
                        <div className="font-semibold text-lg">${(credit.amount * credit.price_per_ton).toLocaleString()}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-500">Status</div>
                        <Badge className={getStatusColor(credit.status)}>
                          {credit.status}
                        </Badge>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Created</div>
                        <div className="font-semibold">{new Date(credit.created_at).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Project Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Project Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-500">Project Name</div>
                      <div className="font-semibold">{credit.projects.name}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Project Type</div>
                      <div className="font-semibold capitalize">{credit.projects.project_type.replace('_', ' ')}</div>
                    </div>
                    {credit.projects.location && (
                      <div>
                        <div className="text-sm text-gray-500">Location</div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {credit.projects.location.name}
                        </div>
                      </div>
                    )}
                    {credit.verification_date && (
                      <div>
                        <div className="text-sm text-gray-500">Verified Date</div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(credit.verification_date).toLocaleDateString()}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Actions & Blockchain Info */}
              <div className="space-y-4">
                {/* Purchase Actions */}
                {userRole === 'corporate' && credit.status === 'verified' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Purchase Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        className="w-full" 
                        onClick={handlePurchase}
                        disabled={loading}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Purchase Credits
                      </Button>
                      <div className="text-xs text-gray-500 text-center">
                        This will initiate a blockchain transaction
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Portfolio Actions */}
                {userRole === 'corporate' && credit.status === 'sold' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Portfolio Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        className="w-full" 
                        onClick={handleRetire}
                        disabled={loading}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Retire Credits
                      </Button>
                      <div className="text-xs text-gray-500 text-center">
                        Retire credits to offset your carbon footprint
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Verification Actions */}
                {userRole === 'ngo' && credit.status === 'pending' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Verification Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        className="w-full" 
                        onClick={() => console.log('Verify credit:', credit.id)}
                        disabled={loading}
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Verify Credits
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => console.log('Reject credit:', credit.id)}
                        disabled={loading}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject Credits
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Blockchain Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Blockchain Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {credit.hedera_transaction_id ? (
                      <div>
                        <div className="text-sm text-gray-500">Hedera Transaction ID</div>
                        <div className="font-mono text-sm bg-gray-100 p-2 rounded break-all">
                          {credit.hedera_transaction_id}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <BarChart3 className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <div className="text-sm text-gray-500">No blockchain record yet</div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Purchase History */}
                {credit.buyer_id && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Purchase Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="text-sm text-gray-500">Buyer</div>
                        <div className="font-semibold">{credit.profiles?.full_name}</div>
                        <div className="text-sm text-gray-500">{credit.profiles?.organization}</div>
                      </div>
                      {credit.purchase_date && (
                        <div>
                          <div className="text-sm text-gray-500">Purchase Date</div>
                          <div className="font-semibold">{new Date(credit.purchase_date).toLocaleDateString()}</div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Retirement Information */}
                {credit.retirement_date && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Retirement Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <div className="text-sm text-gray-500">Retirement Date</div>
                        <div className="font-semibold">{new Date(credit.retirement_date).toLocaleDateString()}</div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

