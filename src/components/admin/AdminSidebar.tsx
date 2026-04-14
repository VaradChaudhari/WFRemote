'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  LayoutDashboard,
  LogOut,
  Settings,
  UserCircle,
  Users,
} from 'lucide-react';
import type { SessionUser } from '@/lib/auth';
import { getDisplayLoginId } from '@/lib/display-name';
import { getDisplayName } from '@/lib/display-name';
import {
  clearSessionStorageForTab,
  getStoredUser,
  initializeTabSessionIsolation,
} from '@/lib/client-auth';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/profile', label: 'Edit profile', icon: UserCircle },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/jobs', label: 'Jobs / Packages', icon: Briefcase },
  { href: '/admin/blogs', label: 'Blogs', icon: BookOpen },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
] as const;

const superAdminNavItems = [
  { href: '/admin/admin-users', label: 'Admin Users Management', icon: Users },
] as const;

function formatRole(role?: SessionUser['role']) {
  if (role === 'super-admin') return 'Super Admin';
  if (role === 'admin') return 'Admin';
  if (role === 'user') return 'User';
  return 'Admin';
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);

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
  }, []);

  const sidebarItems = user?.role === 'super-admin' ? [...navItems, ...superAdminNavItems] : navItems;

  const activeHref =
    sidebarItems.find((item) => pathname === item.href || pathname?.startsWith(`${item.href}/`))
      ?.href ?? '/admin/dashboard';

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    clearSessionStorageForTab();
    setUser(null);
    router.push('/login');
  };

  return (
    <aside className="z-40 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl lg:fixed lg:inset-y-0 lg:left-0 lg:w-[280px] lg:border-b-0 lg:border-r">
      <div className="flex h-full flex-col gap-4 p-5 lg:gap-0">
        <Link
          href="/admin/dashboard"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-lg font-semibold text-white transition hover:bg-white/10"
        >
          WFRemote <span className="text-slate-400">Admin</span>
        </Link>

        <nav className="space-y-2 lg:mt-6">
          {sidebarItems.map(({ href, label, icon: Icon }) => {
            const isActive = activeHref === href;
            return (
              <Link
                key={href}
                href={href}
                className={[
                  'group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition',
                  isActive
                    ? 'bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_120%)] text-white shadow-lg shadow-indigo-950/25'
                    : 'text-slate-200 hover:bg-white/5 hover:text-white',
                ].join(' ')}
              >
                <span
                  className={[
                    'flex h-9 w-9 items-center justify-center rounded-xl border transition',
                    isActive
                      ? 'border-white/20 bg-white/10'
                      : 'border-white/10 bg-white/5 group-hover:border-white/15 group-hover:bg-white/7',
                  ].join(' ')}
                >
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 lg:mt-auto">
          <div className="card p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Signed in
            </p>
            <p className="mt-2 text-sm font-semibold text-white">{user ? getDisplayName(user) : 'Admin'}</p>
            <p className="mt-1 text-xs text-slate-400">{formatRole(user?.role)}</p>
            {user?.email ? (
              <p className="mt-1 text-xs text-slate-500">{getDisplayLoginId(user)}</p>
            ) : null}
          </div>

          <button type="button" onClick={logout} className="btn-secondary w-full">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
