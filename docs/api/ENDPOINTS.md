# API Documentation

## Base URL
```
http://localhost:8080/api/v1
```

## Endpoints

### Invoices

#### List Invoices
```
GET /invoices
```
Returns a list of all harvest invoices.

**Response:**
```json
{
  "invoices": [
    {
      "id": "inv_001",
      "farmer": "G7BhWrvFWr7r3gH6HFKV8sFgK4z1z1z1z1z",
      "amount": 1000,
      "commodity": "maize",
      "harvest_date": 1718409600,
      "status": "ACTIVE"
    }
  ],
  "total": 1
}
```

#### Create Invoice
```
POST /invoices
```
Create a new harvest invoice.

**Request Body:**
```json
{
  "farmer": "G7BhWrvFWr7r3gH6HFKV8sFgK4z1z1z1z1z",
  "amount": 1000,
  "commodity": "maize",
  "harvest_date": 1718409600
}
```

**Response:**
```json
{
  "id": "inv_001",
  "status": "created"
}
```

#### Get Invoice
```
GET /invoices/:id
```
Get details of a specific invoice.

### Escrow

#### Create Escrow
```
POST /escrow
```
Create an escrow agreement to hold funds.

**Request Body:**
```json
{
  "buyer": "G7BhWrvFWr7r3gH6HFKV8sFgK4z1z1z1z1z",
  "seller": "G7AhWrvFWr7r3gH6HFKV8sFgK4z1z1z1z1z",
  "amount": 1000,
  "condition_hash": "hash_of_delivery_conditions"
}
```

#### Release Escrow
```
POST /escrow/:id/release
```
Release funds upon delivery verification.

**Request Body:**
```json
{
  "delivery_proof": "hash_of_delivery_proof"
}
```

## Authentication
All endpoints require a valid Stellar signature in the `Authorization` header.

```
Authorization: Bearer <stellar-signed-token>
```
