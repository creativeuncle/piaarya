'use client';

import { useEffect } from 'react';

// Store creation now only happens on the cartdodo.com marketing site —
// this route exists just so a stray link to /signup still lands somewhere
// useful instead of 404ing.
const MARKETING_URL = process.env.NEXT_PUBLIC_MARKETING_URL || 'https://cartdodo.com';

export default function SignupPage() {
  useEffect(() => {
    window.location.replace(`${MARKETING_URL}/signup`);
  }, []);

  return null;
}
