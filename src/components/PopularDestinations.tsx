import Image from 'next/image';
import AutoImageCarousel from './AutoImageCarousel';

export default function PopularDestinations() {
  const destinations = [
    { name: 'Bangalore', desc: 'Tech Hub', image: '/bangalore.svg', workspaces: '45+' },
    { name: 'Goa', desc: 'Beach Paradise', image: '/goa.svg', workspaces: '32+' },
    { name: 'Pune', desc: 'IT Capital', image: '/pune.svg', workspaces: '38+' },
    { name: 'Delhi', desc: 'Urban Center', image: '/delhi.svg', workspaces: '52+' },
    { name: 'Mumbai', desc: 'The Metropolis', image: '/mumbai.svg', workspaces: '48+' },
    { name: 'Rishikesh', desc: 'Mountain Retreat', image: '/rishikesh.svg', workspaces: '28+' },
  ];

  const destinationSlides = [
    {
      src: '/goa.svg',
      alt: 'Goa coastline for remote workers',
      title: 'Beach days in Goa',
      subtitle: 'Ocean views, calm coworking corners, and easy-going workation energy.',
    },
    {
      src: '/bangalore.svg',
      alt: 'Bangalore skyline and work hubs',
      title: 'Build from Bangalore',
      subtitle: 'Fast internet, startup culture, and city comfort built for remote teams.',
    },
    {
      src: '/rishikesh.svg',
      alt: 'Rishikesh mountain retreat',
      title: 'Recharge in Rishikesh',
      subtitle: 'Quiet mountain mornings and focused work sessions near the river.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Popular Destinations in India</h2>
        <p className="text-center text-gray-600 mb-10">Three featured places now rotate automatically so the section feels more dynamic.</p>
        <div className="mb-12">
          <AutoImageCarousel slides={destinationSlides} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((dest, idx) => (
            <div key={idx} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-gray-900">
                  {dest.workspaces} workspaces
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">{dest.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{dest.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-600 font-semibold">Remote-work ready</span>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">Explore →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
