import Link from 'next/link';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import AppImageClient from '@/components/ui/AppImageClient';
import SectionHeading from '@/components/ui/SectionHeading';
import { Sparkles } from 'lucide-react';

type FeaturedPackagesProps = {
  content?: HomeContent['featuredPackages'];
};

export default function FeaturedPackages({
  content = defaultHomeContent.featuredPackages,
}: FeaturedPackagesProps) {
  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <SectionHeading
          badge={
            <>
              <Sparkles className="h-4 w-4 text-[color:var(--secondary)]" />
              Featured Packages
            </>
          }
          title={content.title}
          subtitle={content.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {content.items.map((pkg) => (
            <div key={pkg.id ?? pkg.name} className="card card-hover overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <AppImageClient
                  src={pkg.image}
                  alt={pkg.name ?? 'Featured package'}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-gray-900">
                  {pkg.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{pkg.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{pkg.description}</p>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-[color:var(--secondary)]">
                  {pkg.price}
                </p>
                {pkg.id != null && pkg.id !== '' ? (
                  <Link
                    href={`/explore/package/${pkg.id}?from=home`}
                    className="btn-primary mt-6 w-full"
                  >
                    View Details
                  </Link>
                ) : (
                  <Link
                    href="/explore"
                    className="btn-primary mt-6 w-full"
                  >
                    View Details
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
