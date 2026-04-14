import Hero from '@/components/Hero';
import HomeAccommodations from '@/components/HomeAccommodations';
import FeaturedPackages from '@/components/FeaturedPackages';
import WhyChooseUs from '@/components/WhyChooseUs';
import PopularDestinations from '@/components/PopularDestinations';
import WorkspaceAmenities from '@/components/WorkspaceAmenities';
import PricingPlans from '@/components/PricingPlans';
import CommunityStories from '@/components/CommunityStories';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import FAQs from '@/components/FAQs';
import BlogResources from '@/components/BlogResources';
import Partners from '@/components/Partners';
import SpecialOffers from '@/components/SpecialOffers';
import MobileApp from '@/components/MobileApp';
import NewsletterCTA from '@/components/NewsletterCTA';
import { getHomeContent } from '@/lib/get-home-content';
import { getAccommodations } from '@/lib/get-accommodations';

export default async function Home() {
  const content = await getHomeContent();
  const accommodations = await getAccommodations();

  return (
    <div>
      {/* Section 1 */}
      <Hero content={content.hero} />
      <HomeAccommodations content={content.accommodations} items={accommodations} />
      {/* Section 2 */}
      <FeaturedPackages content={content.featuredPackages} />
      {/* Section 3 */}
      <WhyChooseUs content={content.whyChooseUs} />
      {/* Section 4 */}
      <PopularDestinations content={content.popularDestinations} />
      {/* Section 5 */}
      <WorkspaceAmenities content={content.workspaceAmenities} />
      {/* Section 6 */}
      <PricingPlans content={content.pricingPlans} />
      {/* Section 7 */}
      <CommunityStories content={content.communityStories} />
      {/* Section 8 */}
      <HowItWorks content={content.howItWorks} />
      {/* Section 9 */}
      <Testimonials content={content.testimonials} />
      {/* Section 10 */}
      <FAQs content={content.faqs} />
      {/* Section 11 */}
      <BlogResources content={content.blogResources} />
      {/* Section 12 */}
      <Partners content={content.partners} />
      {/* Section 13 */}
      <SpecialOffers content={content.specialOffers} />
      {/* Section 14 */}
      <MobileApp content={content.mobileApp} />
      {/* Section 15 */}
      <NewsletterCTA content={content.newsletter} />
    </div>
  );
}
