import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function WalletConnectPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-carbon-50 to-mangrove-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/auth/login" className="inline-flex items-center gap-2 text-carbon-600 hover:text-carbon-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Connect Wallet
          </h1>
          <p className="text-gray-600">
            Connect your Hedera wallet to access blockchain features
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Wallet Connection Required
            </CardTitle>
            <CardDescription>
              To access corporate, NGO, or admin features, you need to connect a Hedera wallet
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Supported Wallets:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• HashPack - Native Hedera wallet</li>
                  <li>• Blade Wallet - Multi-chain support</li>
                  <li>• MetaMask - Ethereum-compatible</li>
                </ul>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">What you can do:</h3>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Purchase carbon credits</li>
                  <li>• Verify project data</li>
                  <li>• Sign blockchain transactions</li>
                  <li>• Access admin functions</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
