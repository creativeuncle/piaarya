'use client';

import { useEffect, useState } from 'react';
import { fetchStores } from '../../../lib/api/stores';

// Every store owner who built a store through CartDodo — i.e. CartDodo's
// own customers. Same underlying data as the Stores page (each store IS one
// customer's business), just focused on the owner's own details instead of
// store-management columns.
export default function CustomersPage() {
  const [stores, setStores] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStores()
      .then(setStores)
      .catch((err) => setError(err?.response?.data?.message || err.message));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-900 mb-2">Customers</h1>
      <p className="text-sm text-gray-500 mb-6">Everyone who has built a store on CartDodo.</p>

      {error && <p className="text-red-600 text-sm mb-4">Failed to load customers: {error}</p>}

      <div className="bg-white rounded-lg border border-gray-100 shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-3 font-medium">Owner</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Store</th>
              <th className="px-4 py-3 font-medium">Plan</th>
              <th className="px-4 py-3 font-medium">Signed Up</th>
            </tr>
          </thead>
          <tbody>
            {stores === null && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                  Loading…
                </td>
              </tr>
            )}
            {stores?.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                  No customers yet.
                </td>
              </tr>
            )}
            {stores?.map((store) => (
              <tr key={store.id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-900 font-medium">{store.owner?.name || '—'}</td>
                <td className="px-4 py-3 text-gray-500">{store.owner?.email || '—'}</td>
                <td className="px-4 py-3 text-gray-500">{store.owner?.phone || '—'}</td>
                <td className="px-4 py-3 text-gray-500">
                  {store.name} <span className="text-gray-400">({store.slug})</span>
                </td>
                <td className="px-4 py-3 text-gray-500 capitalize">{store.plan}</td>
                <td className="px-4 py-3 text-gray-500">{new Date(store.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
