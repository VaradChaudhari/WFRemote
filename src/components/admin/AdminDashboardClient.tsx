'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import {
  Building2,
  ChevronDown,
  FileText,
  Home,
  Pencil,
  Plus,
  Save,
  Shield,
  Trash2,
  Users,
} from 'lucide-react';
import type { SessionUser } from '@/lib/auth';
import {
  getStoredToken,
  getStoredUser,
  initializeTabSessionIsolation,
} from '@/lib/client-auth';
import { defaultSitePagesContent, type SitePagesContent } from '@/lib/site-pages-content';
import AppImageClient from '@/components/ui/AppImageClient';
import { getDisplayName } from '@/lib/display-name';

type AdminUserRecord = {
  _id: string;
  email: string;
  name?: string;
  role?: 'admin' | 'super-admin' | 'user';
  phone?: string;
  address?: string;
  createdAt?: string;
  isVerified?: boolean;
};

type Accommodation = {
  _id?: string;
  name: string;
  city: string;
  type: string;
  price: number;
  image: string;
  description: string;
  amenities: string[];
};

export type AdminTabKey = 'pages' | 'users' | 'accommodations';
type PageKey = keyof SitePagesContent;
type PageSectionRecord = Record<string, unknown>;
type PathPart = string | number;

const managedPageKeys = Object.keys(defaultSitePagesContent) as PageKey[];
const pageLabels: Record<PageKey, string> = {
  home: 'Home',
  about: 'About',
  explore: 'Explore',
  whyChooseUsPage: 'Why Choose Us',
  blogs: 'Blogs',
  contact: 'Contact',
};

const emptyAccommodation: Accommodation = {
  name: '',
  city: '',
  type: '',
  price: 0,
  image: '',
  description: '',
  amenities: [],
};

export default function AdminDashboardClient({
  initialTab = 'pages',
  initialPage = 'home',
}: {
  initialTab?: AdminTabKey;
  initialPage?: PageKey;
}) {
  const router = useRouter();
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTabKey>(initialTab);
  const [sitePagesContent, setSitePagesContent] = useState<SitePagesContent>(defaultSitePagesContent);
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [editingUser, setEditingUser] = useState<AdminUserRecord | null>(null);
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [selectedPage, setSelectedPage] = useState<PageKey>(initialPage);
  const [selectedSection, setSelectedSection] = useState<string>('hero');
  const [accommodationForm, setAccommodationForm] = useState<Accommodation>(emptyAccommodation);
  const [editingAccommodationId, setEditingAccommodationId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [showAdvancedJson, setShowAdvancedJson] = useState(false);

  const selectedPageContent = useMemo(
    () => sitePagesContent[selectedPage] as PageSectionRecord,
    [selectedPage, sitePagesContent]
  );
  const sections = useMemo(() => Object.keys(selectedPageContent), [selectedPageContent]);
  const selectedSectionValue = selectedPageContent[selectedSection];

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setSelectedPage(initialPage);
  }, [initialPage]);

  useEffect(() => {
    if (!sections.length) {
      return;
    }

    if (!sections.includes(selectedSection)) {
      setSelectedSection(sections[0] ?? '');
    }
  }, [sections, selectedSection]);

  useEffect(() => {
    void initializeTabSessionIsolation().then(() => {
      const parsedUser = getStoredUser<SessionUser>();
      if (!parsedUser) {
        router.push('/login');
        return;
      }

      if (parsedUser.role !== 'admin' && parsedUser.role !== 'super-admin') {
        router.push('/login');
        return;
      }

      setSessionUser(parsedUser);
      void loadAdminData();
    });
  }, [router]);

  async function loadAdminData() {
    setLoading(true);
    const token = getStoredToken();
    const authHeaders = token ? { Authorization: `Bearer ${token}` } : undefined;

    try {
      const [pageResponses, usersResponse, accommodationsResponse] = await Promise.all([
        Promise.all(
          managedPageKeys.map(async (key) => {
            const response = await fetch(`/api/admin/site-content/${key}`, {
              headers: authHeaders,
            });
            const data = await response.json();
            return { key, response, data };
          })
        ),
        fetch('/api/admin/users', {
          headers: authHeaders,
        }),
        fetch('/api/admin/accommodations', {
          headers: authHeaders,
        }),
      ]);

      const usersData = await usersResponse.json();
      const accommodationsData = await accommodationsResponse.json();

      const nextPagesContent = { ...defaultSitePagesContent };
      pageResponses.forEach(({ key, response, data }) => {
        if (response.ok && data.content) {
          nextPagesContent[key] = data.content;
        }
      });
      setSitePagesContent(nextPagesContent);

      if (usersResponse.ok && usersData.users) {
        setUsers(usersData.users);
      }

      if (accommodationsResponse.ok && accommodationsData.accommodations) {
        setAccommodations(accommodationsData.accommodations);
      }
    } finally {
      setLoading(false);
    }
  }

  function updateSelectedSectionValue(path: PathPart[], value: unknown) {
    setSitePagesContent((current) => ({
      ...current,
      [selectedPage]: {
        ...(current[selectedPage] as PageSectionRecord),
        [selectedSection]: setValueAtPath(selectedPageContent[selectedSection], path, value),
      },
    }));
  }

  function addArrayItem(path: PathPart[]) {
    const arrayValue = getValueAtPath(selectedSectionValue, path);
    if (!Array.isArray(arrayValue)) {
      return;
    }

    const template = arrayValue[0];
    const newItem = createEmptyValue(template);

    setSitePagesContent((current) => ({
      ...current,
      [selectedPage]: {
        ...(current[selectedPage] as PageSectionRecord),
        [selectedSection]: setValueAtPath(selectedPageContent[selectedSection], path, [
          ...arrayValue,
          newItem,
        ]),
      },
    }));
  }

  function removeArrayItem(path: PathPart[], index: number) {
    const arrayValue = getValueAtPath(selectedSectionValue, path);
    if (!Array.isArray(arrayValue)) {
      return;
    }

    setSitePagesContent((current) => ({
      ...current,
      [selectedPage]: {
        ...(current[selectedPage] as PageSectionRecord),
        [selectedSection]: setValueAtPath(
          selectedPageContent[selectedSection],
          path,
          arrayValue.filter((_, itemIndex) => itemIndex !== index)
        ),
      },
    }));
  }

  async function saveSelectedSection() {
    const token = getStoredToken();

    const nextContent = {
      ...selectedPageContent,
      [selectedSection]: selectedSectionValue,
    };

    const response = await fetch(`/api/admin/site-content/${selectedPage}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ content: nextContent }),
    });

    const data = await response.json();
    if (!response.ok) {
      setStatusMessage(data.error || 'Unable to save content');
      return;
    }

    setSitePagesContent((current) => ({
      ...current,
      [selectedPage]: data.content,
    }));
    setStatusMessage(`Saved ${pageLabels[selectedPage]} / ${formatLabel(selectedSection)} successfully.`);
  }

  function resetSelectedSection() {
    const defaultPageContent = defaultSitePagesContent[selectedPage] as PageSectionRecord;

    setSitePagesContent((current) => ({
      ...current,
      [selectedPage]: {
        ...(current[selectedPage] as PageSectionRecord),
        [selectedSection]: cloneValue(defaultPageContent[selectedSection]),
      },
    }));
    setStatusMessage(`Reset ${pageLabels[selectedPage]} / ${formatLabel(selectedSection)} back to defaults.`);
  }

  async function removeUser(id: string) {
    const token = getStoredToken();
    const response = await fetch(`/api/admin/users/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (response.ok) {
      setUsers((current) => current.filter((user) => user._id !== id));
      setStatusMessage('User account removed.');
    }
  }

  async function saveUserEdits() {
    if (!editingUser) {
      return;
    }

    const token = getStoredToken();
    const response = await fetch(`/api/admin/users/${editingUser._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        name: editingUser.name,
        phone: editingUser.phone,
        address: editingUser.address,
        isVerified: editingUser.isVerified,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      setStatusMessage(data.error || 'Unable to update user.');
      return;
    }

    setUsers((current) =>
      current.map((user) => (user._id === editingUser._id ? { ...user, ...data.user } : user))
    );
    setEditingUser(null);
    setStatusMessage('User account updated.');
  }

  async function saveAccommodation() {
    const token = getStoredToken();
    const payload = {
      ...accommodationForm,
      price: Number(accommodationForm.price),
    };

    const response = await fetch(
      editingAccommodationId ? `/api/admin/accommodations/${editingAccommodationId}` : '/api/admin/accommodations',
      {
        method: editingAccommodationId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      setStatusMessage(data.error || 'Unable to save accommodation.');
      return;
    }

    setAccommodationForm(emptyAccommodation);
    setEditingAccommodationId(null);
    setStatusMessage(editingAccommodationId ? 'Accommodation updated.' : 'Accommodation created.');
    await loadAdminData();
  }

  async function deleteAccommodation(id?: string) {
    if (!id) {
      return;
    }

    const token = getStoredToken();
    const response = await fetch(`/api/admin/accommodations/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (response.ok) {
      setAccommodations((current) => current.filter((item) => item._id !== id));
      setStatusMessage('Accommodation removed.');
    }
  }

  function startEditAccommodation(accommodation: Accommodation) {
    setAccommodationForm(accommodation);
    setEditingAccommodationId(accommodation._id ?? null);
    setActiveTab('accommodations');
  }

  if (!sessionUser) {
    return null;
  }

  return (
    <main>
      <div className="mb-10 card overflow-hidden">
        <div className="px-6 py-10 sm:px-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.25),transparent_60%),radial-gradient(circle_at_bottom,rgba(251,146,60,0.18),transparent_55%)]">
          <p className="badge w-fit">
            <Shield className="h-4 w-4 text-[color:var(--secondary)]" />
            Admin Panel
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Manage pages, users, and packages
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            Logged in as {getDisplayName(sessionUser)}. Edit site content (CMS), manage users, and update accommodations.
          </p>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <StatCard icon={<FileText className="h-6 w-6 text-[color:var(--primary)]" />} label="CMS pages" value={managedPageKeys.length.toString()} />
        <StatCard icon={<Users className="h-6 w-6 text-[color:var(--secondary)]" />} label="Registered users" value={users.length.toString()} />
        <StatCard icon={<Building2 className="h-6 w-6 text-emerald-300" />} label="Packages / stays" value={accommodations.length.toString()} />
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <TabButton active={activeTab === 'pages'} onClick={() => setActiveTab('pages')} label="Pages CMS" />
        <TabButton active={activeTab === 'users'} onClick={() => setActiveTab('users')} label="Users" />
        <TabButton active={activeTab === 'accommodations'} onClick={() => setActiveTab('accommodations')} label="Jobs / Packages" />
      </div>

      {statusMessage && (
        <div className="mb-6 card px-5 py-4 text-sm text-slate-200">
          {statusMessage}
        </div>
      )}

      {loading ? (
        <div className="card p-10 text-center text-slate-200">Loading admin data...</div>
      ) : null}

      {!loading && activeTab === 'pages' && (
        <section className="grid gap-6 xl:grid-cols-[300px_1fr]">
          <div className="card p-5">
            <h2 className="mb-4 text-lg font-semibold text-white">Pages</h2>
            <div className="mb-6 grid gap-2">
              {managedPageKeys.map((pageKey) => (
                <button
                  key={pageKey}
                  type="button"
                  onClick={() => setSelectedPage(pageKey)}
                  className={[
                    'w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold transition',
                    selectedPage === pageKey ? 'bg-white/10 text-white' : 'bg-white/5 text-slate-200 hover:bg-white/8',
                  ].join(' ')}
                >
                  {pageLabels[pageKey]}
                </button>
              ))}
            </div>

            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              <Home className="h-4 w-4" />
              Sections
            </div>
            <div className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section}
                  type="button"
                  onClick={() => setSelectedSection(section)}
                  className={[
                    'w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold capitalize transition',
                    selectedSection === section ? 'bg-white/10 text-white' : 'bg-white/5 text-slate-200 hover:bg-white/8',
                  ].join(' ')}
                >
                  {formatLabel(section)}
                </button>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Editor</p>
                <h2 className="mt-1 text-xl font-semibold text-white">
                  {pageLabels[selectedPage]} / {formatLabel(selectedSection)}
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Update content safely without touching code. Arrays support add/remove.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={resetSelectedSection} className="btn-secondary">
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setShowAdvancedJson((current) => !current)}
                  className="btn-secondary"
                >
                  <ChevronDown className={`h-4 w-4 transition ${showAdvancedJson ? 'rotate-180' : ''}`} />
                  Advanced
                </button>
                <button type="button" onClick={saveSelectedSection} className="btn-primary">
                  <Save className="h-4 w-4" />
                  Save
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <SectionFormEditor
                value={selectedSectionValue}
                path={[]}
                onChange={updateSelectedSectionValue}
                onAddArrayItem={addArrayItem}
                onRemoveArrayItem={removeArrayItem}
              />
            </div>

            {showAdvancedJson && (
              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950 p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  JSON Preview
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-6 text-emerald-100">
                  {JSON.stringify(selectedSectionValue, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </section>
      )}

      {!loading && activeTab === 'users' && (
        <section className="card p-6">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">User management</p>
            <h2 className="mt-1 text-xl font-semibold text-white">Registered users</h2>
          </div>

          {editingUser ? (
            <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Editing user
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{editingUser.email}</h3>
                </div>
                <button type="button" onClick={() => setEditingUser(null)} className="btn-secondary">
                  Cancel
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <InputField
                  label="Name"
                  value={editingUser.name || ''}
                  onChange={(value) => setEditingUser((current) => (current ? { ...current, name: value } : current))}
                />
                <InputField
                  label="Phone"
                  value={editingUser.phone || ''}
                  onChange={(value) => setEditingUser((current) => (current ? { ...current, phone: value } : current))}
                />
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-[1fr_auto]">
                <InputField
                  label="Address"
                  value={editingUser.address || ''}
                  onChange={(value) => setEditingUser((current) => (current ? { ...current, address: value } : current))}
                />
                <label className="flex items-end gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={Boolean(editingUser.isVerified)}
                    onChange={(event) =>
                      setEditingUser((current) =>
                        current ? { ...current, isVerified: event.target.checked } : current
                      )
                    }
                  />
                  Verified
                </label>
              </div>

              <button type="button" onClick={saveUserEdits} className="btn-primary mt-5">
                <Save className="h-4 w-4" />
                Save user changes
              </button>
            </div>
          ) : null}

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="pb-3 pr-4 font-semibold">Email</th>
                  <th className="pb-3 pr-4 font-semibold">Name</th>
                  <th className="pb-3 pr-4 font-semibold">Phone</th>
                  <th className="pb-3 pr-4 font-semibold">Address</th>
                  <th className="pb-3 pr-4 font-semibold">Verified</th>
                  <th className="pb-3 pr-4 font-semibold">Created</th>
                  <th className="pb-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b border-white/5 align-top">
                    <td className="py-4 pr-4 font-medium text-white">{user.email}</td>
                    <td className="py-4 pr-4 text-slate-300">{user.name || '-'}</td>
                    <td className="py-4 pr-4 text-slate-300">{user.phone || '-'}</td>
                    <td className="py-4 pr-4 text-slate-300">{user.address || '-'}</td>
                    <td className="py-4 pr-4 text-slate-300">{user.isVerified ? 'Yes' : 'No'}</td>
                    <td className="py-4 pr-4 text-slate-300">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}
                    </td>
                    <td className="py-4">
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setEditingUser(user)}
                          className="btn-secondary rounded-xl px-3 py-2 text-xs"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => removeUser(user._id)}
                          className="btn-secondary rounded-xl px-3 py-2 text-xs text-red-200 hover:text-red-100"
                        >
                          <Trash2 className="h-4 w-4" />
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {!loading && activeTab === 'accommodations' && (
        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="card p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Packages</p>
                <h2 className="mt-1 text-xl font-semibold text-white">
                  {editingAccommodationId ? 'Edit entry' : 'Create entry'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAccommodationForm(emptyAccommodation);
                  setEditingAccommodationId(null);
                }}
                className="btn-secondary"
              >
                Clear
              </button>
            </div>

            <div className="space-y-5">
              <InputField label="Name" value={accommodationForm.name} onChange={(value) => setAccommodationForm((c) => ({ ...c, name: value }))} />
              <div className="grid gap-5 sm:grid-cols-2">
                <InputField label="City" value={accommodationForm.city} onChange={(value) => setAccommodationForm((c) => ({ ...c, city: value }))} />
                <InputField label="Type" value={accommodationForm.type} onChange={(value) => setAccommodationForm((c) => ({ ...c, type: value }))} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <InputField label="Price" type="number" value={String(accommodationForm.price || '')} onChange={(value) => setAccommodationForm((c) => ({ ...c, price: Number(value) }))} />
                <InputField label="Image URL" value={accommodationForm.image} onChange={(value) => setAccommodationForm((c) => ({ ...c, image: value }))} />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Image preview</p>
                <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  <div className="relative aspect-[16/9]">
                    <AppImageClient
                      src={accommodationForm.image}
                      alt={accommodationForm.name ? `${accommodationForm.name} preview` : 'Accommodation preview'}
                      fill
                      sizes="(min-width: 1280px) 520px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <TextAreaField label="Description" value={accommodationForm.description} onChange={(value) => setAccommodationForm((c) => ({ ...c, description: value }))} />
              <InputField
                label="Amenities"
                value={accommodationForm.amenities.join(', ')}
                onChange={(value) =>
                  setAccommodationForm((current) => ({
                    ...current,
                    amenities: value
                      .split(',')
                      .map((item) => item.trim())
                      .filter(Boolean),
                  }))
                }
              />
              <button type="button" onClick={saveAccommodation} className="btn-primary w-full">
                {editingAccommodationId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {editingAccommodationId ? 'Update' : 'Create'}
              </button>
            </div>
          </div>

          <div className="card p-6">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Saved entries</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Manage packages / stays</h2>
            </div>

            <div className="space-y-4">
              {accommodations.map((accommodation) => (
                <div key={accommodation._id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{accommodation.name}</h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {accommodation.city} · {accommodation.type} · Rs. {accommodation.price}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{accommodation.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {accommodation.amenities.map((amenity) => (
                          <span key={amenity} className="badge">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => startEditAccommodation(accommodation)} className="btn-secondary rounded-xl px-3 py-2 text-xs">
                        <Pencil className="h-4 w-4" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteAccommodation(accommodation._id)}
                        className="btn-secondary rounded-xl px-3 py-2 text-xs text-red-200 hover:text-red-100"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {!accommodations.length && (
                <div className="rounded-2xl border border-dashed border-white/15 px-4 py-10 text-center text-slate-400">
                  No entries created yet.
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function SectionFormEditor({
  value,
  path,
  onChange,
  onAddArrayItem,
  onRemoveArrayItem,
}: {
  value: unknown;
  path: PathPart[];
  onChange: (path: PathPart[], value: unknown) => void;
  onAddArrayItem: (path: PathPart[]) => void;
  onRemoveArrayItem: (path: PathPart[], index: number) => void;
}) {
  if (Array.isArray(value)) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            {path.length ? formatLabel(String(path[path.length - 1])) : 'Items'}
          </h3>
          <button type="button" onClick={() => onAddArrayItem(path)} className="btn-primary rounded-xl px-3 py-2 text-xs">
            <Plus className="h-4 w-4" />
            Add Item
          </button>
        </div>

        {value.map((item, index) => (
          <div key={`${path.join('.')}-${index}`} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Item {index + 1}</p>
              <button
                type="button"
                onClick={() => onRemoveArrayItem(path, index)}
                className="btn-secondary rounded-xl px-3 py-2 text-xs text-red-200 hover:text-red-100"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            </div>
            <SectionFormEditor
              value={item}
              path={[...path, index]}
              onChange={onChange}
              onAddArrayItem={onAddArrayItem}
              onRemoveArrayItem={onRemoveArrayItem}
            />
          </div>
        ))}

        {value.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 px-4 py-8 text-center text-sm text-slate-400">
            No items yet. Click Add Item to create one.
          </div>
        )}
      </div>
    );
  }

  if (isPlainObject(value)) {
    return (
      <div className="space-y-5">
        {Object.entries(value).map(([key, nestedValue]) => (
          <div key={`${path.join('.')}-${key}`}>
            <label className="mb-2 block text-sm font-semibold text-white">{formatLabel(key)}</label>
            <SectionFormEditor
              value={nestedValue}
              path={[...path, key]}
              onChange={onChange}
              onAddArrayItem={onAddArrayItem}
              onRemoveArrayItem={onRemoveArrayItem}
            />
          </div>
        ))}
      </div>
    );
  }

  if (typeof value === 'number') {
    return (
      <input
        type="number"
        value={value}
        onChange={(event) => onChange(path, Number(event.target.value))}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-white/20 focus:ring-4 focus:ring-indigo-500/20"
      />
    );
  }

  if (typeof value === 'boolean') {
    return (
      <label className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
        <input type="checkbox" checked={value} onChange={(event) => onChange(path, event.target.checked)} />
        Enabled
      </label>
    );
  }

  const stringValue = String(value ?? '');
  const shouldUseTextarea =
    stringValue.length > 90 ||
    stringValue.includes('\n') ||
    /subtitle|description|excerpt|content|details|privacy|placeholder/i.test(String(path[path.length - 1] ?? ''));

  if (shouldUseTextarea) {
    return (
      <textarea
        rows={4}
        value={stringValue}
        onChange={(event) => onChange(path, event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-white/20 focus:ring-4 focus:ring-indigo-500/20"
      />
    );
  }

  return (
    <input
      type="text"
      value={stringValue}
      onChange={(event) => onChange(path, event.target.value)}
      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-white/20 focus:ring-4 focus:ring-indigo-500/20"
    />
  );
}

function setValueAtPath(target: unknown, path: PathPart[], value: unknown): unknown {
  if (!path.length) {
    return value;
  }

  const [head, ...rest] = path;

  if (Array.isArray(target)) {
    return target.map((item, index) => (index === Number(head) ? setValueAtPath(item, rest, value) : item));
  }

  if (isPlainObject(target)) {
    return {
      ...target,
      [head]: setValueAtPath((target as Record<string, unknown>)[String(head)], rest, value),
    };
  }

  return target;
}

function getValueAtPath(target: unknown, path: PathPart[]): unknown {
  return path.reduce<unknown>((current, part) => {
    if (Array.isArray(current)) {
      return current[Number(part)];
    }

    if (isPlainObject(current)) {
      return current[String(part)];
    }

    return undefined;
  }, target);
}

function createEmptyValue(template: unknown): unknown {
  if (Array.isArray(template)) {
    return [];
  }

  if (typeof template === 'number') {
    return 0;
  }

  if (typeof template === 'boolean') {
    return false;
  }

  if (isPlainObject(template)) {
    return Object.fromEntries(Object.entries(template).map(([key, value]) => [key, createEmptyValue(value)]));
  }

  return '';
}

function cloneValue<T>(value: T): T {
  if (typeof globalThis.structuredClone === 'function') {
    return globalThis.structuredClone(value);
  }

  return JSON.parse(JSON.stringify(value)) as T;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function formatLabel(value: string) {
  return value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function StatCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="card p-6">
      <div className="mb-4 inline-flex rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">{icon}</div>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-white">{value}</p>
    </div>
  );
}

function TabButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={active ? 'btn-primary' : 'btn-secondary'}
    >
      {label}
    </button>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-white">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-white/20 focus:ring-4 focus:ring-indigo-500/20"
      />
    </div>
  );
}

function TextAreaField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-white">{label}</label>
      <textarea
        rows={5}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-white/20 focus:ring-4 focus:ring-indigo-500/20"
      />
    </div>
  );
}
