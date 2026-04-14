import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';

type CommunityStoriesProps = {
  content?: HomeContent['communityStories'];
};

export default function CommunityStories({
  content = defaultHomeContent.communityStories,
}: CommunityStoriesProps) {
  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <SectionHeading badge="Community Stories" title={content.title} />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {content.items.map((story, idx) => (
            <article key={idx} className="card card-hover p-6">
              <h3 className="text-xl font-semibold text-white">{story.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{story.excerpt}</p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-slate-300">
                <span>{story.author}</span>
                <span>{story.readTime}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="btn-primary">{content.buttonText}</button>
        </div>
      </div>
    </section>
  );
}
