'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Shield, 
  Hash, 
  ExternalLink, 
  CheckCircle,
  Clock,
  AlertCircle,
  Globe,
  Calendar,
  TrendingUp,
  Eye
} from 'lucide-react'
import { guardianIndexerService, type TransactionIndexData, type CarbonCreditIndexData } from '@/lib/guardian-indexer'
import { formatDate, formatCurrency } from '@/lib/utils'

export default function TransparencyView() {
  const [transactions, setTransactions] = useState<TransactionIndexData[]>([])
  const [credits, setCredits] = useState<CarbonCreditIndexData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadTransparencyData()
  }, [])

  const loadTransparencyData = async () => {
    try {
      setLoading(true)
      const indexerData = await guardianIndexerService.getIndexerData()
      setTransactions(indexerData.transactions)
      setCredits(indexerData.carbonCredits)
    } catch (err) {
      setError('Failed to load transparency data')
      console.error('Error loading transparency data:', err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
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

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">{error}</p>
        <Button onClick={loadTransparencyData}>Retry</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Blockchain Transparency</h2>
        <p className="text-gray-600">Complete transparency and verification data from Hedera Guardian</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{transactions.length}</div>
                <div className="text-sm text-gray-600">Total Transactions</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {transactions.filter(t => t.status === 'completed').length}
                </div>
                <div className="text-sm text-gray-600">Verified Transactions</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Hash className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{credits.length}</div>
                <div className="text-sm text-gray-600">Carbon Credits</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {formatCurrency(transactions.reduce((sum, t) => sum + t.total_amount, 0))}
                </div>
                <div className="text-sm text-gray-600">Total Value</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="w-5 h-5" />
            Recent Blockchain Transactions
          </CardTitle>
          <CardDescription>
            All transactions are verified and stored on the Hedera network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No transactions found
              </div>
            ) : (
              transactions.slice(0, 10).map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    {getStatusIcon(transaction.status)}
                    <div>
                      <div className="font-medium">Transaction {transaction.id}</div>
                      <div className="text-sm text-gray-600">
                        {formatDate(transaction.timestamp)} • {transaction.amount} credits
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge className={getStatusColor(transaction.status)}>
                      {transaction.status}
                    </Badge>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(transaction.total_amount)}</div>
                      <div className="text-sm text-gray-600">Total Value</div>
                    </div>
                    {transaction.hedera_transaction_id && (
                      <a
                        href={`https://hashscan.io/testnet/transaction/${transaction.hedera_transaction_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-carbon-600 hover:text-carbon-700"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Carbon Credits Verification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Carbon Credits Verification
          </CardTitle>
          <CardDescription>
            All carbon credits are verified through Guardian and stored on Hedera
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {credits.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No carbon credits found
              </div>
            ) : (
              credits.slice(0, 10).map((credit) => (
                <div key={credit.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <div className="font-medium">{credit.project_name}</div>
                      <div className="text-sm text-gray-600">
                        {credit.amount} credits • {formatCurrency(credit.price_per_ton)}/ton
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge className={getStatusColor(credit.status)}>
                      {credit.status}
                    </Badge>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(credit.total_value)}</div>
                      <div className="text-sm text-gray-600">Total Value</div>
                    </div>
                    {credit.hedera_transaction_id && (
                      <a
                        href={`https://hashscan.io/testnet/transaction/${credit.hedera_transaction_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-carbon-600 hover:text-carbon-700"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Verification Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Verification Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {Math.round((transactions.filter(t => t.status === 'completed').length / Math.max(transactions.length, 1)) * 100)}%
              </div>
              <div className="text-sm text-green-600">Transaction Success Rate</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {credits.filter(c => c.status === 'verified').length}
              </div>
              <div className="text-sm text-blue-600">Verified Credits</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {new Set(transactions.map(t => t.hedera_transaction_id).filter(Boolean)).size}
              </div>
              <div className="text-sm text-purple-600">Blockchain Records</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

