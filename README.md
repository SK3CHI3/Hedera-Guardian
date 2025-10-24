# Carbon Guardian 🌱

A comprehensive platform for African communities to monitor tree-planting and mangrove restoration projects, tokenize carbon credits, and create a transparent marketplace for environmental impact trading using Hedera Guardian.

## 🌟 Features

- **🌳 Tree Planting Monitoring**: Real-time tracking of tree growth and carbon sequestration
- **🌊 Mangrove Restoration**: Specialized tools for coastal ecosystem restoration
- **⛓️ Blockchain Verification**: Immutable records on Hedera network using Guardian
- **💱 Carbon Credit Tokenization**: Trade verified carbon offsets on Hedera Token Service
- **🗺️ Interactive Maps**: Visualize projects with Leaflet maps
- **📊 Analytics Dashboard**: Comprehensive impact measurement and reporting
- **🤝 Community Engagement**: Tools for local communities and corporate buyers

## 🏗️ Architecture

### Technology Stack
- **Frontend**: Next.js 15 with TypeScript, Tailwind CSS, Shadcn/ui
- **Backend**: Node.js with Express, TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Blockchain**: Hedera Guardian SDK, Hedera Token Service (HTS)
- **Maps**: Leaflet with React-Leaflet
- **Real-time**: WebSocket for live updates
- **Deployment**: Docker containers

### Key Components

1. **dMRV Workflow Engine** - Data collection, validation, and verification
2. **Carbon Credit Tokenization** - HTS integration for token creation
3. **Community Dashboard** - Real-time monitoring and project management
4. **Corporate Marketplace** - Trading platform for carbon offsets
5. **Mobile App** - Field data collection for communities
6. **Analytics Engine** - Carbon impact measurement and reporting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Hedera testnet account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/carbon-guardian.git
   cd carbon-guardian
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your environment variables:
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

4. **Database Setup**
   - Create a new Supabase project
   - Run the database migrations (see Database Schema section)
   - Enable Row Level Security (RLS)

5. **Start Development Server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database Schema

The platform uses Supabase with the following key tables:

- **profiles**: User profiles with roles (community, corporate, ngo, admin)
- **projects**: Tree planting and mangrove restoration projects
- **tree_measurements**: Field data collection for tree growth
- **carbon_credits**: Tokenized carbon credits with verification status
- **transactions**: Trading history and Hedera transaction records

## 🔗 Hedera Guardian Integration

### dMRV Workflows
- Collect sensor and field data about tree growth
- Validate data using Guardian's Policy Workflow Engine
- Store immutable records on Hedera network
- Generate verifiable carbon credits

### Tokenization Process
1. **Data Collection**: IoT sensors and field surveys
2. **Verification**: Guardian validates data against methodologies
3. **Token Creation**: Issue HTS tokens for verified carbon credits
4. **Trading**: Enable transparent marketplace transactions

## 🗺️ Map Integration

Using Leaflet for interactive project visualization:
- Project location markers
- Real-time status updates
- Carbon impact visualization
- Community engagement tools

## 🌍 African Context

### Localization Features
- Multi-language support for local communities
- Cultural considerations in UI/UX design
- Mobile-first approach for field data collection
- Offline capability for remote areas

### Target Regions
- **Kenya**: Nairobi, Lamu, Mombasa, Kakamega
- **East Africa**: Tanzania, Uganda, Rwanda
- **Coastal Areas**: Mangrove restoration projects
- **Urban Areas**: Urban forest initiatives

## 📊 Impact Measurement

### Carbon Sequestration Calculation
- Species-specific coefficients
- Age-based growth models
- Location-specific factors
- Verification through satellite imagery

### Key Metrics
- Trees planted and survival rates
- Carbon dioxide sequestered (tonnes)
- Project completion status
- Community engagement levels

## 🔒 Security & Compliance

- **Data Privacy**: GDPR-compliant data handling
- **Blockchain Security**: Immutable records on Hedera
- **Access Control**: Role-based permissions
- **Audit Trails**: Complete transaction history

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Hedera Guardian** for blockchain infrastructure
- **Supabase** for backend services
- **African Communities** for environmental stewardship
- **Open Source Community** for amazing tools

## 📞 Support

- **Documentation**: [docs.carbonguardian.africa](https://docs.carbonguardian.africa)
- **Community**: [Discord](https://discord.gg/carbonguardian)
- **Email**: support@carbonguardian.africa

---

Built with ❤️ for African communities and global sustainability.







