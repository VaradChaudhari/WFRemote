export default function PricingPlans() {
  const plans = [
    {
      name: 'Daily Pass',
      price: '₹499',
      duration: 'per day',
      features: ['8-hour workspace access', 'WiFi & Coffee', 'Networking events', '-'],
    },
    {
      name: 'Weekly Pass',
      price: '₹2,499',
      duration: 'per week',
      features: ['Unlimited 7-day access', 'All amenities', 'Priority support', 'Free events'],
      popular: true,
    },
    {
      name: 'Monthly Pass',
      price: '₹7,999',
      duration: 'per month',
      features: ['Unlimited access', 'Private desk available', '24/7 access', 'Free events & meetups'],
    },
    {
      name: 'Annual Package',
      price: '₹79,999',
      duration: 'per year',
      features: ['12 month access', 'Dedicated desk', 'Priority everything', 'Exclusive events'],
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Flexible Pricing Plans</h2>
        <p className="text-center text-gray-600 mb-12">Choose the plan that works best for your workation</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 ${plan.popular ? 'ring-2 ring-blue-600 md:scale-105' : ''}`}>
              <div className={`${plan.popular ? 'bg-blue-600' : 'bg-gray-100'} p-6`}>
                <h3 className={`text-2xl font-bold ${plan.popular ? 'text-white' : 'text-gray-800'} mb-2`}>{plan.name}</h3>
                <div className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-blue-600'} mb-1`}>{plan.price}</div>
                <p className={`text-sm ${plan.popular ? 'text-blue-100' : 'text-gray-600'}`}>{plan.duration}</p>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center text-gray-700 text-sm">
                      <span className="text-blue-600 mr-3">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2 rounded-md font-semibold transition-colors ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>
                  Choose Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
