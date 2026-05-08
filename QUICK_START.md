# AgroStella Quick Reference

## 📁 Directory Structure
- **contracts/** - Soroban smart contracts (Rust)
- **backend/** - REST API & microservices (Go)
- **frontend/** - Web dashboard (Next.js 14, TypeScript)
- **mobile/** - Mobile app (Expo, React Native)
- **docs/** - Technical documentation

## 🚀 Quick Commands

### Install Dependencies
```bash
npm run install:all
```

### Development
```bash
# All services
npm run dev

# Individual services
cd contracts && cargo build
cd backend && make run
cd frontend && npm run dev
cd mobile && npm run dev
```

### Testing
```bash
npm run test
```

### Docker
```bash
npm run docker:build
npm run docker:up
npm run docker:down
```

## 📊 Key Files

| Component | Main File | Port |
|-----------|-----------|------|
| Backend | `backend/src/main.go` | 8080 |
| Frontend | `frontend/src/app/page.tsx` | 3000 |
| Mobile | `mobile/src/screens/HomeScreen.tsx` | 8081 |
| Smart Contracts | `contracts/src/invoice.rs`, `escrow.rs` | N/A |

## 🌐 Local URLs

- Frontend Dashboard: http://localhost:3000
- Backend API: http://localhost:8080
- PostgreSQL: localhost:5432
- Mobile Dev: http://localhost:8081

## 📚 Documentation

- [Getting Started](./docs/GETTING_STARTED.md)
- [Installation](./docs/INSTALLATION.md)
- [API Endpoints](./docs/api/ENDPOINTS.md)
- [System Design](./docs/architecture/SYSTEM_DESIGN.md)
- [Contributing](./CONTRIBUTING.md)

## 🔧 Environment Setup

1. Copy `.env.example` to `.env`
2. Update values for your environment
3. Run `npm run install:all`
4. Start services with `npm run dev`

## 📝 License

MIT License - See LICENSE file for details
