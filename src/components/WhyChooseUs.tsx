const features = [
  'Handpicked workspaces across India',
  'Reliable high-speed internet (100Mbps+)',
  'Affordable INR pricing & bundles',
  '24/7 dedicated support',
  'Verified partnerships & quality',
  'Flexible bookings & cancellation',
  'Trusted by 5000+ remote workers',
  'Secure & safe transactions',
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gradient-to-r from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Why Choose WFRemote India</h2>
        <p className="text-center text-gray-600 mb-12">The best platform for remote workers exploring India</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}