'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { fetchMe } from '../../lib/api/adminAuth';

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageInner />
    </Suspense>
  );
}

function LoginPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, setSession, isAuthenticated } = useAdminAuth();
  const [storeSlug, setStoreSlug] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [handoffFailed, setHandoffFailed] = useState(false);

  // Lets an external site (e.g. the cartdodo.com marketing site's own
  // Signup/Login forms) hand off an already-issued session instead of
  // making the store owner sign in twice — it already has {token} back
  // from calling /api/signup or /api/admin/login itself.
  const handoffToken = searchParams.get('token');
  useEffect(() => {
    if (!handoffToken) return;
    fetchMe(handoffToken)
      .then(({ member }) => {
        setSession({ token: handoffToken, member });
        router.replace('/');
      })
      .catch(() => {
        setError('That sign-in link has expired. Please sign in again.');
        setHandoffFailed(true);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handoffToken]);

  useEffect(() => {
    if (isAuthenticated) router.replace('/');
  }, [isAuthenticated, router]);

  if (isAuthenticated || (handoffToken && !handoffFailed)) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password, storeSlug: storeSlug || undefined });
      router.replace('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h1 className="text-lg font-semibold text-gray-900 mb-1">Cart Dodo</h1>
        <p className="text-sm text-gray-500 mb-6">Sign in to manage your store.</p>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </div>
        )}

        <label className="block text-sm text-gray-700 mb-1">Store</label>
        <input
          type="text"
          className="input mb-4"
          value={storeSlug}
          onChange={(e) => setStoreSlug(e.target.value)}
          placeholder="your-store-slug"
        />

        <label className="block text-sm text-gray-700 mb-1">Email</label>
        <input
          type="email"
          className="input mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="block text-sm text-gray-700 mb-1">Password</label>
        <input
          type="password"
          className="input mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={submitting} className="btn-secondary w-full justify-center bg-gray-900 text-white border-gray-900 hover:bg-gray-800">
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="text-sm text-gray-500 text-center mt-4">
          New to CartDodo?{' '}
          <a href="/signup" className="text-gray-900 font-medium hover:underline">Create a store</a>
        </p>
      </form>
    </div>
  );
}
