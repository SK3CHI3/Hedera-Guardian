# Contributing to Carbon Guardian

Thank you for your interest in contributing to Carbon Guardian! This document outlines how to contribute to our platform and make a meaningful impact on climate action through transparent, blockchain-verified carbon credits.

## 🎯 Hackathon Contribution Guidelines

This project is built for the **Hedera Guardian Indexer Visualization** track, focusing on:

- **Transparent Sustainability Data**: Making environmental impact data accessible to non-experts
- **Guardian Indexer Integration**: Using Hedera Guardian for data visualization and transparency
- **Blockchain Verification**: All carbon credits are tokenized and verified on Hedera network
- **Community Impact**: Empowering African communities through carbon credit trading

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Hedera testnet account
- Git

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/your-username/carbon-guardian.git
   cd carbon-guardian
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env.local
   ```
   
   Configure your environment variables:
   ```env
   # Hedera Configuration
   HEDERA_NETWORK=testnet
   HEDERA_ACCOUNT_ID=your_hedera_account_id
   HEDERA_PRIVATE_KEY=your_hedera_private_key

   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## 🏗️ Architecture Overview

### Core Components

1. **Guardian Indexer Service** (`src/lib/guardian-indexer.ts`)
   - Fetches and processes data from Hedera Guardian
   - Provides real-time sustainability metrics
   - Enables transparent data visualization

2. **Hedera Integration** (`src/lib/hedera.ts`)
   - Carbon credit tokenization using HTS
   - Blockchain transaction management
   - Immutable record storage

3. **Transparency Components** (`src/components/`)
   - GuardianIndexerDashboard: Main visualization dashboard
   - TransparencyViewer: Blockchain verification viewer
   - MapView: Interactive project mapping

### Key Features

- **Real-time Data**: Live updates from Guardian Indexer
- **Blockchain Transparency**: All transactions on Hedera network
- **Non-expert Accessibility**: Clear, intuitive data visualization
- **Community Focus**: African tree planting and mangrove restoration

## 🎨 Design Principles

### For Non-Experts
- **Clear Visualizations**: Simple charts and graphs
- **Plain Language**: Avoid technical jargon
- **Intuitive Navigation**: Easy-to-understand interface
- **Educational Content**: Help users understand carbon credits

### Transparency Features
- **Blockchain Verification**: Every transaction is verifiable
- **Public Data**: All information is accessible
- **Audit Trails**: Complete transaction history
- **Third-party Verification**: Satellite imagery and field audits

## 🔧 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow Next.js 15 best practices
- Use Tailwind CSS for styling
- Implement responsive design
- Write clean, readable code

### Component Structure
```typescript
// Example component structure
interface ComponentProps {
  // Define clear prop types
}

export default function Component({ prop1, prop2 }: ComponentProps) {
  // Component logic
  return (
    // JSX with proper accessibility
  )
}
```

### Database Schema
- Use Supabase for data storage
- Follow RLS (Row Level Security) patterns
- Implement proper indexing
- Document all schema changes

## 📊 Guardian Indexer Integration

### Data Flow
1. **Data Collection**: Field measurements and satellite imagery
2. **Verification**: Guardian validates data against methodologies
3. **Tokenization**: Carbon credits are tokenized on Hedera
4. **Visualization**: Indexer provides real-time data for dashboards

### Key Metrics
- Tree planting progress
- Carbon sequestration amounts
- Project verification status
- Trading activity
- Community impact

## 🌍 African Context

### Localization
- Support for local languages
- Cultural considerations in UI/UX
- Mobile-first design for field use
- Offline capability for remote areas

### Community Engagement
- Local leader profiles
- Community organization support
- Training materials
- Field data collection tools

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npm run test:e2e
```

## 📝 Documentation

### Code Documentation
- Use JSDoc for functions
- Document complex algorithms
- Include usage examples
- Maintain API documentation

### User Documentation
- Clear setup instructions
- Feature explanations
- Troubleshooting guides
- Video tutorials

## 🚀 Deployment

### Environment Setup
1. Configure Supabase project
2. Set up Hedera testnet/mainnet
3. Configure environment variables
4. Deploy to Vercel/Netlify

### Production Checklist
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] RLS policies enabled
- [ ] Hedera network configured
- [ ] Monitoring set up

## 🤝 Contribution Process

### 1. Issue Creation
- Use GitHub issues for bug reports
- Use feature request template
- Provide clear description
- Include screenshots if applicable

### 2. Pull Request Process
1. Create feature branch
2. Implement changes
3. Add tests
4. Update documentation
5. Submit PR with description

### 3. Code Review
- All PRs require review
- Address feedback promptly
- Ensure tests pass
- Update documentation

## 🎯 Hackathon Goals

### Primary Objectives
- **Guardian Indexer Visualization**: Clear, accessible sustainability data
- **Transparency**: Complete blockchain verification
- **Community Impact**: Empowering African communities
- **Non-expert Accessibility**: Making data understandable

### Success Metrics
- User engagement with dashboards
- Data transparency scores
- Community adoption rates
- Carbon credit trading volume

## 📞 Support

### Getting Help
- GitHub Discussions for questions
- Discord for real-time chat
- Email for direct support
- Documentation for self-service

### Resources
- [Hedera Guardian Docs](https://docs.hedera.com/guardian)
- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Hedera Guardian** for blockchain infrastructure
- **Supabase** for backend services
- **African Communities** for environmental stewardship
- **Open Source Community** for amazing tools

---

**Ready to make a difference?** Start by forking the repository and creating your first issue or pull request. Every contribution helps build a more sustainable future! 🌱







