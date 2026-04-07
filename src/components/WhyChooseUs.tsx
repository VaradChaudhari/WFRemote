const features = [
  'Expert-curated itineraries',
  'Remote-work friendly destinations',
  'Transparent pricing',
  '24/7 support',
  'Verified stays & experiences',
  'Easy booking & cancellation',
  'Trusted by travelers',
  'Secure payments',
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Why Travel with WFRemote</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}