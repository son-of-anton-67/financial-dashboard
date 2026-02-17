import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Financial Dashboard</h1>
          <Link
            href="/dashboards"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
          >
            Go to Dashboards
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Personal Finance Dashboard
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Real-time financial insights powered by Plaid. Create custom dashboards, track spending, and manage budgets.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📊 Custom Dashboards</h3>
            <p className="text-gray-600">Build your own dashboard with drag-and-drop widgets.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">💰 Plaid Integration</h3>
            <p className="text-gray-600">Real-time access to your bank accounts and transactions.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📈 Analytics</h3>
            <p className="text-gray-600">Spending trends, budgets, and financial insights.</p>
          </div>
        </div>

        <Link
          href="/dashboards"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg"
        >
          Create Your First Dashboard →
        </Link>
      </div>
    </div>
  );
}
