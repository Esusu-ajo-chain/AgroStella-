"use client";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-4xl font-bold text-green-700 mb-4">Welcome to AgroStella</h2>
        <p className="text-gray-700 text-lg mb-4">
          Bridge the liquidity gap for African farmers through decentralized supply chain finance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-700 mb-2">📊 Invoice Tokenization</h3>
            <p className="text-gray-600">Transform future harvest contracts into digital assets</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">💰 USDC Liquidity</h3>
            <p className="text-gray-600">Access immediate micro-financing from global investors</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-purple-700 mb-2">✅ Auto-Settlement</h3>
            <p className="text-gray-600">Smart contracts ensure payments upon verified delivery</p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-lg shadow-lg p-8">
        <h3 className="text-2xl font-bold text-green-700 mb-4">Quick Start</h3>
        <div className="space-y-4">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold">
            Create Invoice
          </button>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold">
            View Escrow Agreements
          </button>
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold">
            Connect Wallet
          </button>
        </div>
      </section>
    </div>
  );
}
