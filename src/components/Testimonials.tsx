import { Quote, Star } from 'lucide-react';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';

type TestimonialsProps = {
  content?: HomeContent['testimonials'];
};

export default function Testimonials({
  content = defaultHomeContent.testimonials,
}: TestimonialsProps) {
  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <SectionHeading badge="Our Community Says" title={content.title} />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {content.items.map((testimonial, idx) => (
            <figure key={idx} className="card card-hover p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <Quote className="h-7 w-7 text-white/20" />
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[color:var(--secondary)] text-[color:var(--secondary)]"
                    />
                  ))}
                </div>
              </div>
              <blockquote className="text-sm leading-7 text-slate-200">
                &quot;{testimonial.text}&quot;
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-300">
                  {testimonial.role}
                  {testimonial.city ? <span className="text-slate-500"> · </span> : null}
                  {testimonial.city ? (
                    <span className="text-[color:var(--primary)]">{testimonial.city}</span>
                  ) : null}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
