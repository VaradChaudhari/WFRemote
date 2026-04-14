import WhyChooseUs from '@/components/WhyChooseUs';
import { defaultSitePagesContent } from '@/lib/site-pages-content';
import { getManagedContent } from '@/lib/site-content-store';

export default async function WhyChooseUsPage() {
  const content = await getManagedContent(
    'whyChooseUsPage',
    defaultSitePagesContent.whyChooseUsPage
  );

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-4">{content.hero.title}</h1>
        <p className="mx-auto mb-12 max-w-3xl text-center text-gray-600">
          {content.hero.subtitle}
        </p>
        <WhyChooseUs content={content.cards} />
      </div>
    </div>
  );
}
