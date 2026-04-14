'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Sparkles, X } from 'lucide-react';
import type { SessionUser } from '@/lib/auth';
import { getDisplayName } from '@/lib/display-name';
import {
  clearSessionStorageForTab,
  getStoredUser,
  initializeTabSessionIsolation,
} from '@/lib/client-auth';

export default function Header() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');
  const navigationItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/explore', label: 'Explore' },
    { href: '/why-choose-us', label: 'Why Choose Us' },
    { href: '/blogs', label: 'Blogs' },
    { href: '/contact', label: 'Contact' },
  ];

  useEffect(() => {
    const syncUser = () => {
      if (typeof window === 'undefined') {
        return;
      }

      const parsed = getStoredUser<SessionUser>();
      if (!parsed || (parsed.role !== 'user' && parsed.role !== 'admin' && parsed.role !== 'super-admin')) {
        setUser(null);
        return;
      }

      setUser(parsed);
    };

    void initializeTabSessionIsolation().then(syncUser);
    window.addEventListener('storage', syncUser);
    window.addEventListener('auth-change', syncUser);

    return () => {
      window.removeEventListener('storage', syncUser);
      window.removeEventListener('auth-change', syncUser);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (isAdminRoute) {
    return null;
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    clearSessionStorageForTab();
    setUser(null);
    router.push('/login');
  };

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const accountLink =
    user?.role === 'admin' || user?.role === 'super-admin'
      ? { href: '/admin/dashboard', label: 'Admin' }
      : user
        ? { href: '/user/dashboard', label: 'Dashboard' }
        : null;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/88 shadow-[0_20px_60px_rgba(15,23,42,0.24)] backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex shrink-0 items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-2xl font-bold text-white transition hover:border-orange-300/40 hover:bg-white/10"
            >
              <span className="relative h-11 w-11 overflow-hidden rounded-full border border-white/15 bg-white shadow-lg">
                <Image
                  src="/wfremote-logo.png"
                  alt="WFRemote logo"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span className="bg-[linear-gradient(135deg,#ffffff_0%,#c7d2fe_50%,#fdba74_100%)] bg-clip-text text-transparent">
                WFRemote
              </span>
            </Link>
          </div>

          <nav
            suppressHydrationWarning
            className="hidden min-w-0 flex-1 items-center justify-center gap-1 rounded-full border border-white/10 bg-white/5 p-2 md:flex mx-4"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                suppressHydrationWarning
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-[linear-gradient(135deg,#2563eb_0%,#f97316_120%)] text-white shadow-lg shadow-blue-950/30'
                    : 'text-slate-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {accountLink ? (
              <Link
                href={accountLink.href}
                suppressHydrationWarning
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive(accountLink.href)
                    ? 'bg-[linear-gradient(135deg,#2563eb_0%,#f97316_120%)] text-white shadow-lg shadow-blue-950/30'
                    : 'text-slate-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {accountLink.label}
              </Link>
            ) : null}
          </nav>

          <div className="flex shrink-0 items-center gap-2 md:gap-4">
            {user ? (
              <>
                <span className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 md:inline-flex md:items-center md:gap-2">
                  <Sparkles className="h-4 w-4 text-orange-300" />
                  Welcome, {getDisplayName(user)}
                </span>
                <button
                  onClick={logout}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive('/login')
                      ? 'bg-white/10 text-white'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-[linear-gradient(135deg,#2563eb_0%,#f97316_120%)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Register
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-slate-100 transition hover:bg-white/10 md:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="md:hidden pb-4">
            <div suppressHydrationWarning className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg">
              <div className="grid gap-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    suppressHydrationWarning
                    className={[
                      'rounded-2xl px-4 py-3 text-sm font-semibold transition',
                      isActive(item.href)
                        ? 'bg-[linear-gradient(135deg,#2563eb_0%,#f97316_120%)] text-white'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white',
                    ].join(' ')}
                  >
                    {item.label}
                  </Link>
                ))}

                {accountLink ? (
                  <Link
                    href={accountLink.href}
                    suppressHydrationWarning
                    className={[
                      'rounded-2xl px-4 py-3 text-sm font-semibold transition',
                      isActive(accountLink.href)
                        ? 'bg-[linear-gradient(135deg,#2563eb_0%,#f97316_120%)] text-white'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white',
                    ].join(' ')}
                  >
                    {accountLink.label}
                  </Link>
                ) : null}
              </div>

              {user ? (
                <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-200">
                  <span className="font-semibold text-white">{getDisplayName(user)}</span>
                  <span className="text-slate-400"> · </span>
                  <span className="text-slate-300">Signed in</span>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
