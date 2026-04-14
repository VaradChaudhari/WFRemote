import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import { getIcon } from '@/lib/icon-map';
import SectionHeading from '@/components/ui/SectionHeading';

type HowItWorksProps = {
  content?: HomeContent['howItWorks'];
};

export default function HowItWorks({
  content = defaultHomeContent.howItWorks,
}: HowItWorksProps) {
  return (
    <section className="section bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_55%)]">
      <div className="container-page">
        <SectionHeading badge="How It Works" title={content.title} />

        <div className="mt-12 space-y-5">
          {content.items.map((step, idx) => {
            const Icon = getIcon(step.icon);
            const [title, desc] = step.label.split('|');
            return (
              <div
                key={idx}
                className="card card-hover flex flex-col gap-5 p-6 sm:flex-row sm:items-start"
              >
                <div className="flex shrink-0 items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                    <Icon className="h-6 w-6 text-[color:var(--primary)]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300 sm:hidden">
                    Step {idx + 1}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-1 hidden text-sm font-semibold text-slate-400 sm:block">
                    Step {idx + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
