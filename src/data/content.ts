export type ExplorePackage = {
  id: number;
  name: string;
  destination: string;
  category: string;
  price: number;
  durationDays: number;
  workspaces: string;
  image: string;
  description: string;
  highlights: string[];
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  content: string;
  author: string;
};

export const explorePackages: ExplorePackage[] = [
  {
    id: 1,
    name: 'Goa Beach Workation',
    destination: 'Goa',
    category: 'Workation',
    price: 12999,
    durationDays: 7,
    workspaces: '32+',
    image: '/goa.svg',
    description: 'A relaxed work-and-stay package near the coast with strong Wi-Fi and curated stays.',
    highlights: ['Beachside coworking', 'Fast internet', 'Flexible stay options'],
  },
  {
    id: 2,
    name: 'Bangalore Tech Hub',
    destination: 'Bangalore',
    category: 'Remote Work',
    price: 9999,
    durationDays: 7,
    workspaces: '45+',
    image: '/bangalore.svg',
    description: 'Perfect for builders, freelancers, and startup teams who want city energy and reliable workspaces.',
    highlights: ['Startup ecosystem', 'Premium coworking', 'Easy local transport'],
  },
  {
    id: 3,
    name: 'Rishikesh Mountain Retreat',
    destination: 'Rishikesh',
    category: 'Retreat',
    price: 8999,
    durationDays: 7,
    workspaces: '28+',
    image: '/rishikesh.svg',
    description: 'A calm workation package for deep focus, wellness, and scenic mountain living.',
    highlights: ['Quiet focus zones', 'Nature views', 'Community stays'],
  },
  {
    id: 4,
    name: 'Pune Flexible Stay',
    destination: 'Pune',
    category: 'Budget',
    price: 8499,
    durationDays: 5,
    workspaces: '38+',
    image: '/pune.svg',
    description: 'Affordable work-and-explore option with balanced city access and productive spaces.',
    highlights: ['Budget-friendly', 'Student-friendly', 'Weekend escapes nearby'],
  },
  {
    id: 5,
    name: 'Delhi City Connector',
    destination: 'Delhi',
    category: 'Group',
    price: 14500,
    durationDays: 6,
    workspaces: '52+',
    image: '/delhi.svg',
    description: 'For travelers who want culture, strong connectivity, and quick access to business districts.',
    highlights: ['Central access', 'Cultural hotspots', 'Large workspace network'],
  },
  {
    id: 6,
    name: 'Mumbai Creator Base',
    destination: 'Mumbai',
    category: 'Luxury',
    price: 17999,
    durationDays: 6,
    workspaces: '48+',
    image: '/mumbai.svg',
    description: 'A premium work trip for creators and consultants who want fast-paced city comfort.',
    highlights: ['Premium stays', 'Creator-friendly zones', 'Business travel ready'],
  },
  {
    id: 7,
    name: 'Goa Long Stay Nomad Pass',
    destination: 'Goa',
    category: 'Long Stay',
    price: 21999,
    durationDays: 14,
    workspaces: '32+',
    image: '/goa.svg',
    description: 'Designed for longer workations with stay bundles, community events, and workspace access.',
    highlights: ['14-day package', 'Community events', 'Flexible booking'],
  },
  {
    id: 8,
    name: 'Bangalore Weekend Sprint',
    destination: 'Bangalore',
    category: 'Short Trip',
    price: 6999,
    durationDays: 3,
    workspaces: '45+',
    image: '/bangalore.svg',
    description: 'A short, focused city package for quick travel and productive work sessions.',
    highlights: ['3-day format', 'Fast setup', 'Ideal for quick trips'],
  },
];

export const defaultBlogPosts: BlogPost[] = [
  {
    id: 'wfremote-cities',
    slug: 'best-cities-for-remote-workers-in-india',
    title: 'Best Cities for Remote Workers in India',
    category: 'Guide',
    date: '2026-04-08',
    image: '/blog-cities.svg',
    excerpt: 'A practical look at Indian cities that balance strong internet, comfort, affordability, and local culture.',
    content:
      'India offers remote workers a wide range of work-friendly cities, from fast-paced tech hubs to slower creative communities. Bangalore works well for startup-focused professionals, Goa blends lifestyle and flexibility, and Pune offers a strong balance of cost and comfort. When choosing a city, look at internet reliability, stay options, local transport, food access, and how easy it is to build a routine that supports your work.',
    author: 'WFRemote Team',
  },
  {
    id: 'wfremote-productivity',
    slug: 'how-to-stay-productive-while-traveling',
    title: 'How to Stay Productive While Traveling',
    category: 'Tips',
    date: '2026-04-05',
    image: '/blog-productivity.svg',
    excerpt: 'Simple systems that help remote workers stay focused even when they are changing cities and routines.',
    content:
      'Productivity while traveling starts with structure. Pick a fixed morning routine, work from spaces with dependable internet, and decide your deep-focus hours in advance. Keep backup connectivity ready, avoid overscheduling sightseeing on heavy workdays, and always know where your next reliable workspace is. The goal is not rigid perfection. It is consistency that lets you enjoy travel without losing momentum.',
    author: 'WFRemote Team',
  },
  {
    id: 'wfremote-hidden-gems',
    slug: 'hidden-gems-for-workations-in-india',
    title: '10 Hidden Gems for Workations in India',
    category: 'Destinations',
    date: '2026-04-01',
    image: '/blog-hidden-gems.svg',
    excerpt: 'Beyond the obvious hotspots, these lesser-known destinations can offer calm, focus, and memorable local experiences.',
    content:
      'Some of the best workation spots are the ones with fewer crowds and stronger day-to-day balance. Smaller mountain towns, riverfront stays, and second-tier cities can provide lower costs, quieter working conditions, and a more personal connection to the place. The best hidden gems usually combine dependable internet, safe stays, and enough local services to support a comfortable work routine.',
    author: 'WFRemote Team',
  },
  {
    id: 'wfremote-visa',
    slug: 'visa-guide-for-digital-nomads-in-india',
    title: 'Visa Guide for Digital Nomads in India',
    category: 'Resources',
    date: '2026-03-28',
    image: '/blog-cities.svg',
    excerpt: 'What to prepare before planning a longer remote-work stay in India, including practical documentation habits.',
    content:
      'Before planning an extended stay, make sure you understand current entry requirements, documentation, and local processes that may affect your travel. Keep digital and printed copies of important paperwork, check official sources before booking, and build your itinerary with some flexibility. Administrative preparation may not be glamorous, but it keeps the rest of the journey smoother.',
    author: 'WFRemote Team',
  },
  {
    id: 'wfremote-freelance',
    slug: 'building-your-freelance-business-on-the-road',
    title: 'Building Your Freelance Business on the Road',
    category: 'Business',
    date: '2026-03-25',
    image: '/blog-productivity.svg',
    excerpt: 'A reminder that travel and business growth can reinforce each other when your systems are designed well.',
    content:
      'Freelancing on the road works best when your client communication, invoicing, and delivery process stay stable even as your environment changes. Use repeatable workflows, protect your work hours, and let travel add energy rather than chaos. Meeting new people and working from new places can also create unexpected professional opportunities when you stay intentional.',
    author: 'WFRemote Team',
  },
  {
    id: 'wfremote-internet',
    slug: 'internet-reliability-what-you-need-to-know',
    title: 'Internet Reliability: What You Need to Know',
    category: 'Tech',
    date: '2026-03-22',
    image: '/blog-hidden-gems.svg',
    excerpt: 'Reliable internet is one of the biggest factors behind a successful workation, so plan for it early.',
    content:
      'Never assume internet quality from listing photos alone. Ask about backup power, test speed if possible, and keep a mobile hotspot option available. If your work involves calls or large uploads, choose places with a proven work-from-anywhere audience. Reliability is often less about chasing the fastest number and more about reducing downtime.',
    author: 'WFRemote Team',
  },
];
