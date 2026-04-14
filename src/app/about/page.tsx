import { defaultSitePagesContent } from '@/lib/site-pages-content';
import { getManagedContent } from '@/lib/site-content-store';

export default async function AboutPage() {
  const content = await getManagedContent('about', defaultSitePagesContent.about);

  return (
    <main className="bg-white text-gray-900">
      <section className="bg-gradient-to-br from-orange-50 via-white to-blue-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
              {content.hero.badge}
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl">
              {content.hero.title}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-gray-600">
              {content.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_0.9fr] lg:px-8">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="mb-5 text-3xl font-bold">{content.about.title}</h2>
            <div className="space-y-5 text-base leading-8 text-gray-600">
              {content.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl bg-gray-900 p-8 text-white shadow-sm">
            <h2 className="mb-5 text-3xl font-bold">{content.why.title}</h2>
            <ul className="space-y-4">
              {content.why.items.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-6 text-white/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              {content.mission.label}
            </p>
            <h2 className="mb-5 text-3xl font-bold">{content.mission.title}</h2>
            <div className="space-y-5 text-base leading-8 text-gray-600">
              {content.mission.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-red-500 p-8 text-white shadow-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              {content.vision.label}
            </p>
            <h2 className="mb-5 text-3xl font-bold">{content.vision.title}</h2>
            <p className="text-base leading-8 text-white/90">{content.vision.body}</p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
              {content.vision.joinLabel}
            </p>
            <p className="mt-2 text-lg font-medium text-white">{content.vision.joinText}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
