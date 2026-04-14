'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import AppImageClient from '@/components/ui/AppImageClient';
import { getDisplayName } from '@/lib/display-name';
import {
  getStoredToken,
  getStoredUser,
  initializeTabSessionIsolation,
  setStoredAuth,
} from '@/lib/client-auth';
import { convertDriveLink } from '@/lib/photo-url';

type AdminUser = {
  email?: string;
  name?: string;
  role?: 'admin' | 'super-admin' | 'user';
  phone?: string;
  address?: string;
  photo?: string;
  bio?: string;
};

export default function AdminProfilePage() {
  const router = useRouter();
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');

  const photoPreview = useMemo(() => convertDriveLink(photo), [photo]);

  useEffect(() => {
    void initializeTabSessionIsolation().then(() => {
      const token = getStoredToken();
      const user = getStoredUser<AdminUser>();
      if (!token || !user) {
        router.push('/login');
        return;
      }
      if (user.role !== 'admin' && user.role !== 'super-admin') {
        router.push('/login');
        return;
      }

      setName(user.name || getDisplayName(user));
      setPhone(user.phone || '');
      setAddress(user.address || '');
      setBio(user.bio || '');
      setPhoto(user.photo || '');
      setInitializing(false);
    });
  }, [router]);

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      await initializeTabSessionIsolation();
      const token = getStoredToken();
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch('/api/auth/update-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          phone,
          address,
          bio,
          photo: convertDriveLink(photo),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        alert(data.error || 'Unable to update profile');
        return;
      }

      setStoredAuth(data.token || token, data.user);
      router.push('/admin/dashboard');
    } catch {
      alert('Unable to update profile');
    } finally {
      setLoading(false);
    }
  }

  if (initializing) {
    return <div className="card p-10 text-center text-slate-200">Loading...</div>;
  }

  return (
    <main className="grid gap-6">
      <section className="card p-8">
        <p className="badge w-fit">Admin profile</p>
        <h1 className="mt-4 text-2xl font-semibold text-white">Edit your profile</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Update your display name and profile photo. Google Drive photo links are supported.
        </p>
      </section>

      <section className="card p-8">
        <form onSubmit={handleSave} className="grid gap-6">
          <div className="grid gap-6 lg:grid-cols-[140px_1fr]">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <div className="relative aspect-square">
                <AppImageClient
                  src={photoPreview}
                  alt="Profile preview"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-200">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-200">Photo URL (optional)</span>
                <input
                  value={photo}
                  onChange={(e) => setPhoto(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                  placeholder="https://drive.google.com/file/d/<id>/view?..."
                />
              </label>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">Phone</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">Address</span>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-200">Bio (optional)</span>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => router.push('/admin/dashboard')} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
              {loading ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

