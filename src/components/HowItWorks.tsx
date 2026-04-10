export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Browse Destinations',
      desc: 'Explore 50+ Indian cities and find workspaces that match your needs',
    },
    {
      number: '2',
      title: 'Choose Your Plan',
      desc: 'Pick a pricing plan that fits your budget and duration',
    },
    {
      number: '3',
      title: 'Book Your Workspace',
      desc: 'Reserve your preferred workspace with just a few clicks',
    },
    {
      number: '4',
      title: 'Pack & Go',
      desc: 'Start your workation adventure with accommodation bundles',
    },
    {
      number: '5',
      title: 'Work & Explore',
      desc: 'Balance productivity with local exploration and community',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="space-y-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-2xl font-bold">
                  {step.number}
                </div>
              </div>
              <div className="flex-1 bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
