export default function NewsletterCTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Join Our Community Today</h2>
        <p className="text-lg text-indigo-100 mb-8">
          Subscribe for exclusive workation tips, destination guides, and special member offers delivered to your inbox.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none"
          />
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold transition-colors">
            Subscribe
          </button>
        </div>

        <p className="text-indigo-200 text-sm mb-8">
          We respect your privacy. Unsubscribe anytime.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-8 pt-8 border-t border-indigo-400">
          <button className="bg-indigo-500 hover:bg-indigo-700 px-8 py-3 rounded-md font-semibold transition-colors">
            Start Your Workation
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-indigo-600 px-8 py-3 rounded-md font-semibold transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
