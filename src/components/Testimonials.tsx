export default function Testimonials() {
  const testimonials = [
    {
      name: 'Aashi Patel',
      role: 'Freelance Designer',
      city: 'Bangalore',
      text: 'WFRemote transformed how I work! I found an amazing workspace in Bangalore and met the most inspiring people. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Rahul Singh',
      role: 'Software Engineer',
      city: 'Goa',
      text: 'The perfect blend of work and leisure. Great internet, supportive community, and I finally got to explore Goa while working.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Content Creator',
      city: 'Rishikesh',
      text: 'Amazing experience! The workspace quality and customer support exceeded my expectations. Already planning my next workation!',
      rating: 5,
    },
    {
      name: 'Vikram Kumar',
      role: 'Digital Marketer',
      city: 'Pune',
      text: 'Finally found reliable workspaces across India. The community events helped me network and grow my freelance business.',
      rating: 5,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Community Says</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">&quot;{testimonial.text}&quot;</p>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
                <p className="text-sm text-blue-600">{testimonial.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
