const packages = [
  { id: 1, name: 'Bali Workation', price: '$1200', image: '/bali.jpg' },
  { id: 2, name: 'Tokyo Adventure', price: '$1500', image: '/tokyo.jpg' },
  { id: 3, name: 'Swiss Alps Retreat', price: '$1800', image: '/swiss.jpg' },
];

export default function FeaturedPackages() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Tour Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{pkg.name}</h3>
                <p className="text-gray-600 mb-4">Starting from {pkg.price}</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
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