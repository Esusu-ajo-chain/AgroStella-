# Getting Started with AgroStella

## Prerequisites

- Node.js 18+ and npm/yarn
- Rust 1.70+ with soroban CLI
- Go 1.22+
- Git

## Project Setup

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/agrostella.git
cd agrostella
```

### 2. Setup Smart Contracts (Soroban)

```bash
cd contracts

# Install Rust (if not already installed)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install Soroban CLI
cargo install soroban-cli

# Build contracts
cargo build --target wasm32-unknown-unknown --release

# Test contracts
cargo test
```

### 3. Setup Backend (Go)

```bash
cd backend

# Download dependencies
go mod download

# Build backend
make build

# Run backend
make run

# Backend will be available at http://localhost:8080
```

### 4. Setup Frontend (Next.js)

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev

# Frontend will be available at http://localhost:3000
```

### 5. Setup Mobile App (Expo)

```bash
cd mobile

# Install dependencies
npm install

# Run on iOS (macOS only)
npm run ios

# Run on Android
npm run android

# Run web version
npm run web
```

## Environment Variables

### Backend (.env)
```
BACKEND_PORT=8080
STELLAR_NETWORK=testnet
STELLAR_RPC_URL=https://soroban-testnet.stellar.org
DATABASE_URL=postgres://localhost/agrostella
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_STELLAR_NETWORK=testnet
```

### Mobile (.env)
```
API_URL=http://localhost:8080/api/v1
STELLAR_NETWORK=testnet
```

## Testing

### Smart Contracts
```bash
cd contracts
cargo test
```

### Backend
```bash
cd backend
go test ./...
```

### Frontend
```bash
cd frontend
npm run test
```

## Deployment

### Smart Contracts to Testnet
```bash
cd contracts
soroban contract deploy --wasm ./target/wasm32-unknown-unknown/release/agrostella_invoice.wasm --network testnet
```

### Backend Deployment
```bash
# Using Docker
docker build -t agrostella-backend:latest .
docker run -p 8080:8080 agrostella-backend:latest

# Or deploy to cloud platform (AWS, Google Cloud, Azure)
```

### Frontend Deployment
```bash
# Using Vercel (recommended for Next.js)
npm install -g vercel
vercel

# Or build and deploy to any static host
npm run build
# Copy dist/* to your hosting provider
```

### Mobile Deployment
```bash
# iOS
npm run ios
# Then follow Xcode build steps

# Android
npm run android
# Then follow Android Studio build steps

# EAS Build (Recommended)
npm install -g eas-cli
eas build --platform all
```

## Troubleshooting

### Port 8080 already in use
```bash
# Find process using port
lsof -i :8080
# Kill process
kill -9 <PID>
```

### Stellar testnet connection issues
- Check your internet connection
- Verify STELLAR_RPC_URL is correct
- Check Stellar status page: https://stellar.expert/

### Mobile app won't start
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Expo cache: `expo start -c`
- Check Node/npm versions match requirements

## Next Steps

1. Read the [API Documentation](../api/ENDPOINTS.md)
2. Review [System Design](./SYSTEM_DESIGN.md)
3. Start developing your first feature
4. Join our community on GitHub Discussions
