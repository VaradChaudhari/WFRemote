export default function FAQs() {
  const faqs = [
    {
      q: 'Do I need a membership to use WFRemote?',
      a: 'No! You can book on a daily basis. We offer flexible pricing from ₹499 per day to annual memberships.',
    },
    {
      q: 'What internet speed do you guarantee?',
      a: 'All our partner workspaces offer minimum 100Mbps connectivity with 99.9% uptime guarantee.',
    },
    {
      q: 'Can I book accommodation along with workspace?',
      a: 'Yes! We offer bundled packages that include both workspace access and accommodation at special rates.',
    },
    {
      q: 'Is there customer support available?',
      a: 'We provide 24/7 customer support via chat, email, and phone to help with any issues.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit cards, UPI, net banking, and digital wallets in INR.',
    },
    {
      q: 'Can I modify my booking after confirmation?',
      a: 'Yes, you can modify or cancel bookings with up to 48 hours notice for full refund.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-gray-50 rounded-lg p-6 border-l-4 border-blue-600">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.q}</h3>
              <p className="text-gray-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
