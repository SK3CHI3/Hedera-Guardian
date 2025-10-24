# Wallet Integration Guide

## 🔐 Wallet Requirements by Role

### **Community Leaders** 🌱
- **Wallet Required**: ❌ No
- **Authentication**: Email/Password only
- **Capabilities**: 
  - Create and manage tree planting projects
  - Track tree growth and carbon sequestration
  - Earn from carbon credit sales
  - View project analytics

### **Corporate Buyers** 🏢
- **Wallet Required**: ✅ Yes (HashPack, Blade, or MetaMask)
- **Authentication**: Email/Password + Wallet Connection
- **Capabilities**:
  - Purchase carbon credits on blockchain
  - Retire credits for offsetting
  - Track portfolio transparency
  - Download sustainability reports
- **Why Wallet**: To purchase and retire carbon credits with blockchain transparency

### **NGO Partners** 🤝
- **Wallet Required**: ✅ Yes (HashPack, Blade, or MetaMask)
- **Authentication**: Email/Password + Wallet Connection
- **Capabilities**:
  - Verify project data
  - Approve carbon credit issuances
  - Sign verification proofs
  - Access MRV workflows
- **Why Wallet**: To verify projects and sign approval transactions on Hedera network

### **Platform Admins** ⚙️
- **Wallet Required**: ✅ Yes (HashPack, Blade, or MetaMask)
- **Authentication**: Email/Password + Wallet Connection
- **Capabilities**:
  - Approve all transactions
  - Manage platform settings
  - Verify user credentials
  - Access admin functions
- **Why Wallet**: To manage platform operations and approve blockchain transactions

## 🚀 Implementation Details

### **Registration Flow**

1. **Community Leaders**:
   ```
   Email/Password → Account Created → Dashboard
   ```

2. **Corporate/NGO/Admin**:
   ```
   Email/Password → Wallet Connection → Account Created → Dashboard
   ```

### **Wallet Connection Process**

1. **User selects role** (Corporate/NGO/Admin)
2. **System detects wallet requirement**
3. **Wallet connection modal appears**
4. **User connects wallet** (HashPack/Blade/MetaMask)
5. **Account creation continues**
6. **Redirect to role-specific dashboard**

### **Supported Wallets**

| Wallet | Type | Features |
|--------|------|----------|
| **HashPack** | Native Hedera | Best integration, native Hedera support |
| **Blade** | Multi-chain | Cross-chain compatibility |
| **MetaMask** | Ethereum | Familiar interface, wide adoption |

### **Wallet Operations**

#### **Corporate Buyers**
- Purchase carbon credits with HBAR/USDC
- Retire credits for offsetting
- Track transaction history
- View portfolio on blockchain

#### **NGO Partners**
- Sign project verification data
- Approve carbon credit issuances
- Access MRV workflow tools
- Verify community projects

#### **Platform Admins**
- Approve all platform transactions
- Manage system settings
- Verify user credentials
- Access admin functions

## 🔧 Technical Implementation

### **Wallet Service** (`src/lib/wallet.ts`)
```typescript
class WalletService {
  // Connect to different wallet types
  async connectHashPack()
  async connectBlade()
  async connectMetaMask()
  
  // Wallet operations
  async signMessage(message: string)
  async getBalance()
  async disconnect()
}
```

### **Authentication Flow** (`src/lib/auth.ts`)
```typescript
// Check if wallet is required for role
requiresWallet(role: UserRole): boolean

// Get wallet instructions for role
getWalletInstructions(role: UserRole): string
```

### **UI Components**
- `WalletConnect.tsx` - Wallet connection interface
- `RegisterForm.tsx` - Updated with wallet requirements
- Role-specific dashboards with wallet status

## 🎯 User Experience

### **For Corporate Buyers**
1. **Registration**: Email → Wallet → Account
2. **Dashboard**: Shows wallet status, balance, recent purchases
3. **Marketplace**: Purchase credits with wallet transactions
4. **Portfolio**: Track all blockchain transactions

### **For NGO Partners**
1. **Registration**: Email → Wallet → Account
2. **Dashboard**: Shows verification queue, wallet status
3. **Projects**: Verify and approve with wallet signatures
4. **Analytics**: Track verification impact

### **For Platform Admins**
1. **Registration**: Email → Wallet → Account
2. **Dashboard**: Shows all platform metrics, wallet status
3. **Management**: Approve transactions with wallet
4. **System**: Access admin functions

## 🔒 Security Features

### **Wallet Security**
- All transactions signed with user's private key
- No private keys stored on platform
- Wallet connection required for sensitive operations
- Transaction verification on Hedera network

### **Role-Based Access**
- Wallet requirements enforced at registration
- Dashboard access based on wallet connection
- Transaction permissions tied to wallet status
- Admin functions require wallet verification

## 📱 Mobile Support

### **Wallet Compatibility**
- HashPack: Mobile app available
- Blade: Mobile wallet support
- MetaMask: Mobile app available
- Responsive design for mobile wallet connections

### **Mobile UX**
- Touch-friendly wallet connection
- Mobile-optimized transaction flows
- Responsive dashboard layouts
- Mobile wallet integration

## 🚀 Getting Started

### **For Developers**
1. Install dependencies: `npm install`
2. Configure environment variables
3. Set up Supabase project
4. Test wallet connections
5. Deploy to production

### **For Users**
1. Visit registration page
2. Select appropriate role
3. Connect wallet (if required)
4. Complete registration
5. Access role-specific dashboard

## 🔄 Future Enhancements

### **Planned Features**
- Multi-signature wallet support
- Hardware wallet integration
- Advanced transaction batching
- Cross-chain compatibility
- Mobile wallet deep linking

### **Integration Opportunities**
- DeFi protocol integration
- NFT marketplace features
- Advanced portfolio analytics
- Automated trading features

---

**Ready to connect your wallet and start making a difference?** 🌱✨
