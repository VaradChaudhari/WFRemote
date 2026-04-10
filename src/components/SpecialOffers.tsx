export default function SpecialOffers() {
  const offers = [
    {
      title: '🎉 Early Bird Discount',
      desc: 'Book 3+ months in advance and get 20% off',
      code: 'EARLY20',
    },
    {
      title: '👥 Group Packages',
      desc: 'Bring 5+ friends and enjoy 15% team discount',
      code: 'GROUP15',
    },
    {
      title: '🔄 Loyalty Rewards',
      desc: 'Every booking earns points for future stays',
      code: 'LOYALTY',
    },
    {
      title: '📱 App Exclusive',
      desc: 'Download our app for exclusive mobile-only deals',
      code: 'APPONLY',
    },
    {
      title: '🎓 Student Special',
      desc: 'Students get 25% off with valid ID',
      code: 'STUDENT25',
    },
    {
      title: '🌍 Referral Bonus',
      desc: 'Refer a friend and both get ₹500 credits',
      code: 'REFER500',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4 text-white">Special Offers</h2>
        <p className="text-center text-white mb-12">Limited time deals to make your workation even more affordable</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{offer.title}</h3>
                <p className="text-gray-600 text-sm">{offer.desc}</p>
              </div>
              <div className="border-t pt-4 flex items-center justify-between">
                <span className="text-sm text-gray-600">Code:</span>
                <span className="font-bold text-blue-600 text-sm">{offer.code}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
