'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { type BlogPost } from '@/data/content';
import { defaultSitePagesContent, type BlogsPageContent } from '@/lib/site-pages-content';
import AppImageClient from '@/components/ui/AppImageClient';
import { getStoredUser } from '@/lib/client-auth';

type User = {
  name?: string;
};

type BlogFormState = {
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
};

const emptyForm: BlogFormState = {
  title: '',
  category: 'Guide',
  excerpt: '',
  content: '',
  image: '/blog-cities.svg',
};

const storageKey = 'wfremote-custom-blogs';

export default function Blogs() {
  const [content, setContent] = useState<BlogsPageContent>(defaultSitePagesContent.blogs);
  // Important: keep the first render deterministic for SSR hydration.
  // Load client-only storage values after mount in an effect.
  const [user, setUser] = useState<User | null>(null);
  const [customPosts, setCustomPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedPostId, setSelectedPostId] = useState<string>(
    defaultSitePagesContent.blogs.defaults.posts[0]?.id ?? ''
  );
  const [formState, setFormState] = useState<BlogFormState>(emptyForm);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await fetch('/api/site-content/blogs');
        const data = await response.json();

        if (response.ok && data.content) {
          setContent(data.content);
        }
      } catch {
        // Keep the bundled defaults if CMS content is unavailable.
      }
    };

    const hydrateClientState = () => {
      setUser(readStoredUser());
      setCustomPosts(readStoredPosts());
    };

    void loadContent();
    hydrateClientState();
    window.addEventListener('auth-change', hydrateClientState);
    window.addEventListener('storage', hydrateClientState);

    return () => {
      window.removeEventListener('auth-change', hydrateClientState);
      window.removeEventListener('storage', hydrateClientState);
    };
  }, []);

  const allPosts = [...customPosts, ...content.defaults.posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const categories = ['All', ...new Set(allPosts.map((post) => post.category))];

  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const needle = search.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(needle) ||
      post.excerpt.toLowerCase().includes(needle) ||
      post.author.toLowerCase().includes(needle);

    return matchesCategory && matchesSearch;
  });

  const selectedPost =
    filteredPosts.find((post) => post.id === selectedPostId) ?? filteredPosts[0] ?? null;

  const handlePublish = (event: React.FormEvent) => {
    event.preventDefault();

    if (!user) {
      return;
    }

    const title = formState.title.trim();
    const excerpt = formState.excerpt.trim();
    const content = formState.content.trim();

    if (!title || !excerpt || !content) {
      alert('Please fill in the title, excerpt, and content before publishing.');
      return;
    }

    const now = new Date();
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newPost: BlogPost = {
      id: `custom-${now.getTime()}`,
      slug,
      title,
      category: formState.category,
      date: now.toISOString(),
      image: formState.image.trim() || '/blog-cities.svg',
      excerpt,
      content,
      author: user.name?.trim() || 'WFRemote User',
    };

    const updatedPosts = [newPost, ...customPosts];
    setCustomPosts(updatedPosts);
    localStorage.setItem(storageKey, JSON.stringify(updatedPosts));
    setSelectedPostId(newPost.id);
    setFormState(emptyForm);
  };

  return (
    <main className="bg-[linear-gradient(180deg,#f7fbff_0%,#ffffff_28%,#fff8f0_100%)] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="mb-10 rounded-[2rem] bg-gray-900 px-6 py-12 text-white shadow-xl sm:px-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">
            {content.hero.badge}
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            {content.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
            {content.hero.subtitle}
          </p>
        </section>

        <section className="mb-8 grid gap-4 rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm lg:grid-cols-[1.2fr_0.8fr_0.7fr]">
          <div>
            <label htmlFor="blogSearch" className="mb-2 block text-sm font-semibold text-gray-800">
              {content.filters.searchLabel}
            </label>
            <input
              id="blogSearch"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={content.filters.searchPlaceholder}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div>
            <label htmlFor="category" className="mb-2 block text-sm font-semibold text-gray-800">
              {content.filters.categoryLabel}
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl bg-blue-50 px-5 py-4">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              {content.filters.availableNowLabel}
            </p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{filteredPosts.length}</p>
            <p className="mt-1 text-sm text-gray-600">
              {content.filters.availableNowSubtitle}
            </p>
          </div>
        </section>

        <section className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            {selectedPost && (
              <article className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm">
                <div className="relative h-72">
                  <AppImageClient
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    fill
                    sizes="(min-width: 1280px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-900">
                      {selectedPost.category}
                    </span>
                    <h2 className="mt-4 text-3xl font-bold text-white">{selectedPost.title}</h2>
                    <p className="mt-2 text-sm text-white/85">
                      By {selectedPost.author} on {formatDisplayDate(selectedPost.date)}
                    </p>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-lg leading-8 text-gray-700">{selectedPost.excerpt}</p>
                  <div className="mt-6 rounded-2xl bg-gray-50 p-6 text-base leading-8 text-gray-600">
                    {selectedPost.content}
                  </div>
                </div>
              </article>
            )}

            {!selectedPost && (
              <article className="rounded-[2rem] border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900">{content.defaults.emptyTitle}</h2>
                <p className="mt-3 text-gray-600">{content.defaults.emptySubtitle}</p>
              </article>
            )}

            <section className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
                    {content.composer.badge}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-gray-900">
                    {content.composer.title}
                  </h3>
                </div>
              </div>

              {user ? (
                <form className="space-y-5" onSubmit={handlePublish}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="title" className="mb-2 block text-sm font-semibold text-gray-800">
                        {content.composer.titleLabel}
                      </label>
                      <input
                        id="title"
                        value={formState.title}
                        onChange={(event) =>
                          setFormState((current) => ({ ...current, title: event.target.value }))
                        }
                        className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                        placeholder="Write a strong title"
                      />
                    </div>
                    <div>
                      <label htmlFor="blogCategory" className="mb-2 block text-sm font-semibold text-gray-800">
                        {content.composer.categoryLabel}
                      </label>
                      <select
                        id="blogCategory"
                        value={formState.category}
                        onChange={(event) =>
                          setFormState((current) => ({ ...current, category: event.target.value }))
                        }
                        className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                      >
                        <option>Guide</option>
                        <option>Tips</option>
                        <option>Destinations</option>
                        <option>Resources</option>
                        <option>Business</option>
                        <option>Tech</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="excerpt" className="mb-2 block text-sm font-semibold text-gray-800">
                      {content.composer.excerptLabel}
                    </label>
                    <textarea
                      id="excerpt"
                      rows={3}
                      value={formState.excerpt}
                      onChange={(event) =>
                        setFormState((current) => ({ ...current, excerpt: event.target.value }))
                      }
                      className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                      placeholder="Write a short summary for readers"
                    />
                  </div>

                  <div>
                    <label htmlFor="content" className="mb-2 block text-sm font-semibold text-gray-800">
                      {content.composer.contentLabel}
                    </label>
                    <textarea
                      id="content"
                      rows={7}
                      value={formState.content}
                      onChange={(event) =>
                        setFormState((current) => ({ ...current, content: event.target.value }))
                      }
                      className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                      placeholder="Share your experience, lessons, or destination story"
                    />
                  </div>

                  <div>
                    <label htmlFor="image" className="mb-2 block text-sm font-semibold text-gray-800">
                      {content.composer.imageLabel}
                    </label>
                    <input
                      id="image"
                      value={formState.image}
                      onChange={(event) =>
                        setFormState((current) => ({ ...current, image: event.target.value }))
                      }
                      placeholder="Paste an image URL or local image path"
                      className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                      Publishing as {user.name?.trim() || 'WFRemote User'}
                    </p>
                    <button
                      type="submit"
                      className="btn-primary"
                    >
                      {content.composer.publishLabel}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="rounded-2xl bg-gray-50 p-6">
                  <h4 className="text-xl font-semibold text-gray-900">
                    {content.composer.loggedOutTitle}
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {content.composer.loggedOutSubtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/login"
                      className="btn-primary"
                    >
                      {content.composer.loginButton}
                    </Link>
                    <Link
                      href="/register"
                      className="btn-secondary border-gray-200 text-gray-700 hover:bg-gray-50"
                    >
                      {content.composer.registerButton}
                    </Link>
                  </div>
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-4">
            {filteredPosts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setSelectedPostId(post.id)}
                className={`w-full overflow-hidden rounded-[2rem] border text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                  selectedPost?.id === post.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="relative h-48">
                  <AppImageClient
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1280px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-600 shadow-sm">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">{formatDisplayDate(post.date)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{post.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{post.excerpt}</p>
                  <p className="mt-4 text-sm font-semibold text-orange-600">By {post.author}</p>
                </div>
              </button>
            ))}
          </aside>
        </section>
      </div>
    </main>
  );
}

function formatDisplayDate(dateString: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString));
}

function readStoredUser(): User | null {
  if (typeof window === 'undefined') {
    return null;
  }

  // Keep auth source consistent with per-tab session storage.
  // This avoids falling back to old un-namespaced keys.
  // eslint-disable-next-line @typescript-eslint/no-use-before-define
  return getStoredUser<User>();
}

function readStoredPosts(): BlogPost[] {
  if (typeof window === 'undefined') {
    return [];
  }

  const storedPosts = localStorage.getItem(storageKey);
  if (!storedPosts) {
    return [];
  }

  try {
    return JSON.parse(storedPosts);
  } catch {
    return [];
  }
}
