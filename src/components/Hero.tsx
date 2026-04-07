export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-teal-500 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Work From Anywhere with WFRemote
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          Discover curated travel packages for remote work and unforgettable adventures.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold">
            Explore Tours
          </button>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100">
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
}