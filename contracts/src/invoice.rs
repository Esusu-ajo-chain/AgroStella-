use soroban_sdk::{contract, contractimpl, Symbol, Env, Address, symbol_short};

#[contract]
pub struct InvoiceContract;

#[contractimpl]
impl InvoiceContract {
    /// Initialize an invoice for a harvest contract
    /// 
    /// # Arguments
    /// * `env` - The Soroban environment
    /// * `farmer` - Address of the farmer
    /// * `amount` - Amount in USDC
    /// * `harvest_date` - Expected harvest timestamp
    /// * `commodity` - Type of commodity (e.g., "maize", "cocoa")
    pub fn initialize_invoice(
        env: Env,
        farmer: Address,
        amount: i128,
        harvest_date: u64,
        commodity: Symbol,
    ) {
        farmer.require_auth();
        
        // Store invoice data
        env.storage().instance().set(&symbol_short!("farmer"), &farmer);
        env.storage().instance().set(&symbol_short!("amount"), &amount);
        env.storage().instance().set(&symbol_short!("date"), &harvest_date);
        env.storage().instance().set(&symbol_short!("commodity"), &commodity);
        env.storage().instance().set(&symbol_short!("status"), &symbol_short!("ACTIVE"));
    }

    /// Get invoice details
    pub fn get_invoice(env: Env) -> InvoiceData {
        InvoiceData {
            farmer: env.storage().instance().get(&symbol_short!("farmer")).unwrap(),
            amount: env.storage().instance().get(&symbol_short!("amount")).unwrap(),
            harvest_date: env.storage().instance().get(&symbol_short!("date")).unwrap(),
            commodity: env.storage().instance().get(&symbol_short!("commodity")).unwrap(),
            status: env.storage().instance().get(&symbol_short!("status")).unwrap(),
        }
    }

    /// Update invoice status (e.g., to "VERIFIED" or "DELIVERED")
    pub fn update_status(env: Env, new_status: Symbol) {
        // In production, validate that the caller is authorized
        env.storage().instance().set(&symbol_short!("status"), &new_status);
    }
}

#[derive(Clone)]
pub struct InvoiceData {
    pub farmer: Address,
    pub amount: i128,
    pub harvest_date: u64,
    pub commodity: Symbol,
    pub status: Symbol,
}
