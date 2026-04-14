'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  getStoredToken,
  initializeTabSessionIsolation,
  setStoredAuth,
} from '@/lib/client-auth';
import { normalizeProfilePhotoUrl } from '@/lib/photo-url';

export default function CompleteProfile() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [photo, setPhoto] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    void initializeTabSessionIsolation().then(() => {
      const token = getStoredToken();
      if (!token) {
        router.push('/login');
      }
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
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
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ name, phone, address, bio, photo: normalizeProfilePhotoUrl(photo) }),
      });
      const data = await response.json();
      if (response.ok) {
        setStoredAuth(data.token || token || '', data.user);
        router.push('/user/dashboard');
      } else {
        alert(data.error);
      }
    } catch {
      alert('Error updating profile');
    }
    setLoading(false);
  };

  return (
    <div className="container-page py-16">
      <form onSubmit={handleSubmit} className="mx-auto max-w-md card p-8">
        <div className="text-center">
          <p className="badge mx-auto w-fit">WFRemote Profile</p>
          <h1 className="mt-4 text-3xl font-bold text-white">Complete Your Profile</h1>
        </div>
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-slate-200">Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
            required
          />
        </div>
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-slate-200">Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
          />
        </div>
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-slate-200">Address</label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
            rows={3}
          />
        </div>
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-slate-200">Bio (optional)</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
            rows={3}
            placeholder="Tell us a bit about yourself…"
          />
        </div>
        <div className="mb-6">
          <label className="mb-2 block text-sm font-semibold text-slate-200">Photo URL (optional)</label>
          <input
            type="url"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
          />
          <p className="mt-2 text-xs text-slate-400">
            Tip: You can paste a Google Drive share link like{' '}
            <span className="font-mono">https://drive.google.com/file/d/&lt;id&gt;/view</span> — we’ll convert it automatically.
          </p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Complete Profile'}
        </button>
      </form>
    </div>
  );
}
