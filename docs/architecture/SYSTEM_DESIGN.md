# AgroStella Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                          Stellar Network                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │         Soroban Smart Contracts (Rust)                   │  │
│  │  ┌─────────────────┐  ┌──────────────────┐              │  │
│  │  │ Invoice Token   │  │ Escrow Contract  │              │  │
│  │  │ Contract        │  │                  │              │  │
│  │  └─────────────────┘  └──────────────────┘              │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ▲
                              │
            ┌─────────────────┼─────────────────┐
            │                 │                 │
            ▼                 ▼                 ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │   Frontend   │  │    Mobile    │  │   Backend    │
    │  (Next.js)   │  │   (Expo)     │  │     (Go)     │
    └──────────────┘  └──────────────┘  └──────────────┘
```

## Component Architecture

### 1. Smart Contracts (Soroban - Rust)
- **Invoice Contract**: Tokenizes harvest agreements as RWAs
- **Escrow Contract**: Manages trustless fund holding and release
- **Token Contract**: USDC integration for payments

### 2. Backend (Go)
- REST API for invoice and escrow management
- Integration with Stellar SDKs
- Database for off-chain data
- Authentication and authorization

### 3. Frontend (Next.js 14)
- Dashboard for buyers and administrators
- Invoice creation and tracking
- Escrow agreement management
- Wallet integration (Freighter)

### 4. Mobile (Expo/React Native)
- Farmer onboarding interface
- QR code scanning for harvest verification
- Invoice tracking
- Wallet management

## Data Flow

### Invoice Creation
1. Farmer initiates invoice on mobile app
2. Frontend sends request to backend API
3. Backend creates invoice record in database
4. Backend calls smart contract to tokenize invoice
5. Smart contract stores invoice on Stellar blockchain
6. Frontend updates with confirmation

### Payment & Settlement
1. Investor/Buyer reviews invoice on frontend
2. Investor locks funds in escrow contract
3. Farmer delivers harvest
4. Delivery is verified via QR code scan on mobile
5. Backend submits delivery proof to smart contract
6. Smart contract releases funds automatically
7. Farmer receives USDC in wallet

## Security Considerations

- All smart contracts are audited and tested
- Stellar's TESTNET used for development
- SEP-12 (Identity) for KYC/AML compliance
- Multi-signature wallets for high-value transactions
- Rate limiting on API endpoints
