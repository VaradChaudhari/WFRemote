import { Apple, CheckCircle2, Play, Smartphone } from 'lucide-react';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';

type MobileAppProps = {
  content?: HomeContent['mobileApp'];
};

export default function MobileApp({
  content = defaultHomeContent.mobileApp,
}: MobileAppProps) {
  return (
    <section className="section bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.22),transparent_55%),radial-gradient(circle_at_bottom,rgba(251,146,60,0.14),transparent_55%)]">
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div>
            <SectionHeading badge="Download Our Mobile App" title={content.title} subtitle={content.subtitle} />

            <div className="mt-10 space-y-4">
              {content.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-4">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                    <CheckCircle2 className="h-5 w-5 text-[color:var(--secondary)]" />
                  </span>
                  <div className="text-sm font-semibold text-slate-100">{highlight}</div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button className="btn-secondary">
                <Apple className="h-5 w-5" />
                {content.appStoreLabel}
              </button>
              <button className="btn-secondary">
                <Play className="h-5 w-5" />
                {content.playStoreLabel}
              </button>
            </div>
          </div>
          <div className="text-center">
            <div className="card card-hover mx-auto flex h-96 max-w-md items-center justify-center p-8">
              <div className="text-center">
                <Smartphone className="mx-auto mb-4 h-14 w-14 text-white/30" />
                <div className="text-sm font-semibold text-slate-200">{content.previewTitle}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
