'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { fetchMe } from '../../lib/api/adminAuth';

// Signing in now only happens on the cartdodo.com marketing site (its own
// Login form works for the store owner and any team member alike, since it
// just calls /api/admin/login directly). This page is purely a technical
// bounce point: it either adopts a session handed off from there
// (?token=<jwt>), or — if someone lands here directly, with no token —
// sends them to the marketing site's Login page instead of showing a form.
const MARKETING_URL = process.env.NEXT_PUBLIC_MARKETING_URL || 'https://cartdodo.com';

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
  const { setSession, isAuthenticated } = useAdminAuth();

  const handoffToken = searchParams.get('token');

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/');
      return;
    }
    if (!handoffToken) {
      window.location.replace(`${MARKETING_URL}/login`);
      return;
    }
    fetchMe(handoffToken)
      .then(({ member }) => {
        setSession({ token: handoffToken, member });
        router.replace('/');
      })
      .catch(() => {
        window.location.replace(`${MARKETING_URL}/login`);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handoffToken, isAuthenticated]);

  return null;
}
