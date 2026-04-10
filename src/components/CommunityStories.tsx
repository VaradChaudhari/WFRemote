export default function CommunityStories() {
  const stories = [
    {
      title: 'From Solo Dev to Community Builder',
      excerpt: 'How Arjun found his tribe in Bangalore...',
      author: 'Arjun Nair',
      readTime: '5 min read',
    },
    {
      title: 'Goa Workation: Beach Days & Coding Nights',
      excerpt: 'My 3-month journey exploring Goa while building...',
      author: 'Neha Desai',
      readTime: '7 min read',
    },
    {
      title: 'Building a Microfinance App from Mumbai',
      excerpt: 'How the local community helped me launch...',
      author: 'Suresh Khanna',
      readTime: '6 min read',
    },
    {
      title: 'From Startup Founder to Digital Nomad',
      excerpt: 'Lessons learned during my India workation tour...',
      author: 'Zara Khan',
      readTime: '8 min read',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Community Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stories.map((story, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{story.title}</h3>
              <p className="text-gray-600 mb-4">{story.excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-4">
                <span>{story.author}</span>
                <span>{story.readTime}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-700">
            Read All Stories
          </button>
        </div>
      </div>
    </section>
  );
}
