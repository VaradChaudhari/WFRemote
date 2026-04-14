import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';

type PartnersProps = {
  content?: HomeContent['partners'];
};

export default function Partners({
  content = defaultHomeContent.partners,
}: PartnersProps) {
  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <SectionHeading
          badge="Our Partners"
          title={content.title}
          subtitle="Trusted by travel, workspace, and community partners across India."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {content.categories.map((category, idx) => (
            <div key={idx} className="card card-hover p-6 text-center">
              <div className="text-4xl font-semibold tracking-tight text-white">
                {category.count}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">{category.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{category.desc}</p>
            </div>
          ))}
        </div>

        <div className="card mt-12 p-6 sm:p-8">
          <h3 className="text-center text-2xl font-semibold text-white">
            {content.featuredTitle}
          </h3>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {content.featuredPartners.map((partner, idx) => (
              <div
                key={idx}
                className="flex h-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 text-center text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
