import { getIcon } from '@/lib/icon-map';
import { defaultSitePagesContent } from '@/lib/site-pages-content';
import { getManagedContent } from '@/lib/site-content-store';

const MessageIcon = getIcon('messageSquareText');

export default async function Contact() {
  const content = await getManagedContent('contact', defaultSitePagesContent.contact);

  return (
    <main className="bg-[linear-gradient(180deg,#fff8f1_0%,#ffffff_38%,#f7fbff_100%)]">
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
            {content.hero.badge}
          </p>
          <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            {content.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            {content.hero.subtitle}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-gray-900 p-8 text-white shadow-xl shadow-gray-900/10">
              <h2 className="text-2xl font-bold">{content.contactPanel.title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/75">
                {content.contactPanel.subtitle}
              </p>

              <div className="mt-8 space-y-4">
                {content.contactPanel.items.map((item) => {
                  const Icon = getIcon(item.icon);
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5"
                    >
                      <Icon className="mb-4 h-5 w-5 text-orange-300" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">
                        {item.title}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                      <p className="mt-2 text-sm leading-6 text-white/70">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[2rem] border border-orange-100 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">{content.whyContact.title}</h3>
              <div className="mt-4 space-y-3 text-sm leading-7 text-gray-600">
                {content.whyContact.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-xl shadow-blue-100/40 sm:p-10">
            <div className="mb-8">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                <MessageIcon className="h-4 w-4" />
                {content.form.badge}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">{content.form.title}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600">{content.form.subtitle}</p>
            </div>

            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-800">
                    {content.form.nameLabel}
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder={content.form.namePlaceholder}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-800">
                    {content.form.emailLabel}
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder={content.form.emailPlaceholder}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-gray-800">
                  {content.form.subjectLabel}
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder={content.form.subjectPlaceholder}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-800">
                  {content.form.messageLabel}
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder={content.form.messagePlaceholder}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-gray-500">{content.form.consentText}</p>
                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto"
                >
                  {content.form.submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
