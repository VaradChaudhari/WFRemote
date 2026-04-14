'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  clearSessionStorageForTab,
  initializeTabSessionIsolation,
  setStoredAuth,
} from '@/lib/client-auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await initializeTabSessionIsolation();
      clearSessionStorageForTab();
      await fetch('/api/auth/logout', { method: 'POST' });

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        setStoredAuth(data.token, data.user);
        if (data.user.role === 'admin' || data.user.role === 'super-admin') {
          router.push('/admin/dashboard');
        } else if (data.user.name) {
          router.push('/user/dashboard');
        } else {
          router.push('/complete-profile');
        }
      } else {
        alert(data.error);
      }
    } catch {
      alert('Error logging in');
    }
    setLoading(false);
  };

  return (
    <div className="container-page py-16">
      <div className="mx-auto max-w-md card p-8">
        <div className="text-center">
          <p className="badge mx-auto w-fit">WFRemote Access</p>
          <h1 className="mt-4 text-3xl font-bold text-white">Login</h1>
          <p className="mt-3 text-sm text-slate-300">
            Sign in as a user, admin, or super admin.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8">
          <div className="mb-4">
            <label className="mb-2 block text-sm font-semibold text-slate-200">
              Email or Admin Username
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
              required
              placeholder="name@example.com or amit@admin"
            />
          </div>
          <div className="mb-2">
            <label className="mb-2 block text-sm font-semibold text-slate-200">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
              required
            />
          </div>
          <div className="mb-6 text-right">
            <Link href="/forgot-password" className="text-sm text-orange-300 transition hover:text-orange-200">
              Forgot password?
            </Link>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-300">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-semibold text-orange-300 transition hover:text-orange-200">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
