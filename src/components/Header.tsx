'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

type User = {
  name?: string;
};

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const syncUser = () => {
      const userData = sessionStorage.getItem('user');

      if (!userData) {
        setUser(null);
        return;
      }

      try {
        setUser(JSON.parse(userData));
      } catch {
        setUser(null);
      }
    };

    syncUser();
    window.addEventListener('storage', syncUser);
    window.addEventListener('auth-change', syncUser);

    return () => {
      window.removeEventListener('storage', syncUser);
      window.removeEventListener('auth-change', syncUser);
    };
  }, [pathname]);

  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('auth-change'));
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
            <Link href="/about" className="text-gray-700 hover:text-blue-600">About</Link>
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
