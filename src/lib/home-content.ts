export type HomeImageSlide = {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
};

export type HomeIconItem = {
  label: string;
  icon: string;
};

export type HomeCardItem = {
  id?: number | string;
  name?: string;
  title?: string;
  desc?: string;
  description?: string;
  image?: string;
  price?: string;
  duration?: string;
  durationDays?: number;
  workspaces?: string;
  category?: string;
  date?: string;
  excerpt?: string;
  details?: string[];
  author?: string;
  role?: string;
  city?: string;
  text?: string;
  rating?: number;
  readTime?: string;
  count?: string;
  code?: string;
  popular?: boolean;
  features?: string[];
  type?: string;
  value?: string;
};

export type HomeContent = {
  hero: {
    badgeText: string;
    title: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
    slides: HomeImageSlide[];
  };
  accommodations: {
    badge: string;
    title: string;
    viewAllLabel: string;
  };
  featuredPackages: {
    title: string;
    subtitle: string;
    items: HomeCardItem[];
  };
  whyChooseUs: {
    title: string;
    subtitle: string;
    items: HomeIconItem[];
  };
  popularDestinations: {
    title: string;
    subtitle: string;
    slides: HomeImageSlide[];
    cards: HomeCardItem[];
  };
  workspaceAmenities: {
    title: string;
    subtitle: string;
    items: HomeIconItem[];
  };
  pricingPlans: {
    title: string;
    subtitle: string;
    items: HomeCardItem[];
  };
  communityStories: {
    title: string;
    items: HomeCardItem[];
    buttonText: string;
  };
  howItWorks: {
    title: string;
    items: HomeIconItem[];
  };
  testimonials: {
    title: string;
    items: HomeCardItem[];
  };
  faqs: {
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  blogResources: {
    title: string;
    subtitle: string;
    slides: HomeImageSlide[];
    posts: HomeCardItem[];
  };
  partners: {
    title: string;
    categories: HomeCardItem[];
    featuredTitle: string;
    featuredPartners: string[];
  };
  specialOffers: {
    title: string;
    subtitle: string;
    items: HomeIconItem[];
  };
  mobileApp: {
    title: string;
    subtitle: string;
    highlights: string[];
    appStoreLabel: string;
    playStoreLabel: string;
    previewTitle: string;
  };
  newsletter: {
    title: string;
    subtitle: string;
    placeholder: string;
    subscribeButton: string;
    privacyText: string;
    primaryButton: string;
    secondaryButton: string;
  };
};

export const defaultHomeContent: HomeContent = {
  hero: {
    badgeText: 'Live, work, and explore across India',
    title: 'Work From Anywhere Across India',
    subtitle:
      'Discover handpicked workspaces, explore incredible Indian cities, and connect with the remote work community while your hero banner slides through real workation moments.',
    primaryButton: 'Explore Destinations',
    secondaryButton: 'Book Your Workation',
    slides: [
      {
        src: 'https://media.istockphoto.com/id/1031028240/photo/traveler-with-laptop-sits-on-top-view-point-on-the-mountain-valley.jpg?s=612x612&w=0&k=20&c=MpZOZO8M1KTL8PCN9ntJYE_acJwjJnGAdxYgmrY65X4=',
        alt: 'Traveler working with laptop on a mountain viewpoint',
      },
      {
        src: 'https://media.istockphoto.com/id/1469918864/photo/young-woman-digital-nomad-traveler-working-online-on-laptop-in-the-mountains.jpg?s=612x612&w=0&k=20&c=0Wpu-3kF460N7FBVRAhnKW7UXZmaWD0jTytyWko1bZY=',
        alt: 'Digital nomad working on a laptop in the mountains',
      },
      {
        src: 'https://media.istockphoto.com/id/1402590109/photo/young-man-working-on-a-laptop-and-sitting-in-the-nature-workation-and-digital-nomad-concept.jpg?s=612x612&w=0&k=20&c=nEVGbtv0uNAoo2wdSqLsehwTvpKkuCUYAtJNZUhlfnw=',
        alt: 'Young man working on laptop in nature',
      },
      {
        src: 'https://media.istockphoto.com/id/578305892/photo/young-female-tourist-using-laptop-jodhpur-india.jpg?s=612x612&w=0&k=20&c=n5mcrSB1UQKeEbp5GQwgDc5IJoalK_TAHKUe84j_648=',
        alt: 'Female tourist using a laptop in Jodhpur India',
      },
      {
        src: 'https://media.istockphoto.com/id/1736670290/vector/corporate-team-working-remotely.jpg?s=612x612&w=0&k=20&c=QIKEvxsbjgcqVg0xALDDgXGLW86DR1e402ipVDhb70k=',
        alt: 'Corporate team working remotely',
      },
    ],
  },
  accommodations: {
    badge: 'Accommodations',
    title: 'Handpicked stays from our team',
    viewAllLabel: 'Browse all on Explore',
  },
  featuredPackages: {
    title: 'Featured Workation Packages',
    subtitle: 'Popular bundles including workspace + accommodation',
    items: [
      {
        id: 1,
        name: 'Goa Beach Workation',
        price: '₹12,999',
        duration: '1 week',
        image:
          'https://media.istockphoto.com/id/1505459457/photo/a-cup-of-coffee-and-a-laptop-on-the-table-of-a-cafe.jpg?s=612x612&w=0&k=20&c=pSs3PAcAVZLqTo-mGinyP-6WB7AoSwtrTsspHHE88NY=',
        description: 'Workspace + stay curated for remote workers',
      },
      {
        id: 2,
        name: 'Bangalore Tech Hub',
        price: '₹9,999',
        duration: '1 week',
        image:
          'https://media.istockphoto.com/id/1382384282/photo/bangalore-or-bengaluru.jpg?s=612x612&w=0&k=20&c=6pxwL3JxNV2B_NZSLMZLhrSLqAbyCPlGuSZYKImpjKQ=',
        description: 'Workspace + stay curated for remote workers',
      },
      {
        id: 3,
        name: 'Rishikesh Mountain Retreat',
        price: '₹8,999',
        duration: '1 week',
        image:
          'https://media.istockphoto.com/id/1302237529/photo/stunning-view-of-the-ganga-river-embankment-with-the-lakshman-jhula-bridge-and-tera-manzil.jpg?s=612x612&w=0&k=20&c=LQ3Pnaegh-UXQ08ZJB_JUNHHW7333xeQUUbT8kDccEo=',
        description: 'Workspace + stay curated for remote workers',
      },
    ],
  },
  whyChooseUs: {
    title: 'Why Choose WFRemote India',
    subtitle: 'The best platform for remote workers exploring India',
    items: [
      { label: 'Handpicked workspaces across India', icon: 'briefcaseBusiness' },
      { label: 'Reliable high-speed internet (100Mbps+)', icon: 'wifi' },
      { label: 'Affordable INR pricing & bundles', icon: 'badgeIndianRupee' },
      { label: '24/7 dedicated support', icon: 'headphones' },
      { label: 'Verified partnerships & quality', icon: 'shieldCheck' },
      { label: 'Flexible bookings & cancellation', icon: 'calendarSync' },
      { label: 'Trusted by 5000+ remote workers', icon: 'users' },
      { label: 'Secure & safe transactions', icon: 'lock' },
    ],
  },
  popularDestinations: {
    title: 'Popular Destinations in India',
    subtitle: 'Three featured places now rotate automatically so the section feels more dynamic.',
    slides: [
      {
        src: 'https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt3a895ccc09dc9cf8/688ca0b080fa03638da4078e/iStock-2207221939-LOWRES.jpg?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart',
        alt: 'Goa coastline for remote workers',
        title: 'Beach days in Goa',
        subtitle: 'Ocean views, calm coworking corners, and easy-going workation energy.',
      },
      {
        src: 'https://thescalers.com/wp-content/uploads/2021/07/Mask-Group-219.jpg',
        alt: 'Bangalore skyline and work hubs',
        title: 'Build from Bangalore',
        subtitle: 'Fast internet, startup culture, and city comfort built for remote teams.',
      },
      {
        src: 'https://s7ap1.scene7.com/is/image/incredibleindia/1-triveni-ghat-rishikesh-uttarakhand-2-city-hero?qlt=82&ts=1726646286991',
        alt: 'Rishikesh mountain retreat',
        title: 'Recharge in Rishikesh',
        subtitle: 'Quiet mountain mornings and focused work sessions near the river.',
      },
    ],
    cards: [
      { name: 'Bangalore', desc: 'Tech Hub', image: 'https://etimg.etb2bimg.com/photo/84781882.cms', workspaces: '45+' },
      { name: 'Goa', desc: 'Beach Paradise', image: 'https://nomadgao.com/wp-content/uploads/2023/12/Workation-Goa.jpg', workspaces: '32+' },
      { name: 'Pune', desc: 'IT Capital', image: 'https://makaanexpert.com/wp-content/uploads/2023/11/EON-IT-Park-in-Kharadi-Pune-1-1024x683.jpg', workspaces: '38+' },
      { name: 'Delhi', desc: 'Urban Center', image: 'https://addressadvisors.com/templates/yootheme/cache/2b/Why%20Tech%20Parks%20in%20Delhi%20Matter-2b3feec1.webp', workspaces: '52+' },
      { name: 'Mumbai', desc: 'The Metropolis', image: 'https://lh7-rt.googleusercontent.com/docsz/AD_4nXdSAfOKAOQH8pJfiXqNJp0rNL6S2Y8asbp3k90ALsFKIp_m6Wp25471Rlgu75BWXamqPE0fi39OcGrVS9BXAvxseJlZ9ykyD68wHqaR3RzKpQYkqiRtll_Vj4nyND6N6ir7ey1AtA?key=8RDEa7XKKPPpLhhmkP_aztmX', workspaces: '48+' },
      { name: 'Rishikesh', desc: 'Mountain Retreat', image: 'https://bulbulonthewing.com/wp-content/uploads/2025/06/20250501_181206-min-scaled.jpg', workspaces: '28+' },
    ],
  },
  workspaceAmenities: {
    title: 'Workspace Amenities',
    subtitle: 'The same dependable setup you expect from our best WFRemote India partner locations.',
    items: [
      { label: 'High-Speed WiFi|Minimum 100Mbps connected internet', icon: 'wifi' },
      { label: 'Ergonomic Seating|Comfortable chairs for long work hours', icon: 'armchair' },
      { label: 'Complimentary Beverages|Coffee, tea, snacks included', icon: 'coffee' },
      { label: 'Power Backup|Uninterrupted power supply 24/7', icon: 'plugZap' },
      { label: 'Community Space|Network with other remote workers', icon: 'handshake' },
      { label: '24/7 Support|Customer support whenever you need', icon: 'headset' },
      { label: 'Gym Access|Stay fit at partner fitness centers', icon: 'dumbbell' },
      { label: 'Learning Resources|Access to online courses & webinars', icon: 'graduationCap' },
    ],
  },
  pricingPlans: {
    title: 'Flexible Pricing Plans',
    subtitle: 'Choose the plan that works best for your workation',
    items: [
      { name: 'Daily Pass', price: '₹499', duration: 'per day', features: ['8-hour workspace access', 'WiFi & Coffee', 'Networking events'], popular: false },
      { name: 'Weekly Pass', price: '₹2,499', duration: 'per week', features: ['Unlimited 7-day access', 'All amenities', 'Priority support', 'Free events'], popular: true },
      { name: 'Monthly Pass', price: '₹7,999', duration: 'per month', features: ['Unlimited access', 'Private desk available', '24/7 access', 'Free events & meetups'], popular: false },
      { name: 'Annual Package', price: '₹79,999', duration: 'per year', features: ['12 month access', 'Dedicated desk', 'Priority everything', 'Exclusive events'], popular: false },
    ],
  },
  communityStories: {
    title: 'Community Stories',
    buttonText: 'Read All Stories',
    items: [
      { title: 'From Solo Dev to Community Builder', excerpt: 'How Arjun found his tribe in Bangalore...', author: 'Arjun Nair', readTime: '5 min read' },
      { title: 'Goa Workation: Beach Days & Coding Nights', excerpt: 'My 3-month journey exploring Goa while building...', author: 'Neha Desai', readTime: '7 min read' },
      { title: 'Building a Microfinance App from Mumbai', excerpt: 'How the local community helped me launch...', author: 'Suresh Khanna', readTime: '6 min read' },
      { title: 'From Startup Founder to Digital Nomad', excerpt: 'Lessons learned during my India workation tour...', author: 'Zara Khan', readTime: '8 min read' },
    ],
  },
  howItWorks: {
    title: 'How It Works',
    items: [
      { label: 'Browse Destinations|Explore 50+ Indian cities and find workspaces that match your needs', icon: 'search' },
      { label: 'Choose Your Plan|Pick a pricing plan that fits your budget and duration', icon: 'compass' },
      { label: 'Book Your Workspace|Reserve your preferred workspace with just a few clicks', icon: 'creditCard' },
      { label: 'Pack & Go|Start your workation adventure with accommodation bundles', icon: 'backpack' },
      { label: 'Work & Explore|Balance productivity with local exploration and community', icon: 'mapPinned' },
    ],
  },
  testimonials: {
    title: 'What Our Community Says',
    items: [
      { name: 'Aashi Patel', role: 'Freelance Designer', city: 'Bangalore', text: 'WFRemote transformed how I work! I found an amazing workspace in Bangalore and met the most inspiring people. Highly recommended!', rating: 5 },
      { name: 'Rahul Singh', role: 'Software Engineer', city: 'Goa', text: 'The perfect blend of work and leisure. Great internet, supportive community, and I finally got to explore Goa while working.', rating: 5 },
      { name: 'Priya Sharma', role: 'Content Creator', city: 'Rishikesh', text: 'Amazing experience! The workspace quality and customer support exceeded my expectations. Already planning my next workation!', rating: 5 },
      { name: 'Vikram Kumar', role: 'Digital Marketer', city: 'Pune', text: 'Finally found reliable workspaces across India. The community events helped me network and grow my freelance business.', rating: 5 },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'Do I need a membership to use WFRemote?', a: 'No! You can book on a daily basis. We offer flexible pricing from ₹499 per day to annual memberships.' },
      { q: 'What internet speed do you guarantee?', a: 'All our partner workspaces offer minimum 100Mbps connectivity with 99.9% uptime guarantee.' },
      { q: 'Can I book accommodation along with workspace?', a: 'Yes! We offer bundled packages that include both workspace access and accommodation at special rates.' },
      { q: 'Is there customer support available?', a: 'We provide 24/7 customer support via chat, email, and phone to help with any issues.' },
      { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, UPI, net banking, and digital wallets in INR.' },
      { q: 'Can I modify my booking after confirmation?', a: 'Yes, you can modify or cancel bookings with up to 48 hours notice for full refund.' },
    ],
  },
  blogResources: {
    title: 'Blog & Resources',
    subtitle: 'Tips, guides, and stories to make your workation amazing',
    slides: [
      {
        src: 'https://www.investopedia.com/thmb/QMz1ZT1Vb3xZ7hkunctLypHq3pM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1825278316-df5f291d61034fa3ab71563a4ab30333.jpg',
        alt: 'Remote work city guide photograph',
        title: 'Fresh guides for remote cities',
        subtitle: 'Helpful reads on where to stay, how to work, and what to explore next.',
      },
      {
        src: 'https://connectivechiropractic.co.uk/wp-content/uploads/2021/07/jogging-2343558_640.jpg',
        alt: 'Lifestyle movement and productivity image',
        title: 'Tips that keep you moving',
        subtitle: 'Practical advice for staying focused while traveling through India.',
      },
      {
        src: 'https://www.zingbus.com/blog/wp-content/uploads/2026/01/workation-destinations-india-2025-1.png',
        alt: 'Workation hidden gems destinations image',
        title: 'Discover hidden workation spots',
        subtitle: 'New stories and destination ideas rotate automatically in this section.',
      },
    ],
    posts: [
      {
        title: 'Best Cities for Remote Workers in India',
        category: 'Guide',
        date: 'Apr 8, 2026',
        image: 'https://img.jagranjosh.com/images/2025/11/05/article/image/Best-City-for-Gig-Work-1762330465688.webp',
        details: ['1. Bangalore', 'India’s top tech city'],
      },
      {
        title: 'How to Stay Productive While Traveling',
        category: 'Tips',
        date: 'Apr 5, 2026',
        image: 'https://media.istockphoto.com/id/1566665541/photo/interior-of-camper-van-with-laptop-and-beach-view-from-window.jpg?s=1024x1024&w=is&k=20&c=9a2aTfDIt1BWJw-9fotuz3wxqRIJHB7deQa4eviDndY=',
        details: ['Set a fixed work routine', 'Choose quiet cafes, coworking spaces, or a comfortable setup.'],
      },
      {
        title: '10 Hidden Gems for Workations in India',
        category: 'Destinations',
        date: 'Apr 1, 2026',
        image: 'https://media.istockphoto.com/id/1164103135/photo/nature.jpg?s=612x612&w=0&k=20&c=qjbIjsc-6SrGaRuKavmo8WFEo6NFXHQmzq50vi3SxFA=',
        details: ['Tirthan Valley for deep work', 'Ziro and Gokarna for slower work-life balance.'],
      },
      {
        title: 'Visa Guide for Digital Nomads in India',
        category: 'Resources',
        date: 'Mar 28, 2026',
        image: '/blog-cities.svg',
        details: ['Review current entry requirements and keep your documents organized.'],
      },
      {
        title: 'Building Your Freelance Business on the Road',
        category: 'Business',
        date: 'Mar 25, 2026',
        image: '/blog-productivity.svg',
        details: ['Use repeatable workflows and protect your work hours.'],
      },
      {
        title: 'Internet Reliability: What You Need to Know',
        category: 'Tech',
        date: 'Mar 22, 2026',
        image: '/blog-hidden-gems.svg',
        details: ['Ask about backup power and keep a hotspot ready.'],
      },
    ],
  },
  partners: {
    title: 'Our Partners',
    categories: [
      { title: 'Workspace Partners', count: '200+', desc: 'Coworking spaces across India' },
      { title: 'Hotels & Stays', count: '150+', desc: 'Accommodation partnerships' },
      { title: 'Travel Operators', count: '50+', desc: 'Tour and guide services' },
      { title: 'Tech Partners', count: '30+', desc: 'Security and infrastructure' },
    ],
    featuredTitle: 'Featured Partners',
    featuredPartners: ['CoWrk', 'WeWork India', 'Spaces', 'The Hive', 'IKobo', 'TechHub', 'Hub50', 'WorkMingle'],
  },
  specialOffers: {
    title: 'Special Offers',
    subtitle: 'Limited time deals to make your workation even more affordable',
    items: [
      { label: 'Early Bird Discount|Book 3+ months in advance and get 20% off|EARLY20', icon: 'gift' },
      { label: 'Group Packages|Bring 5+ friends and enjoy 15% team discount|GROUP15', icon: 'users' },
      { label: 'Loyalty Rewards|Every booking earns points for future stays|LOYALTY', icon: 'refreshCcw' },
      { label: 'App Exclusive|Download our app for exclusive mobile-only deals|APPONLY', icon: 'smartphone' },
      { label: 'Student Special|Students get 25% off with valid ID|STUDENT25', icon: 'badgePercent' },
      { label: 'Referral Bonus|Refer a friend and both get ₹500 credits|REFER500', icon: 'globe' },
    ],
  },
  mobileApp: {
    title: 'Download Our Mobile App',
    subtitle: 'Book workspaces, manage reservations, and stay connected with the community from your pocket.',
    highlights: [
      'Instant bookings in seconds',
      'Real-time availability updates',
      'Community forum & events',
      'Exclusive app-only discounts',
    ],
    appStoreLabel: 'App Store',
    playStoreLabel: 'Google Play',
    previewTitle: 'Mobile App Preview',
  },
  newsletter: {
    title: 'Join Our Community Today',
    subtitle: 'Subscribe for exclusive workation tips, destination guides, and special member offers delivered to your inbox.',
    placeholder: 'Enter your email',
    subscribeButton: 'Subscribe',
    privacyText: 'We respect your privacy. Unsubscribe anytime.',
    primaryButton: 'Start Your Workation',
    secondaryButton: 'Learn More',
  },
};

export function deepMergeContent<T>(base: T, overrides?: Partial<T>): T {
  if (!overrides) {
    return base;
  }

  if (Array.isArray(base) || Array.isArray(overrides)) {
    return (overrides ?? base) as T;
  }

  if (typeof base !== 'object' || base === null) {
    return (overrides ?? base) as T;
  }

  const result = { ...(base as Record<string, unknown>) };

  for (const [key, value] of Object.entries(overrides as Record<string, unknown>)) {
    const baseValue = result[key];
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      baseValue &&
      typeof baseValue === 'object' &&
      !Array.isArray(baseValue)
    ) {
      result[key] = deepMergeContent(
        baseValue as Record<string, unknown>,
        value as Record<string, unknown>
      );
    } else {
      result[key] = value;
    }
  }

  return result as T;
}
