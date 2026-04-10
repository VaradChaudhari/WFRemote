import Image from 'next/image';
import AutoImageCarousel from './AutoImageCarousel';

export default function BlogResources() {
  const posts = [
    {
      title: 'Best Cities for Remote Workers in India',
      category: 'Guide',
      date: 'Apr 8, 2026',
      image: '/blog-cities.svg',
    },
    {
      title: 'How to Stay Productive While Traveling',
      category: 'Tips',
      date: 'Apr 5, 2026',
      image: '/blog-productivity.svg',
    },
    {
      title: '10 Hidden Gems for Workations in India',
      category: 'Destinations',
      date: 'Apr 1, 2026',
      image: '/blog-hidden-gems.svg',
    },
    {
      title: 'Visa Guide for Digital Nomads in India',
      category: 'Resources',
      date: 'Mar 28, 2026',
      image: '/blog-cities.svg',
    },
    {
      title: 'Building Your Freelance Business on the Road',
      category: 'Business',
      date: 'Mar 25, 2026',
      image: '/blog-productivity.svg',
    },
    {
      title: 'Internet Reliability: What You Need to Know',
      category: 'Tech',
      date: 'Mar 22, 2026',
      image: '/blog-hidden-gems.svg',
    },
  ];

  const blogSlides = [
    {
      src: '/blog-cities.svg',
      alt: 'Remote work city guide illustration',
      title: 'Fresh guides for remote cities',
      subtitle: 'Helpful reads on where to stay, how to work, and what to explore next.',
    },
    {
      src: '/blog-productivity.svg',
      alt: 'Productive travel workspace illustration',
      title: 'Tips that keep you moving',
      subtitle: 'Practical advice for staying focused while traveling through India.',
    },
    {
      src: '/blog-hidden-gems.svg',
      alt: 'Workation hidden gems illustration',
      title: 'Discover hidden workation spots',
      subtitle: 'New stories and destination ideas rotate automatically in this section.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Blog & Resources</h2>
        <p className="text-center text-gray-600 mb-10">Tips, guides, and stories to make your workation amazing</p>
        <div className="mb-12">
          <AutoImageCarousel slides={blogSlides} heightClassName="h-72 md:h-80" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-40">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{post.category}</span>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-gray-900">{post.title}</h3>
                <button className="text-blue-600 font-semibold text-sm hover:text-blue-800">Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
