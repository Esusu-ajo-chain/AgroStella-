import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgroStella - Agricultural Supply Chain Finance",
  description: "Decentralized platform for farmers to tokenize harvests and access liquidity",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-green-50 to-blue-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-green-700">🌾 AgroStella</h1>
            <div className="flex gap-4">
              <a href="/" className="text-gray-700 hover:text-green-700">Home</a>
              <a href="/invoices" className="text-gray-700 hover:text-green-700">Invoices</a>
              <a href="/escrow" className="text-gray-700 hover:text-green-700">Escrow</a>
              <a href="/farmers" className="text-gray-700 hover:text-green-700">Farmers</a>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
