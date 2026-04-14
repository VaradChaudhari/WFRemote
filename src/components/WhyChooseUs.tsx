import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import { getIcon } from '@/lib/icon-map';
import SectionHeading from '@/components/ui/SectionHeading';

type WhyChooseUsProps = {
  content?: HomeContent['whyChooseUs'];
};

export default function WhyChooseUs({
  content = defaultHomeContent.whyChooseUs,
}: WhyChooseUsProps) {
  return (
    <section className="section bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.20),transparent_55%),radial-gradient(circle_at_bottom,rgba(251,146,60,0.14),transparent_55%)]">
      <div className="container-page">
        <SectionHeading
          badge="Why Choose WFRemote India"
          title={content.title}
          subtitle={content.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map(({ label, icon }, index) => {
            const Icon = getIcon(icon);
            return (
              <div key={index} className="card card-hover p-6">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <Icon className="h-6 w-6 text-[color:var(--secondary)]" />
                </div>
                <h3 className="text-lg font-semibold text-white">{label}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
