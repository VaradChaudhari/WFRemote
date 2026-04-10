export default function MobileApp() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Download Our Mobile App</h2>
            <p className="text-lg mb-8 text-blue-100">
              Book workspaces, manage reservations, and stay connected with the community from your pocket.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="text-2xl">✓</div>
                <div>Instant bookings in seconds</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-2xl">✓</div>
                <div>Real-time availability updates</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-2xl">✓</div>
                <div>Community forum & events</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-2xl">✓</div>
                <div>Exclusive app-only discounts</div>
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800">
                App Store
              </button>
              <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800">
                Google Play
              </button>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-2xl h-96 flex items-center justify-center">
              <div className="text-gray-400 text-center">
                <div className="text-6xl mb-4">📱</div>
                <div>Mobile App Preview</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
