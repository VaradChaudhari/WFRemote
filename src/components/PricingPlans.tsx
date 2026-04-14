import { Check, Sparkles } from 'lucide-react';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';

type PricingPlansProps = {
  content?: HomeContent['pricingPlans'];
};

export default function PricingPlans({
  content = defaultHomeContent.pricingPlans,
}: PricingPlansProps) {
  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <SectionHeading badge="Flexible Pricing Plans" title={content.title} subtitle={content.subtitle} />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {content.items.map((plan, idx) => (
            <div
              key={idx}
              className={`card card-hover relative overflow-hidden p-6 ${
                plan.popular ? 'ring-1 ring-white/25' : ''
              }`}
            >
              {plan.popular ? (
                <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--primary),var(--secondary))]" />
              ) : null}

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-slate-300">{plan.duration}</p>
                </div>
                {plan.popular ? (
                  <span className="badge">
                    <Sparkles className="h-4 w-4 text-[color:var(--secondary)]" />
                    Popular
                  </span>
                ) : null}
              </div>

              <div className="mt-6">
                <div className="text-4xl font-semibold tracking-tight text-white">
                  {plan.price}
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {(plan.features ?? [])
                  .filter((feature) => feature !== '-')
                  .map((feature, fidx) => (
                    <li key={fidx} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                        <Check className="h-3.5 w-3.5 text-[color:var(--secondary)]" />
                      </span>
                      {feature}
                    </li>
                  ))}
              </ul>

              <button className={plan.popular ? 'btn-primary mt-8 w-full' : 'btn-secondary mt-8 w-full'}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
