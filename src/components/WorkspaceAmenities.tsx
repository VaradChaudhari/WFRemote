import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import { getIcon } from '@/lib/icon-map';
import SectionHeading from '@/components/ui/SectionHeading';

type WorkspaceAmenitiesProps = {
  content?: HomeContent['workspaceAmenities'];
};

export default function WorkspaceAmenities({
  content = defaultHomeContent.workspaceAmenities,
}: WorkspaceAmenitiesProps) {
  return (
    <section className="section bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.20),transparent_55%),radial-gradient(circle_at_bottom,rgba(251,146,60,0.14),transparent_55%)]">
      <div className="container-page">
        <SectionHeading
          badge="Workspace Amenities"
          title={content.title}
          subtitle={content.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map(({ icon, label }, idx) => {
            const Icon = getIcon(icon);
            const [title, desc] = label.split('|');
            return (
              <div key={idx} className="card card-hover p-6">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <Icon className="h-6 w-6 text-[color:var(--secondary)]" />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                {desc ? (
                  <p className="mt-2 text-sm leading-6 text-slate-300">{desc}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
