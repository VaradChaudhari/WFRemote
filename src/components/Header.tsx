'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const userData = sessionStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              WFRemote
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link href="/explore" className="text-gray-700 hover:text-blue-600">Explore</Link>
            <Link href="/why-choose-us" className="text-gray-700 hover:text-blue-600">Why Choose Us</Link>
            <Link href="/blogs" className="text-gray-700 hover:text-blue-600">Blogs</Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
            {user && <Link href="/user/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>}
          </nav>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-700">Welcome, {user.name || 'User'}</span>
                <button onClick={logout} className="text-gray-700 hover:text-blue-600">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
                <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}