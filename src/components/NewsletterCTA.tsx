import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';
import { Users2 } from 'lucide-react';

type NewsletterCTAProps = {
  content?: HomeContent['newsletter'];
};

export default function NewsletterCTA({
  content = defaultHomeContent.newsletter,
}: NewsletterCTAProps) {
  return (
    <section className="section bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.22),transparent_55%),radial-gradient(circle_at_bottom,rgba(251,146,60,0.18),transparent_55%)]">
      <div className="container-page">
        <div className="card overflow-hidden">
          <div className="px-6 py-10 text-center sm:px-10">
            <SectionHeading
              badge={
                <>
                  <Users2 className="h-4 w-4 text-[color:var(--secondary)]" />
                  Join Our Community Today
                </>
              }
              title={content.title}
              subtitle={content.subtitle}
            />
        
            <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                suppressHydrationWarning
                placeholder={content.placeholder}
                className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-white/20 focus:ring-4 focus:ring-indigo-500/20"
              />
              <button className="btn-primary">{content.subscribeButton}</button>
            </div>

            <p className="mt-6 text-sm text-slate-300">{content.privacyText}</p>

            <div className="mt-10 flex flex-col justify-center gap-3 border-t border-white/10 pt-8 sm:flex-row">
              <button className="btn-primary">{content.primaryButton}</button>
              <button className="btn-secondary">{content.secondaryButton}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
