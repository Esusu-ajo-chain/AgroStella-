# AgroStella Installation Guide

## System Requirements

- **OS**: Linux, macOS, or Windows (WSL2 recommended)
- **RAM**: Minimum 4GB, recommended 8GB+
- **Storage**: 10GB free space
- **Node.js**: 18.0.0 or higher
- **Go**: 1.22 or higher
- **Rust**: 1.70 or higher
- **PostgreSQL**: 12 or higher (for backend database)

## Step-by-Step Installation

### 1. Install Node.js and npm

**macOS (using Homebrew):**
```bash
brew install node
```

**Windows:**
Download from https://nodejs.org/

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Verify installation:
```bash
node --version
npm --version
```

### 2. Install Rust

Visit https://rustup.rs/ or run:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
```

Verify installation:
```bash
rustc --version
cargo --version
```

### 3. Install Go

Visit https://golang.org/dl/ or use:

**macOS:**
```bash
brew install go
```

**Linux (Ubuntu/Debian):**
```bash
wget https://go.dev/dl/go1.22.0.linux-amd64.tar.gz
sudo rm -rf /usr/local/go
sudo tar -C /usr/local -xzf go1.22.0.linux-amd64.tar.gz
export PATH=$PATH:/usr/local/go/bin
```

Verify installation:
```bash
go version
```

### 4. Install Soroban CLI

```bash
cargo install soroban-cli
soroban --version
```

### 5. Install PostgreSQL

**macOS:**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Ubuntu/Debian:**
```bash
sudo apt-get install -y postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
Download from https://www.postgresql.org/download/windows/

### 6. Install Git

**macOS:**
```bash
brew install git
```

**Linux:**
```bash
sudo apt-get install -y git
```

**Windows:**
Download from https://git-scm.com/download/win

## Clone and Setup AgroStella

```bash
# Clone the repository
git clone https://github.com/yourusername/agrostella.git
cd agrostella

# Install all dependencies
npm install --workspaces

# Or install individually:
cd contracts && cargo build
cd ../backend && go mod download
cd ../frontend && npm install
cd ../mobile && npm install
```

## Verify Installation

```bash
# Check Rust
rustc --version
cargo --version

# Check Go
go version

# Check Node.js
node --version
npm --version

# Check Soroban
soroban --version

# Check PostgreSQL
psql --version

# Check Git
git --version
```

## Setup Local Development Environment

1. Create database:
```bash
createdb agrostella
```

2. Create `.env` files in each component:
```bash
# Backend
echo "BACKEND_PORT=8080" > backend/.env
echo "DATABASE_URL=postgres://localhost/agrostella" >> backend/.env

# Frontend
echo "NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1" > frontend/.env.local

# Mobile
echo "API_URL=http://localhost:8080/api/v1" > mobile/.env
```

3. Start services:
```bash
# Terminal 1: Backend
cd backend && make run

# Terminal 2: Frontend
cd frontend && npm run dev

# Terminal 3: Mobile (optional)
cd mobile && npm run dev
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- Mobile: http://localhost:8081

## Troubleshooting

### Port already in use
```bash
# Kill process on port
lsof -i :8080  # Find PID
kill -9 <PID>  # Kill process
```

### Permission denied errors
```bash
# For macOS/Linux
chmod +x backend/Makefile
chmod +x contracts/build.sh
```

### Database connection failed
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT version();"

# Recreate database
dropdb agrostella
createdb agrostella
```

### Module not found errors
```bash
# Clear caches and reinstall
rm -rf node_modules
npm cache clean --force
npm install
```

## Docker Setup (Alternative)

If you have Docker installed:

```bash
# Build all services
docker-compose build

# Start services
docker-compose up

# Services will be available at same ports
```

## Next Steps

1. Read [Getting Started](./GETTING_STARTED.md)
2. Review [API Documentation](./api/ENDPOINTS.md)
3. Check [System Design](./architecture/SYSTEM_DESIGN.md)
4. Join our community and start contributing!
