'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { walletService, type WalletUser } from '@/lib/wallet'
import { Wallet, Shield, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react'

interface WalletConnectProps {
  role: 'corporate' | 'ngo' | 'admin'
  onWalletConnected: (user: WalletUser) => void
  onSkip?: () => void
}

export default function WalletConnect({ role, onWalletConnected, onSkip }: WalletConnectProps) {
  const [connecting, setConnecting] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [connectedWallet, setConnectedWallet] = useState<WalletUser | null>(null)

  const handleWalletConnect = async (walletType: 'hashpack' | 'blade' | 'metamask') => {
    setConnecting(walletType)
    setError(null)

    try {
      let result
      switch (walletType) {
        case 'hashpack':
          result = await walletService.connectHashPack()
          break
        case 'blade':
          result = await walletService.connectBlade()
          break
        case 'metamask':
          result = await walletService.connectMetaMask()
          break
      }

      if (result.success && result.user) {
        setConnectedWallet(result.user)
        onWalletConnected(result.user)
      } else {
        setError(result.error || 'Failed to connect wallet')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setConnecting(null)
    }
  }

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'corporate':
        return 'Purchase and retire carbon credits with blockchain transparency'
      case 'ngo':
        return 'Verify projects and approve carbon credit issuances'
      case 'admin':
        return 'Manage platform operations and approve transactions'
      default:
        return ''
    }
  }

  const getRequiredFeatures = (role: string) => {
    switch (role) {
      case 'corporate':
        return [
          'Purchase carbon credits',
          'Retire credits for offsetting',
          'Track portfolio on blockchain',
          'Transparent transaction history'
        ]
      case 'ngo':
        return [
          'Verify project data',
          'Approve credit issuances',
          'Sign verification proofs',
          'Access MRV workflows'
        ]
      case 'admin':
        return [
          'Approve all transactions',
          'Manage platform settings',
          'Verify user credentials',
          'Access admin functions'
        ]
      default:
        return []
    }
  }

  if (connectedWallet) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Wallet Connected!</h2>
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="text-sm text-gray-600 mb-2">Connected Account</div>
            <div className="font-mono text-sm break-all">{connectedWallet.accountId}</div>
            <Badge className="mt-2 capitalize">{connectedWallet.walletType}</Badge>
          </div>
          <p className="text-gray-600">
            Your wallet is now connected and ready for {role} operations.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
          <Shield className="w-6 h-6" />
          Wallet Required
        </CardTitle>
        <CardDescription>
          {getRoleDescription(role)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 mb-4">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <div className="space-y-4 mb-6">
          <h3 className="font-semibold text-gray-900">Required Features:</h3>
          <ul className="space-y-2">
            {getRequiredFeatures(role).map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-600" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Connect Your Wallet:</h3>
          
          <Button
            onClick={() => handleWalletConnect('hashpack')}
            disabled={connecting === 'hashpack'}
            className="w-full justify-start"
            variant="outline"
          >
            <Wallet className="w-4 h-4 mr-3" />
            {connecting === 'hashpack' ? 'Connecting...' : 'HashPack Wallet'}
            <ExternalLink className="w-4 h-4 ml-auto" />
          </Button>

          <Button
            onClick={() => handleWalletConnect('blade')}
            disabled={connecting === 'blade'}
            className="w-full justify-start"
            variant="outline"
          >
            <Wallet className="w-4 h-4 mr-3" />
            {connecting === 'blade' ? 'Connecting...' : 'Blade Wallet'}
            <ExternalLink className="w-4 h-4 ml-auto" />
          </Button>

          <Button
            onClick={() => handleWalletConnect('metamask')}
            disabled={connecting === 'metamask'}
            className="w-full justify-start"
            variant="outline"
          >
            <Wallet className="w-4 h-4 mr-3" />
            {connecting === 'metamask' ? 'Connecting...' : 'MetaMask Wallet'}
            <ExternalLink className="w-4 h-4 ml-auto" />
          </Button>
        </div>

        {onSkip && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-2">
              You can connect your wallet later when making transactions
            </p>
            <Button variant="outline" onClick={onSkip}>
              Skip for Now
            </Button>
          </div>
        )}

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Why is a wallet required?</h4>
          <p className="text-sm text-blue-800">
            {role === 'corporate' && 'To purchase and retire carbon credits on the blockchain, ensuring transparency and immutability.'}
            {role === 'ngo' && 'To verify projects and sign approval transactions on the Hedera network.'}
            {role === 'admin' && 'To manage platform operations and approve all blockchain transactions.'}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}







