'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Pencil, Plus, Save, Shield, Trash2, X } from 'lucide-react';
import { getStoredToken, getStoredUser, initializeTabSessionIsolation } from '@/lib/client-auth';
import { getDisplayLoginId } from '@/lib/display-name';

type AdminRecord = {
  _id: string;
  email: string;
  username?: string;
  name?: string;
  role?: 'admin' | 'super-admin';
  isVerified?: boolean;
  createdAt?: string;
  adminPasswordPreview?: string;
};

const emptyAdminForm = {
  email: '',
  username: '',
  name: '',
  password: '',
  isVerified: true,
};

export default function AdminUsersManagementClient() {
  const router = useRouter();
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  const [admins, setAdmins] = useState<AdminRecord[]>([]);
  const [form, setForm] = useState(emptyAdminForm);
  const [editingAdminId, setEditingAdminId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const initialize = async () => {
      await initializeTabSessionIsolation();
      const parsedUser = getStoredUser<{ email?: string; role?: string }>();
      const token = getStoredToken();

      if (!parsedUser || !token) {
        router.push('/login');
        return;
      }

      try {
        if (parsedUser.role !== 'super-admin') {
          router.push('/admin/dashboard');
          return;
        }

        const response = await fetch('/api/admin/admin-users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (!response.ok) {
          if (!cancelled) {
            setStatusMessage(data.error || 'Unable to load admin users.');
            setLoading(false);
          }
          return;
        }

        if (!cancelled) {
          setCurrentUserEmail(getDisplayLoginId(parsedUser));
          setAdmins(data.admins);
          setLoading(false);
        }
      } catch {
        router.push('/login');
      }
    };

    void initialize();

    return () => {
      cancelled = true;
    };
  }, [router]);

  async function handleSubmit() {
    const token = getStoredToken();
    const endpoint = editingAdminId
      ? `/api/admin/admin-users/${editingAdminId}`
      : '/api/admin/admin-users';
    const method = editingAdminId ? 'PUT' : 'POST';

    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.log('[admin-users] submit', { endpoint, method, payload: form });
    }

    const response = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(form),
    });
    const data = await response.json();

    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.log('[admin-users] response', { ok: response.ok, data });
    }

    if (!response.ok) {
      setStatusMessage(data.error || 'Unable to save admin user.');
      return;
    }

    if (editingAdminId) {
      setAdmins((current) =>
        current.map((admin) => (admin._id === editingAdminId ? data.admin : admin))
      );
      setStatusMessage('Admin updated successfully.');
    } else {
      setAdmins((current) => [data.admin, ...current]);
      setStatusMessage('Admin created successfully.');
    }

    setForm(emptyAdminForm);
    setEditingAdminId(null);
  }

  async function removeAdmin(id: string) {
    const token = getStoredToken();
    const response = await fetch(`/api/admin/admin-users/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    const data = await response.json();

    if (!response.ok) {
      setStatusMessage(data.error || 'Unable to remove admin.');
      return;
    }

    setAdmins((current) => current.filter((admin) => admin._id !== id));
    setStatusMessage('Admin removed successfully.');
  }

  function startEditing(admin: AdminRecord) {
    setEditingAdminId(admin._id);
    setForm({
      email: admin.email,
      username: admin.username || '',
      name: admin.name || '',
      password: '',
      isVerified: admin.isVerified ?? true,
    });
  }

  if (loading) {
    return <div className="card p-8 text-sm text-slate-300">Loading admin management...</div>;
  }

  if (!currentUserEmail) {
    return null;
  }

  return (
    <main>
      <div className="mb-10 card overflow-hidden">
        <div className="px-6 py-10 sm:px-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.25),transparent_60%),radial-gradient(circle_at_bottom,rgba(251,146,60,0.18),transparent_55%)]">
          <p className="badge w-fit">
            <Shield className="h-4 w-4 text-[color:var(--secondary)]" />
            Super Admin
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Admin Users Management
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            Only {currentUserEmail} can create, edit, delete, and view sub-admin passwords.
          </p>
        </div>
      </div>

      {statusMessage ? (
        <div className="mb-6 card px-5 py-4 text-sm text-slate-200">{statusMessage}</div>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="card p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                {editingAdminId ? 'Edit admin' : 'Create admin'}
              </p>
              <h2 className="mt-1 text-xl font-semibold text-white">
                {editingAdminId ? 'Update admin account' : 'Add a new sub-admin'}
              </h2>
            </div>
            {editingAdminId ? (
              <button
                type="button"
                onClick={() => {
                  setEditingAdminId(null);
                  setForm(emptyAdminForm);
                }}
                className="btn-secondary"
              >
                <X className="h-4 w-4" />
                Cancel
              </button>
            ) : null}
          </div>

          <div className="space-y-5">
            <InputField
              label="Admin email"
              value={form.email ?? ''}
              onChange={(value) => setForm((current) => ({ ...current, email: value }))}
            />
            <InputField
              label="Admin username (used for login)"
              value={form.username ?? ''}
              onChange={(value) => setForm((current) => ({ ...current, username: value }))}
            />
            <InputField
              label="Admin name"
              value={form.name ?? ''}
              onChange={(value) => setForm((current) => ({ ...current, name: value }))}
            />
            <InputField
              label={editingAdminId ? 'New password (optional)' : 'Temporary password'}
              type="password"
              value={form.password ?? ''}
              onChange={(value) => setForm((current) => ({ ...current, password: value }))}
            />
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-200">
              <input
                type="checkbox"
                checked={form.isVerified}
                onChange={(event) =>
                  setForm((current) => ({ ...current, isVerified: event.target.checked }))
                }
              />
              Verified and ready to sign in
            </label>
            <button type="button" onClick={handleSubmit} className="btn-primary w-full">
              {editingAdminId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingAdminId ? 'Save admin changes' : 'Create admin'}
            </button>
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Admin directory
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">All admins</h2>
          </div>

          <div className="space-y-4">
            {admins.map((admin) => (
              <div key={admin._id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">
                        {admin.name || admin.email}
                      </h3>
                      <span className="badge">
                        {admin.role === 'super-admin' ? 'Super Admin' : 'Admin'}
                      </span>
                    </div>
                    {admin.username ? (
                      <p className="mt-2 text-sm font-semibold text-emerald-200">{admin.username}</p>
                    ) : null}
                    <p className="mt-2 text-sm text-slate-300">{admin.email}</p>
                    <p className="mt-2 text-sm text-slate-300">
                      Status: {admin.isVerified ? 'Verified' : 'Pending verification'}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      Visible password: {admin.adminPasswordPreview || 'Not available'}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Created:{' '}
                      {admin.createdAt ? new Date(admin.createdAt).toLocaleDateString() : '-'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => startEditing(admin)}
                      className="btn-secondary rounded-xl px-3 py-2 text-xs"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </button>
                    {admin.role !== 'super-admin' ? (
                      <button
                        type="button"
                        onClick={() => removeAdmin(admin._id)}
                        className="btn-secondary rounded-xl px-3 py-2 text-xs text-red-200 hover:text-red-100"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function InputField({
  label,
  type = 'text',
  value,
  onChange,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-200">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-white/25"
      />
    </label>
  );
}
