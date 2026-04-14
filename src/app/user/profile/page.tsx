'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  getStoredToken,
  getStoredUser,
  initializeTabSessionIsolation,
  setStoredAuth,
} from '@/lib/client-auth';
import { normalizeProfilePhotoUrl } from '@/lib/photo-url';
import AppImageClient from '@/components/ui/AppImageClient';

type User = {
  email?: string;
  name?: string;
  role?: 'admin' | 'super-admin' | 'user';
  phone?: string;
  address?: string;
  photo?: string;
  bio?: string;
};

export default function UserProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');

  const normalizedPhotoPreview = useMemo(() => normalizeProfilePhotoUrl(photo), [photo]);

  useEffect(() => {
    void initializeTabSessionIsolation().then(() => {
      const token = getStoredToken();
      const user = getStoredUser<User>();

      if (!token || !user) {
        router.push('/login');
        return;
      }

      if (user.role === 'admin' || user.role === 'super-admin') {
        router.push('/admin/dashboard');
        return;
      }

      setName(user.name || '');
      setPhone(user.phone || '');
      setAddress(user.address || '');
      setBio(user.bio || '');
      setPhoto(user.photo || '');
      setInitializing(false);
    });
  }, [router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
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
          photo: normalizeProfilePhotoUrl(photo),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        alert([data.error, data.details].filter(Boolean).join('\n') || 'Unable to update profile');
        return;
      }

      setStoredAuth(data.token || token, data.user);
      router.push('/user/dashboard');
    } catch {
      alert('Unable to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (initializing) {
    return <div className="container-page py-16 text-slate-200">Loading...</div>;
  }

  return (
    <div className="container-page py-16">
      <form onSubmit={handleSave} className="mx-auto max-w-xl card p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="badge w-fit">WFRemote Profile</p>
            <h1 className="mt-4 text-3xl font-bold text-white">Edit Profile</h1>
            <p className="mt-3 text-sm text-slate-300">
              Update your bio and profile photo. For Google Drive links, set sharing to “Anyone with the link can view”.
            </p>
          </div>
          <button type="button" onClick={() => router.push('/user/dashboard')} className="btn-secondary">
            Back
          </button>
        </div>

        <div className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-200">Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
              required
              autoComplete="name"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                autoComplete="tel"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                autoComplete="street-address"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-200">Bio (optional)</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
              rows={4}
              placeholder="Tell us a bit about yourself…"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-200">Photo URL (optional)</label>
            <input
              type="url"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
              placeholder="https://drive.google.com/file/d/<id>/view?..."
              autoComplete="url"
            />
            {normalizedPhotoPreview ? (
              <div className="mt-4 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="h-16 w-16 overflow-hidden rounded-full border border-white/10">
                  <AppImageClient
                    src={normalizedPhotoPreview}
                    alt="Profile preview"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">Preview</p>
                  <p className="mt-1 break-words text-xs text-slate-300">{normalizedPhotoPreview}</p>
                </div>
              </div>
            ) : null}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

