import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAccommodationById } from '@/lib/get-accommodation-by-id';
import AppImage from '@/components/ui/AppImage';

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const stay = await getAccommodationById(id);
  if (!stay) {
    return { title: 'Stay not found | WFRemote' };
  }
  return {
    title: `${stay.name} | Accommodations | WFRemote`,
    description: stay.description,
  };
}

export default async function StayDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { from } = await searchParams;
  const stay = await getAccommodationById(id);

  if (!stay) {
    notFound();
  }

  const sourceLabel = from === 'home' ? 'Featured on Home' : 'Accommodations · Explore';

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f0fdf4_0%,#ffffff_40%,#f7fbff_100%)] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-gray-600">
          <Link href="/" className="font-medium text-indigo-600 hover:text-indigo-800">
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href="/explore#accommodations" className="font-medium text-indigo-600 hover:text-indigo-800">
            Explore
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900">{stay.name}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-green-600">
          {sourceLabel}
        </p>
        <h1 className="mt-2 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          {stay.name}
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          {stay.city} · {stay.type}
        </p>

        <div className="relative mt-8 aspect-[21/9] overflow-hidden rounded-[2rem] border border-gray-200 shadow-lg sm:aspect-[2/1]">
          <AppImage
            src={stay.image}
            alt={stay.name}
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 896px, 100vw"
          />
        </div>

        <div className="mt-10 rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <p className="text-sm font-semibold text-gray-500">From</p>
              <p className="mt-1 text-3xl font-bold text-green-600">
                Rs. {stay.price.toLocaleString()}
              </p>
            </div>
          </div>
          <h2 className="mt-8 text-xl font-bold text-gray-900">About this stay</h2>
          <p className="mt-4 leading-8 text-gray-700">{stay.description}</p>
          <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-gray-500">
            Amenities
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {stay.amenities.map((a) => (
              <li
                key={a}
                className="rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-800"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
          <Link
            href="/explore#accommodations"
            className="inline-flex items-center justify-center rounded-2xl border-2 border-gray-200 bg-white px-6 py-3 font-semibold text-gray-800 transition hover:border-gray-300 hover:bg-gray-50"
          >
            ← Back to Explore
          </Link>
          <Link
            href="/contact"
            className="btn-primary px-8 py-3"
          >
            Enquire about this stay
          </Link>
        </div>
      </div>
    </main>
  );
}
