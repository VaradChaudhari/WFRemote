import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AutoImageCarousel from './AutoImageCarousel';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import AppImageClient from '@/components/ui/AppImageClient';
import SectionHeading from '@/components/ui/SectionHeading';
import { MapPin } from 'lucide-react';

type PopularDestinationsProps = {
  content?: HomeContent['popularDestinations'];
};

export default function PopularDestinations({
  content = defaultHomeContent.popularDestinations,
}: PopularDestinationsProps) {
  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <SectionHeading
          badge={
            <>
              <MapPin className="h-4 w-4 text-[color:var(--secondary)]" />
              Popular Destinations
            </>
          }
          title={content.title}
          subtitle={content.subtitle}
        />
        <div className="mb-12">
          <AutoImageCarousel slides={content.slides} />
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {content.cards.map((dest, idx) => (
            <div key={idx} className="card card-hover overflow-hidden">
              <div className="relative h-48">
                <AppImageClient
                  src={dest.image}
                  alt={dest.name ?? 'Destination'}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-gray-900">
                  {dest.workspaces} workspaces
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{dest.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{dest.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-[color:var(--secondary)]">
                    Remote-work ready
                  </span>
                  <Link
                    href="/explore"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--primary)] transition hover:text-white"
                  >
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
