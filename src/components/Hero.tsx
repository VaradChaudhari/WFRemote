export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Work From Anywhere Across India
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          Discover handpicked workspaces, explore incredible Indian cities, and connect with the remote work community.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-md font-semibold">
            Explore Destinations
          </button>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100">
            Book Your Workation
          </button>
        </div>
      </div>
    </section>
  );
}