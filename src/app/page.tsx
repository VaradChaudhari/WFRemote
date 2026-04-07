import Hero from '@/components/Hero';
import FeaturedPackages from '@/components/FeaturedPackages';
import WhyChooseUs from '@/components/WhyChooseUs';

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedPackages />
      <WhyChooseUs />
      {/* Add more sections as needed */}
    </div>
  );
}
