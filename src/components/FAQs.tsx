import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';
import { HelpCircle } from 'lucide-react';

type FAQsProps = {
  content?: HomeContent['faqs'];
};

export default function FAQs({ content = defaultHomeContent.faqs }: FAQsProps) {
  return (
    <section className="section bg-[radial-gradient(circle_at_top,rgba(251,146,60,0.14),transparent_55%)]">
      <div className="container-page">
        <SectionHeading
          badge={
            <>
              <HelpCircle className="h-4 w-4 text-[color:var(--secondary)]" />
              FAQs
            </>
          }
          title={content.title}
        />

        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {content.items.map((faq, idx) => (
            <div key={idx} className="card card-hover p-6">
              <h3 className="text-lg font-semibold text-white">{faq.q}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
