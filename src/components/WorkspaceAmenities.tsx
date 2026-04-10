export default function WorkspaceAmenities() {
  const amenities = [
    { icon: '📡', title: 'High-Speed WiFi', desc: 'Minimum 100Mbps connected internet' },
    { icon: '💺', title: 'Ergonomic Seating', desc: 'Comfortable chairs for long work hours' },
    { icon: '🍵', title: 'Complimentary Beverages', desc: 'Coffee, tea, snacks included' },
    { icon: '🔌', title: 'Power Backup', desc: 'Uninterrupted power supply 24/7' },
    { icon: '🤝', title: 'Community Space', desc: 'Network with other remote workers' },
    { icon: '📞', title: '24/7 Support', desc: 'Customer support whenever you need' },
    { icon: '🏋️', title: 'Gym Access', desc: 'Stay fit at partner fitness centers' },
    { icon: '🎓', title: 'Learning Resources', desc: 'Access to online courses & webinars' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Workspace Amenities</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {amenities.map((amenity, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{amenity.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{amenity.title}</h3>
              <p className="text-gray-600 text-sm">{amenity.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
