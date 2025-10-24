'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { walletService, WalletUser } from '@/lib/wallet'
import { 
  User,
  Settings,
  LogOut,
  ChevronDown,
  Building2,
  Shield,
  Wallet,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

interface ProfileDropdownProps {
  userRole: 'community' | 'corporate' | 'ngo' | 'admin'
  userName: string
  userEmail: string
  userOrganization: string
}

export default function ProfileDropdown({ userRole, userName, userEmail, userOrganization }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [walletUser, setWalletUser] = useState<WalletUser | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    // Check if wallet is already connected
    const currentUser = walletService.getCurrentUser()
    setWalletUser(currentUser)
    
    // Check for available wallets
    const availableWallets = walletService.detectWallets()
    console.log('Available wallets:', availableWallets)
  }, [])

  const handleSignOut = () => {
    router.push('/auth/login')
  }

  const handleProfile = () => {
    router.push(`/dashboard/${userRole}/profile`)
    setIsOpen(false)
  }

  const handleSettings = () => {
    router.push(`/dashboard/${userRole}/settings`)
    setIsOpen(false)
  }

  const handleWalletConnect = () => {
    setShowWalletModal(true)
    setIsOpen(false)
  }

  const handleWalletDisconnect = async () => {
    const result = await walletService.disconnect()
    if (result.success) {
      setWalletUser(null)
    }
  }

  const connectWallet = async (walletType: 'hashpack' | 'blade' | 'metamask') => {
    setIsConnecting(true)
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
        default:
          return
      }

      if (result.success && result.user) {
        setWalletUser(result.user)
        setShowWalletModal(false)
      } else {
        alert(result.error || 'Failed to connect wallet')
      }
    } catch (error) {
      alert('Failed to connect wallet')
    } finally {
      setIsConnecting(false)
    }
  }

  const getRoleIcon = () => {
    switch (userRole) {
      case 'community': return <User className="w-4 h-4" />
      case 'corporate': return <Building2 className="w-4 h-4" />
      case 'ngo': return <Shield className="w-4 h-4" />
      case 'admin': return <Settings className="w-4 h-4" />
      default: return <User className="w-4 h-4" />
    }
  }

  const getRoleColor = () => {
    switch (userRole) {
      case 'community': return 'bg-green-500'
      case 'corporate': return 'bg-blue-500'
      case 'ngo': return 'bg-purple-500'
      case 'admin': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="ghost"
        className="flex items-center gap-3 p-2 hover:bg-gray-100"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={`w-8 h-8 rounded-full ${getRoleColor()} flex items-center justify-center text-white`}>
          {getRoleIcon()}
        </div>
        <div className="hidden md:block text-left">
          <div className="text-sm font-medium text-gray-900">{userName}</div>
          <div className="text-xs text-gray-500">{userOrganization}</div>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${getRoleColor()} flex items-center justify-center text-white`}>
                {getRoleIcon()}
              </div>
              <div>
                <div className="font-medium text-gray-900">{userName}</div>
                <div className="text-sm text-gray-500">{userEmail}</div>
                <div className="text-xs text-gray-400 capitalize">{userRole} Account</div>
              </div>
            </div>
          </div>

          <div className="py-2">
            <button
              onClick={handleProfile}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3"
            >
              <User className="w-4 h-4" />
              View Profile
            </button>
            <button
              onClick={handleSettings}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
            
            {/* Wallet Connection Section */}
            <div className="border-t border-gray-100 pt-2 mt-2">
              {walletUser ? (
                <div className="px-4 py-2">
                  <div className="flex items-center gap-2 text-sm text-green-600 mb-2">
                    <CheckCircle className="w-4 h-4" />
                    Wallet Connected
                  </div>
                  <div className="text-xs text-gray-500 mb-2">
                    {walletUser.walletType} • {walletUser.accountId.slice(0, 8)}...
                  </div>
                  <button
                    onClick={handleWalletDisconnect}
                    className="w-full px-3 py-1 text-xs text-red-600 hover:bg-red-50 rounded flex items-center gap-2"
                  >
                    <Wallet className="w-3 h-3" />
                    Disconnect Wallet
                  </button>
                </div>
              ) : (
                <div className="px-4 py-2">
                  <div className="flex items-center gap-2 text-sm text-orange-600 mb-2">
                    <AlertCircle className="w-4 h-4" />
                    Wallet Not Connected
                  </div>
                  <button
                    onClick={handleWalletConnect}
                    className="w-full px-3 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded flex items-center gap-2"
                  >
                    <Wallet className="w-3 h-3" />
                    Connect Wallet
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-gray-100 py-2">
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Wallet Connection Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Connect Wallet</h3>
              <button
                onClick={() => setShowWalletModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              {walletService.getWalletInstructions(userRole)}
            </p>

            <div className="space-y-3">
              {(() => {
                const availableWallets = walletService.detectWallets()
                
                return (
                  <>
                    <button
                      onClick={() => connectWallet('hashpack')}
                      disabled={isConnecting || !availableWallets.hashpack}
                      className={`w-full p-3 border rounded-lg flex items-center gap-3 disabled:opacity-50 ${
                        availableWallets.hashpack 
                          ? 'border-gray-300 hover:bg-gray-50' 
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Wallet className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">HashPack</div>
                        <div className="text-xs text-gray-500">
                          {availableWallets.hashpack ? 'Native Hedera wallet' : 'Not installed'}
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => connectWallet('blade')}
                      disabled={isConnecting || !availableWallets.blade}
                      className={`w-full p-3 border rounded-lg flex items-center gap-3 disabled:opacity-50 ${
                        availableWallets.blade 
                          ? 'border-gray-300 hover:bg-gray-50' 
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Wallet className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">Blade Wallet</div>
                        <div className="text-xs text-gray-500">
                          {availableWallets.blade ? 'Multi-chain support' : 'Not installed'}
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => connectWallet('metamask')}
                      disabled={isConnecting || !availableWallets.metamask}
                      className={`w-full p-3 border rounded-lg flex items-center gap-3 disabled:opacity-50 ${
                        availableWallets.metamask 
                          ? 'border-gray-300 hover:bg-gray-50' 
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <Wallet className="w-4 h-4 text-orange-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">MetaMask</div>
                        <div className="text-xs text-gray-500">
                          {availableWallets.metamask ? 'Ethereum-compatible' : 'Not installed'}
                        </div>
                      </div>
                    </button>
                  </>
                )
              })()}
            </div>

            {isConnecting && (
              <div className="mt-4 text-center text-sm text-gray-500">
                Connecting to wallet...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
