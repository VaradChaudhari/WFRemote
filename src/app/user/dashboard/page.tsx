'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AppImageClient from '@/components/ui/AppImageClient';
import { getDisplayName } from '@/lib/display-name';
import {
  clearSessionStorageForTab,
  getStoredUser,
  initializeTabSessionIsolation,
} from '@/lib/client-auth';

type User = {
  email?: string;
  name?: string;
  role?: 'admin' | 'super-admin' | 'user';
  phone?: string;
  address?: string;
  photo?: string;
  bio?: string;
};

export default function UserDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const syncUser = () => {
      const parsed = readStoredUser();
      setUser(parsed);
    };

    void initializeTabSessionIsolation().then(() => {
      syncUser();
      if (!readStoredUser()) {
        router.push('/login');
      }
    });

    window.addEventListener('auth-change', syncUser);
    return () => window.removeEventListener('auth-change', syncUser);
  }, [router]);

  useEffect(() => {
    if (user?.role === 'admin' || user?.role === 'super-admin') {
      router.push('/admin/dashboard');
    }
  }, [router, user]);

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    clearSessionStorageForTab();
    router.push('/login');
  };

  return (
    <div className="container-page py-16">
      {!user ? (
        <div>Loading...</div>
      ) : (
        <>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="badge w-fit">User dashboard</p>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Welcome, {getDisplayName(user)}
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              {user.role === 'user' ? (
                <Link href="/user/profile" className="btn-primary">
                  Edit profile
                </Link>
              ) : null}
              <button onClick={logout} className="btn-secondary">
                Logout
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white">Profile</h2>
              <div className="mt-4 space-y-2 text-sm text-slate-300">
                <p>
                  <span className="font-semibold text-slate-200">Email:</span> {user.email}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">Name:</span> {user.name}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">Phone:</span>{' '}
                  {user.phone || 'Not provided'}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">Address:</span>{' '}
                  {user.address || 'Not provided'}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">Bio:</span>{' '}
                  {user.bio || 'Not provided'}
                </p>
              </div>
              {user.role === 'user' ? (
                <div className="mt-5">
                  <Link
                    href="/user/profile"
                    className="inline-flex text-sm font-semibold text-orange-300 transition hover:text-orange-200"
                  >
                    Edit profile →
                  </Link>
                </div>
              ) : null}
              {user.photo && (
                <div className="mt-5 h-20 w-20 overflow-hidden rounded-full border border-white/10">
                  <AppImageClient
                    src={user.photo}
                    alt="Profile"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white">Travel History</h2>
              <p className="mt-4 text-sm text-slate-300">No travel history yet.</p>
            </div>
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white">Current Bookings</h2>
              <p className="mt-4 text-sm text-slate-300">No current bookings.</p>
            </div>
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white">Security</h2>
              <p className="mt-4 text-sm text-slate-300">
                Reset your password using Gmail OTP verification whenever you need.
              </p>
              <Link href="/forgot-password" className="btn-primary mt-5">
                Change password
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function readStoredUser(): User | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const parsed = getStoredUser<User>();
  if (!parsed) {
    return null;
  }

  if (parsed.role !== 'user' && parsed.role !== 'admin' && parsed.role !== 'super-admin') {
    return null;
  }

  return parsed;
}
