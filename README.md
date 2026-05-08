# AgroStella 🌾

### Agricultural Supply Chain Finance on Stellar

AgroStella is an open-source, decentralized platform designed to bridge the liquidity gap for African farmers[cite: 1]. By leveraging **Stellar's Soroban smart contracts**, the platform enables farmers to tokenize their future harvests as Real World Assets (RWA), allowing them to access immediate micro-financing from global buyers and investors using USDC[cite: 1].

---

## 🚀 The Vision & Quick Start

### 1. Clone & Setup
```bash
git clone https://github.com/agrostella/agrostella.git
cd agrostella

# Install all dependencies
npm install --workspaces
```

### 2. Build Smart Contracts
```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
```

### 3. Run Backend
```bash
cd backend
make run
# Server runs on http://localhost:8080
```

### 4. Run Frontend
```bash
cd frontend
npm run dev
# Dashboard on http://localhost:3000
```

### 5. Run Mobile App (Optional)
```bash
cd mobile
npm run dev
```

For detailed setup instructions, see [INSTALLATION.md](./docs/INSTALLATION.md)

## 📚 Documentation

- **[Getting Started](./docs/GETTING_STARTED.md)** - Setup & configuration
- **[Installation Guide](./docs/INSTALLATION.md)** - Step-by-step installation
- **[API Documentation](./docs/api/ENDPOINTS.md)** - REST API reference
- **[System Design](./docs/architecture/SYSTEM_DESIGN.md)** - Architecture overview
- **[Contributing Guide](./CONTRIBUTING.md)** - How to contribute

## ✨ Key Features

- **Invoice Tokenization**: Transform harvest contracts into on-chain digital assets (RWA)
- **USDC Liquidity**: Connect directly to global investors, bypassing traditional banking
- **Auto-Settlement**: Soroban smart contracts ensure payments upon verified delivery
- **Trustless Escrow**: Funds held securely, distributed automatically
- **Local On/Off Ramps**: Seamless integration with Stellar Anchors for local currency conversion

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Blockchain** | Stellar Network (Soroban) |
| **Smart Contracts** | Rust |
| **Backend API** | Go |
| **Frontend Dashboard** | Next.js 14, TypeScript, Tailwind CSS |
| **Mobile App** | Expo, React Native |
| **Database** | PostgreSQL |

## 📦 Project Structure

```
├── contracts/               # Soroban Rust smart contracts
│   ├── src/
│   │   ├── invoice.rs      # Invoice tokenization contract
│   │   └── escrow.rs       # Escrow management contract
│   └── Cargo.toml
├── backend/                # Go REST API & microservices
│   ├── src/
│   │   └── main.go         # API server
│   ├── go.mod
│   └── Makefile
├── frontend/               # Next.js 14 web dashboard
│   ├── src/
│   │   ├── app/            # App routes & components
│   │   └── lib/            # Utilities & stores
│   ├── package.json
│   └── tailwind.config.ts
├── mobile/                 # Expo React Native app
│   ├── src/
│   │   ├── screens/        # Mobile screens
│   │   └── lib/            # Utilities
│   ├── package.json
│   └── app.json
├── docs/                   # Technical documentation
│   ├── api/               # API specifications
│   ├── architecture/      # System design & diagrams
│   └── GETTING_STARTED.md # Quick start guide
├── docker-compose.yml     # Docker orchestration
├── Dockerfile             # Backend container
├── .env.example          # Environment variables
└── README.md             # This file
```

## � How It Works

### For Farmers
1. Create a harvest invoice on mobile app
2. Invoice is tokenized as an RWA on Stellar
3. Global investors view and fund the invoice
4. Scan QR code to verify delivery
5. Funds are automatically released to farmer's wallet

### For Investors/Buyers
1. Browse available harvest invoices
2. Review farmer credentials & history
3. Lock funds in smart contract escrow
4. Receive notification when delivery verified
5. Funds automatically released upon settlement

## �💰 Why Stellar?

AgroStella leverages Stellar for:
- **Low transaction costs** - Minimal fees for global payments
- **High speed** - Transactions settle in 3-5 seconds
- **Real World Asset support** - Stellar's 2025-2026 RWA roadmap alignment
- **Regulated anchors** - Strong presence of regulated anchors in Africa
- **SEP standards** - Standardized protocols (SEP-12, SEP-24) for KYC/AML

## 🧪 Testing

```bash
# Smart Contracts
cd contracts && cargo test

# Backend
cd backend && go test ./...

# Frontend
cd frontend && npm run test
```

## 🐳 Docker

Run entire stack with Docker Compose:

```bash
docker-compose up

# Services:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:8080
# - PostgreSQL: localhost:5432
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Ways to contribute:
- 🐛 Report bugs
- 💡 Suggest features
- 📝 Improve documentation
- 🔧 Submit code improvements
- 🌐 Translate documentation

## 📝 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

## 🌐 Community

- **GitHub Issues** - Report bugs & request features
- **GitHub Discussions** - Ask questions & share ideas
- **Twitter** - [@AgroStella](https://twitter.com/agrostella)

## 🎯 Roadmap

- [ ] Phase 1: Core invoice tokenization
- [ ] Phase 2: Escrow & auto-settlement
- [ ] Phase 3: Mobile app launch
- [ ] Phase 4: Multi-currency support
- [ ] Phase 5: DeFi integrations
- [ ] Phase 6: Mainnet deployment

## ⚠️ Security

**Smart contracts are currently in TESTNET. Do not use with real funds.**

Security considerations:
- All contracts undergo thorough testing
- Gradual rollout from testnet → mainnet
- Regular security audits planned
- Bug bounty program coming soon

## 📧 Contact

- **Email**: hello@agrostella.io
- **GitHub**: [@agrostella](https://github.com/agrostella)
- **Issues**: [GitHub Issues](https://github.com/agrostella/agrostella/issues)

---

**Built with ❤️ to solve African agricultural challenges with global technology.**

*"Brick by brick, we're transforming a farmer's hard work into liquid, tradable assets."*