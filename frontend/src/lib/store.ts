import { create } from 'zustand';

interface InvoiceStore {
  invoices: any[];
  addInvoice: (invoice: any) => void;
  fetchInvoices: () => Promise<void>;
}

export const useInvoiceStore = create<InvoiceStore>((set) => ({
  invoices: [],
  addInvoice: (invoice) => set((state) => ({ invoices: [...state.invoices, invoice] })),
  fetchInvoices: async () => {
    try {
      const response = await fetch('/api/v1/invoices');
      const data = await response.json();
      set({ invoices: data.invoices });
    } catch (error) {
      console.error('Failed to fetch invoices:', error);
    }
  },
}));

interface WalletStore {
  address: string | null;
  connected: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
}

export const useWalletStore = create<WalletStore>((set) => ({
  address: null,
  connected: false,
  connect: async () => {
    // Placeholder for Stellar wallet connection
    set({ address: 'G...', connected: true });
  },
  disconnect: () => set({ address: null, connected: false }),
}));
