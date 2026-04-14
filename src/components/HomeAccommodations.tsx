import Link from 'next/link';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import type { HomeAccommodationItem } from '@/lib/get-accommodations';
import SectionHeading from '@/components/ui/SectionHeading';
import { BedDouble, ArrowRight } from 'lucide-react';
import AppImageClient from '@/components/ui/AppImageClient';

type HomeAccommodationsProps = {
  content?: HomeContent['accommodations'];
  items: HomeAccommodationItem[];
};

export default function HomeAccommodations({
  content = defaultHomeContent.accommodations,
  items,
}: HomeAccommodationsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            badge={
              <>
                <BedDouble className="h-4 w-4 text-[color:var(--secondary)]" />
                {content.badge}
              </>
            }
            title={content.title}
          />
          <Link href="/explore#accommodations" className="btn-secondary w-fit">
            {content.viewAllLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item._id} className="card card-hover overflow-hidden">
              <div className="relative h-60">
                <AppImageClient
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                    <p className="text-sm text-slate-300">
                      {item.city} · {item.type}
                    </p>
                  </div>
                  <p className="text-lg font-semibold text-[color:var(--secondary)]">
                    Rs. {item.price.toLocaleString()}
                  </p>
                </div>
                <p className="text-sm leading-7 text-slate-300">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="badge"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/explore/stay/${item._id}?from=home`}
                  className="btn-primary mt-6 w-full"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
