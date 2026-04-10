import Image from 'next/image';

const packages = [
  { id: 1, name: 'Goa Beach Workation', price: '₹12,999', duration: '1 week', image: '/goa.svg' },
  { id: 2, name: 'Bangalore Tech Hub', price: '₹9,999', duration: '1 week', image: '/bangalore.svg' },
  { id: 3, name: 'Rishikesh Mountain Retreat', price: '₹8,999', duration: '1 week', image: '/rishikesh.svg' },
];

export default function FeaturedPackages() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Featured Workation Packages</h2>
        <p className="text-center text-gray-600 mb-12">Popular bundles including workspace + accommodation</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-gray-900">
                  {pkg.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{pkg.name}</h3>
                <p className="text-gray-600 mb-2">Workspace + stay curated for remote workers</p>
                <p className="text-3xl font-bold text-blue-600 mb-4">{pkg.price}</p>
                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-semibold">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
