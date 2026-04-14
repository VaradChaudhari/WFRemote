'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  defaultSitePagesContent,
  type ExplorePageContent,
} from '@/lib/site-pages-content';
import AppImageClient from '@/components/ui/AppImageClient';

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

export default function Explore() {
  const [content, setContent] = useState<ExplorePageContent>(defaultSitePagesContent.explore);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [destination, setDestination] = useState('All');
  const [duration, setDuration] = useState('All');
  const [budget, setBudget] = useState('All');
  const [sortBy, setSortBy] = useState('Popular');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await fetch('/api/site-content/explore');
        const data = await response.json();

        if (response.ok && data.content) {
          setContent(data.content);
        }
      } catch {
        // Keep the bundled defaults if CMS content is unavailable.
      }
    };

    const loadAccommodations = async () => {
      const response = await fetch('/api/accommodations');
      const data = await response.json();
      setAccommodations(data.accommodations ?? []);
    };

    void loadContent();
    void loadAccommodations();
  }, []);

  const packages = content.list.packages;
  const categories = useMemo(
    () => ['All', ...new Set(packages.map((pkg) => pkg.category))],
    [packages]
  );
  const destinations = useMemo(
    () => ['All', ...new Set(packages.map((pkg) => pkg.destination))],
    [packages]
  );

  const filteredPackages = packages
    .filter((pkg) => {
      const matchesSearch =
        pkg.name.toLowerCase().includes(search.toLowerCase()) ||
        pkg.destination.toLowerCase().includes(search.toLowerCase()) ||
        pkg.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = category === 'All' || pkg.category === category;
      const matchesDestination = destination === 'All' || pkg.destination === destination;

      const matchesDuration =
        duration === 'All' ||
        (duration === 'Short' && pkg.durationDays <= 3) ||
        (duration === 'Medium' && pkg.durationDays >= 4 && pkg.durationDays <= 7) ||
        (duration === 'Long' && pkg.durationDays > 7);

      const matchesBudget =
        budget === 'All' ||
        (budget === 'Under 10000' && pkg.price < 10000) ||
        (budget === '10000 - 15000' && pkg.price >= 10000 && pkg.price <= 15000) ||
        (budget === 'Above 15000' && pkg.price > 15000);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDestination &&
        matchesDuration &&
        matchesBudget
      );
    })
    .sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      if (sortBy === 'Duration') return a.durationDays - b.durationDays;
      return b.price - a.price;
    });

  return (
    <main className="bg-[linear-gradient(180deg,#fff8f0_0%,#ffffff_30%,#f7fbff_100%)] py-16">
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

        <section className="mb-8 grid gap-4 rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label htmlFor="search" className="mb-2 block text-sm font-semibold text-gray-800">
              {content.filters.searchLabel}
            </label>
            <input
              id="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={content.filters.searchPlaceholder}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <FilterSelect
            id="category"
            label={content.filters.categoryLabel}
            value={category}
            onChange={setCategory}
            options={categories}
          />
          <FilterSelect
            id="destination"
            label={content.filters.destinationLabel}
            value={destination}
            onChange={setDestination}
            options={destinations}
          />
          <FilterSelect
            id="duration"
            label={content.filters.durationLabel}
            value={duration}
            onChange={setDuration}
            options={['All', 'Short', 'Medium', 'Long']}
          />
          <FilterSelect
            id="budget"
            label={content.filters.budgetLabel}
            value={budget}
            onChange={setBudget}
            options={['All', 'Under 10000', '10000 - 15000', 'Above 15000']}
          />
        </section>

        <section className="mb-8 flex flex-col gap-4 rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              {content.filters.resultsLabel}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              {filteredPackages.length} package{filteredPackages.length === 1 ? '' : 's'} found
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div>
              <label htmlFor="sortBy" className="mb-2 block text-sm font-semibold text-gray-800">
                {content.filters.sortLabel}
              </label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                <option>Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Duration</option>
              </select>
            </div>

            <div>
              <p className="mb-2 block text-sm font-semibold text-gray-800">
                {content.filters.viewLabel}
              </p>
              <div className="inline-flex rounded-2xl border border-gray-200 bg-gray-50 p-1">
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                    view === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600'
                  }`}
                >
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                    view === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600'
                  }`}
                >
                  List
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          className={
            view === 'grid'
              ? 'grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3'
              : 'space-y-6'
          }
        >
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                view === 'list' ? 'grid gap-0 md:grid-cols-[320px_1fr]' : ''
              }`}
            >
              <div className={`relative ${view === 'list' ? 'min-h-[260px]' : 'h-60'}`}>
                <AppImageClient
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  sizes={view === 'list' ? '(min-width: 768px) 320px, 100vw' : '(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw'}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-900">
                  {pkg.category}
                </div>
                <div className="absolute bottom-5 left-5 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                  {pkg.durationDays} days
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
                      {pkg.destination}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-gray-900">{pkg.name}</h3>
                  </div>
                  <p className="text-xl font-bold text-blue-600">Rs. {pkg.price.toLocaleString()}</p>
                </div>

                <p className="text-sm leading-7 text-gray-600">{pkg.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pkg.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-gray-500">
                    {pkg.workspaces} verified workspaces nearby
                  </p>
                  <Link
                    href={`/explore/package/${pkg.id}`}
                    className="btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {filteredPackages.length === 0 && (
          <section className="rounded-[2rem] border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900">{content.list.emptyTitle}</h3>
            <p className="mt-3 text-gray-600">{content.list.emptySubtitle}</p>
          </section>
        )}

        {accommodations.length > 0 && (
          <section id="accommodations" className="mt-16 scroll-mt-24">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">
                {content.accommodations.badge}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {content.accommodations.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              {accommodations.map((item) => (
                <article
                  key={item._id}
                  className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm"
                >
                  <div className="relative h-60">
                    <AppImageClient
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">
                          {item.city} · {item.type}
                        </p>
                      </div>
                      <p className="text-lg font-bold text-green-600">
                        Rs. {item.price.toLocaleString()}
                      </p>
                    </div>
                    <p className="text-sm leading-7 text-gray-600">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={item._id ? `/explore/stay/${item._id}` : '/explore'}
                      className="btn-primary mt-6 w-full"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

type FilterSelectProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
};

function FilterSelect({ id, label, value, onChange, options }: FilterSelectProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-gray-800">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
