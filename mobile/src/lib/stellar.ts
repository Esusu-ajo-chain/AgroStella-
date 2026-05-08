import * as StellarSdk from "stellar-sdk";

export const stellarClient = new StellarSdk.Horizon.Server(
  "https://horizon-testnet.stellar.org"
);

export const stellarConfig = {
  networkPassphrase: StellarSdk.Networks.TESTNET_NETWORK_PASSPHRASE,
  horizon: "https://horizon-testnet.stellar.org",
  rpc: "https://soroban-testnet.stellar.org",
};

export async function initializeInvoice(
  farmerAddress: string,
  amount: number,
  harvestDate: number,
  commodity: string
) {
  // TODO: Implement smart contract call
  console.log("Initializing invoice", {
    farmerAddress,
    amount,
    harvestDate,
    commodity,
  });
}

export async function getInvoices(farmerAddress: string) {
  try {
    const account = await stellarClient.accounts().accountId(farmerAddress).call();
    return account.balances;
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return [];
  }
}
