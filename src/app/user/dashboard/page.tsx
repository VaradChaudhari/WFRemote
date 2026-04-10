'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type User = {
  email?: string;
  name?: string;
  phone?: string;
  address?: string;
  photo?: string;
};

export default function UserDashboard() {
  const [user, setUser] = useState<User | null>(readStoredUser);
  const router = useRouter();

  useEffect(() => {
    const syncUser = () => {
      const storedUser = readStoredUser();
      setUser(storedUser);
    };

    const token = sessionStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    syncUser();
    window.addEventListener('auth-change', syncUser);
    window.addEventListener('storage', syncUser);

    return () => {
      window.removeEventListener('auth-change', syncUser);
      window.removeEventListener('storage', syncUser);
    };
  }, [router]);

  useEffect(() => {
    if (!sessionStorage.getItem('token')) {
      router.push('/login');
    }
  }, [router, user]);

  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    window.dispatchEvent(new Event('auth-change'));
    router.push('/');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Welcome, {user.name || 'User'}</h1>
        <button onClick={logout} className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700">
          Logout
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Profile</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Phone:</strong> {user.phone || 'Not provided'}</p>
          <p><strong>Address:</strong> {user.address || 'Not provided'}</p>
          {user.photo && <img src={user.photo} alt="Profile" className="w-20 h-20 rounded-full mt-4" />}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Travel History</h2>
          <p>No travel history yet.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Current Bookings</h2>
          <p>No current bookings.</p>
        </div>
      </div>
    </div>
  );
}

function readStoredUser(): User | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const userData = sessionStorage.getItem('user');
  if (!userData) {
    return null;
  }

  try {
    return JSON.parse(userData);
  } catch {
    return null;
  }
}
