import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import { getIcon } from '@/lib/icon-map';
import SectionHeading from '@/components/ui/SectionHeading';
import { Sparkles } from 'lucide-react';

type SpecialOffersProps = {
  content?: HomeContent['specialOffers'];
};

export default function SpecialOffers({
  content = defaultHomeContent.specialOffers,
}: SpecialOffersProps) {
  return (
    <section className="section bg-[radial-gradient(circle_at_top,rgba(251,146,60,0.22),transparent_55%),radial-gradient(circle_at_bottom,rgba(99,102,241,0.18),transparent_55%)]">
      <div className="container-page">
        <SectionHeading
          badge={
            <>
              <Sparkles className="h-4 w-4 text-[color:var(--secondary)]" />
              Special Offers
            </>
          }
          title={content.title}
          subtitle={content.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {content.items.map((offer, idx) => {
            const Icon = getIcon(offer.icon);
            const [title, desc, code] = offer.label.split('|');
            return (
              <div key={idx} className="card card-hover p-6">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <Icon className="h-6 w-6 text-[color:var(--primary)]" />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{desc}</p>
                <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Code
                  </span>
                  <span className="text-sm font-semibold text-[color:var(--secondary)]">{code}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
