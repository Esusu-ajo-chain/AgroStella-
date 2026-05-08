use soroban_sdk::{contract, contractimpl, Symbol, Env, Address, symbol_short};

#[contract]
pub struct EscrowContract;

#[contractimpl]
impl EscrowContract {
    /// Create an escrow agreement
    /// 
    /// # Arguments
    /// * `env` - The Soroban environment
    /// * `buyer` - Address of the buyer/investor
    /// * `seller` - Address of the farmer/seller
    /// * `amount` - Amount in USDC to hold in escrow
    /// * `condition_hash` - Hash of delivery verification data
    pub fn create_escrow(
        env: Env,
        buyer: Address,
        seller: Address,
        amount: i128,
        condition_hash: Symbol,
    ) {
        buyer.require_auth();
        
        // Store escrow data
        env.storage().instance().set(&symbol_short!("buyer"), &buyer);
        env.storage().instance().set(&symbol_short!("seller"), &seller);
        env.storage().instance().set(&symbol_short!("amount"), &amount);
        env.storage().instance().set(&symbol_short!("condition"), &condition_hash);
        env.storage().instance().set(&symbol_short!("status"), &symbol_short!("LOCKED"));
    }

    /// Release escrow funds upon delivery verification
    /// 
    /// # Arguments
    /// * `env` - The Soroban environment
    /// * `delivery_proof` - Hash of delivery verification
    pub fn release_funds(env: Env, delivery_proof: Symbol) {
        let stored_condition: Symbol = env.storage().instance().get(&symbol_short!("condition")).unwrap();
        
        // Verify the delivery proof matches the condition
        if stored_condition != delivery_proof {
            panic!("Invalid delivery proof");
        }
        
        // Update status to RELEASED
        env.storage().instance().set(&symbol_short!("status"), &symbol_short!("RELEASED"));
        
        // In production, transfer USDC to seller
    }

    /// Refund escrow to buyer if conditions not met
    pub fn refund_escrow(env: Env) {
        // In production, verify authorization and transfer back to buyer
        env.storage().instance().set(&symbol_short!("status"), &symbol_short!("REFUNDED"));
    }

    /// Get escrow details
    pub fn get_escrow(env: Env) -> EscrowData {
        EscrowData {
            buyer: env.storage().instance().get(&symbol_short!("buyer")).unwrap(),
            seller: env.storage().instance().get(&symbol_short!("seller")).unwrap(),
            amount: env.storage().instance().get(&symbol_short!("amount")).unwrap(),
            status: env.storage().instance().get(&symbol_short!("status")).unwrap(),
        }
    }
}

#[derive(Clone)]
pub struct EscrowData {
    pub buyer: Address,
    pub seller: Address,
    pub amount: i128,
    pub status: Symbol,
}
