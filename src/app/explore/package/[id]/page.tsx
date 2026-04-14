import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getExplorePageContent } from '@/lib/get-explore-content';
import AppImage from '@/components/ui/AppImage';

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const content = await getExplorePageContent();
  const pkg = content.list.packages.find((p) => String(p.id) === id);
  if (!pkg) {
    return { title: 'Package not found | WFRemote' };
  }
  return {
    title: `${pkg.name} | Explore | WFRemote`,
    description: pkg.description,
  };
}

export default async function PackageDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { from } = await searchParams;
  const content = await getExplorePageContent();
  const pkg = content.list.packages.find((p) => String(p.id) === id);

  if (!pkg) {
    notFound();
  }

  const sourceLabel =
    from === 'home' ? 'Featured on Home' : 'Workation packages · Explore';

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fff8f0_0%,#ffffff_35%,#f7fbff_100%)] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-gray-600">
          <Link href="/" className="font-medium text-indigo-600 hover:text-indigo-800">
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href="/explore" className="font-medium text-indigo-600 hover:text-indigo-800">
            Explore
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900">{pkg.name}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
          {sourceLabel}
        </p>
        <h1 className="mt-2 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          {pkg.name}
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          {pkg.destination} · {pkg.category}
        </p>

        <div className="relative mt-8 aspect-[21/9] overflow-hidden rounded-[2rem] border border-gray-200 shadow-lg sm:aspect-[2/1]">
          <AppImage
            src={pkg.image}
            alt={pkg.name}
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 896px, 100vw"
          />
        </div>

        <div className="mt-10 grid gap-8 rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-gray-500">Price from</p>
            <p className="mt-1 text-3xl font-bold text-blue-600">Rs. {pkg.price.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-500">Duration</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{pkg.durationDays} days</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-sm font-semibold text-gray-500">Verified workspaces nearby</p>
            <p className="mt-1 text-lg font-semibold text-gray-800">{pkg.workspaces}</p>
          </div>
        </div>

        <div className="mt-10 rounded-[2rem] border border-gray-100 bg-white/80 p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">About this package</h2>
          <p className="mt-4 leading-8 text-gray-700">{pkg.description}</p>
          <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-gray-500">
            Highlights
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pkg.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
          <Link
            href="/explore"
            className="inline-flex items-center justify-center rounded-2xl border-2 border-gray-200 bg-white px-6 py-3 font-semibold text-gray-800 transition hover:border-gray-300 hover:bg-gray-50"
          >
            ← Back to Explore
          </Link>
          <Link
            href="/contact"
            className="btn-primary px-8 py-3"
          >
            Book this workation
          </Link>
        </div>
      </div>
    </main>
  );
}
