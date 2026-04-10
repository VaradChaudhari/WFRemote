export default function Partners() {
  const partnerCategories = [
    {
      title: 'Workspace Partners',
      count: '200+',
      desc: 'Coworking spaces across India',
    },
    {
      title: 'Hotels & Stays',
      count: '150+',
      desc: 'Accommodation partnerships',
    },
    {
      title: 'Travel Operators',
      count: '50+',
      desc: 'Tour and guide services',
    },
    {
      title: 'Tech Partners',
      count: '30+',
      desc: 'Security and infrastructure',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Our Partners</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {partnerCategories.map((category, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-blue-600 mb-2">{category.count}</div>
              <h3 className="text-lg font-semibold mb-2">{category.title}</h3>
              <p className="text-gray-600 text-sm">{category.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Featured Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['CoWrk', 'WeWork India', 'Spaces', 'The Hive', 'IKobo', 'TechHub', 'Hub50', 'WorkMingle'].map((partner, idx) => (
              <div key={idx} className="flex items-center justify-center h-24 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <div className="text-center">
                  <div className="font-semibold">{partner}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
