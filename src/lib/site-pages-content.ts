import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import { defaultBlogPosts, explorePackages, type BlogPost, type ExplorePackage } from '@/data/content';

export type AboutPageContent = {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  why: {
    title: string;
    items: string[];
  };
  mission: {
    label: string;
    title: string;
    paragraphs: string[];
  };
  vision: {
    label: string;
    title: string;
    body: string;
    joinLabel: string;
    joinText: string;
  };
};

export type WhyChooseUsPageContent = {
  hero: {
    title: string;
    subtitle: string;
  };
  cards: HomeContent['whyChooseUs'];
};

export type ContactPageContent = {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  contactPanel: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      value: string;
      description: string;
      icon: string;
    }>;
  };
  whyContact: {
    title: string;
    items: string[];
  };
  form: {
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    consentText: string;
    submitLabel: string;
  };
};

export type ExplorePageContent = {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  filters: {
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    destinationLabel: string;
    durationLabel: string;
    budgetLabel: string;
    sortLabel: string;
    viewLabel: string;
    resultsLabel: string;
  };
  list: {
    packages: ExplorePackage[];
    emptyTitle: string;
    emptySubtitle: string;
  };
  accommodations: {
    badge: string;
    title: string;
  };
};

export type BlogsPageContent = {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  filters: {
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    availableNowLabel: string;
    availableNowSubtitle: string;
  };
  defaults: {
    posts: BlogPost[];
    emptyTitle: string;
    emptySubtitle: string;
  };
  composer: {
    badge: string;
    title: string;
    loggedOutTitle: string;
    loggedOutSubtitle: string;
    loginButton: string;
    registerButton: string;
    titleLabel: string;
    categoryLabel: string;
    excerptLabel: string;
    contentLabel: string;
    imageLabel: string;
    publishLabel: string;
  };
};

export type SitePagesContent = {
  home: HomeContent;
  about: AboutPageContent;
  explore: ExplorePageContent;
  whyChooseUsPage: WhyChooseUsPageContent;
  blogs: BlogsPageContent;
  contact: ContactPageContent;
};

export const defaultSitePagesContent: SitePagesContent = {
  home: defaultHomeContent,
  about: {
    hero: {
      badge: 'About WFRemote',
      title: 'Turn your travel into an experience that pays.',
      subtitle:
        'WFRemote is a work-and-explore platform designed for people who want to travel, experience new places, and earn at the same time. We help people discover temporary, location-based work opportunities in the places they want to visit.',
    },
    about: {
      title: 'About Us',
      paragraphs: [
        'WFRemote is a work-and-explore platform designed for people who want to travel, experience new places, and earn at the same time. We believe that exploring the world should not be limited by finances or long-term commitments. That is why WFRemote connects individuals with temporary, location-based work opportunities in the places they want to visit.',
        'Whether you are a traveler seeking short-term jobs, a student looking for real-world experience, or someone who simply wants a change of environment, WFRemote makes it possible to work wherever you go. From small local businesses to unique project-based roles, our platform helps you find flexible work that fits your journey.',
        'At the same time, WFRemote supports businesses and individuals by providing access to reliable, short-term talent exactly when and where they need it. This creates a win-win ecosystem where explorers gain experience and income, while businesses get work done efficiently.',
      ],
    },
    why: {
      title: 'Why WFRemote?',
      items: [
        'Explore new places while earning',
        'Find flexible, temporary jobs',
        'Connect with local businesses easily',
        'Quick and simple job matching',
      ],
    },
    mission: {
      label: 'Our Mission',
      title: 'Work freely. Explore deeply.',
      paragraphs: [
        'WFRemote is an innovative platform designed for digital nomads, freelancers, and remote workers who want to explore the diverse landscapes and vibrant culture of India while maintaining their professional productivity.',
        'We believe that work does not have to be confined to a single location. Our mission is to connect remote workers with inspiring workspaces across India’s most beautiful and developing cities, enabling them to live their best lives while building meaningful careers.',
      ],
    },
    vision: {
      label: 'Our Vision',
      title: 'Every destination can become an opportunity.',
      body:
        'To create a future where work is not tied to one place, and exploration is not limited by money, where every destination becomes an opportunity.',
      joinLabel: 'Join WFRemote',
      joinText: 'Turn your travel into an experience that pays.',
    },
  },
  explore: {
    hero: {
      badge: 'Explore',
      title: 'Discover work-friendly destinations, flexible stays, and ready-to-book packages.',
      subtitle:
        'Explore curated workation packages across India with filters for budget, destination, category, and duration.',
    },
    filters: {
      searchLabel: 'Search',
      searchPlaceholder: 'Search packages or cities',
      categoryLabel: 'Category',
      destinationLabel: 'Destination',
      durationLabel: 'Duration',
      budgetLabel: 'Budget',
      sortLabel: 'Sort By',
      viewLabel: 'View',
      resultsLabel: 'Results',
    },
    list: {
      packages: explorePackages,
      emptyTitle: 'No packages match your filters',
      emptySubtitle: 'Try changing the destination, budget, or duration to see more options.',
    },
    accommodations: {
      badge: 'Accommodations',
      title: 'Admin-created stays and accommodation options',
    },
  },
  whyChooseUsPage: {
    hero: {
      title: 'Why Choose WFRemote',
      subtitle: 'Trusted support, flexible travel-work options, and reliable experiences across India.',
    },
    cards: defaultHomeContent.whyChooseUs,
  },
  blogs: {
    hero: {
      badge: 'Blogs',
      title: 'Read travel and remote-work stories freely. Log in only when you want to publish.',
      subtitle:
        'Anyone can explore articles on WFRemote. Creating your own blog post is available once you are logged in.',
    },
    filters: {
      searchLabel: 'Search Blogs',
      searchPlaceholder: 'Search by title, excerpt, or author',
      categoryLabel: 'Category',
      availableNowLabel: 'Available now',
      availableNowSubtitle: 'public blog posts ready to read',
    },
    defaults: {
      posts: defaultBlogPosts,
      emptyTitle: 'No blog posts match this filter',
      emptySubtitle: 'Try another category or clear your search to see more articles.',
    },
    composer: {
      badge: 'Write a blog',
      title: 'Share your experience on WFRemote',
      loggedOutTitle: 'Login is needed only to write a blog',
      loggedOutSubtitle:
        'You can read every article on this page without an account. To publish your own story, please log in first.',
      loginButton: 'Login to Write',
      registerButton: 'Create Account',
      titleLabel: 'Blog Title',
      categoryLabel: 'Category',
      excerptLabel: 'Short Excerpt',
      contentLabel: 'Full Blog Content',
      imageLabel: 'Cover Image',
      publishLabel: 'Publish Blog',
    },
  },
  contact: {
    hero: {
      badge: 'Contact Us',
      title: 'Let’s help you work, travel, and explore with confidence.',
      subtitle:
        'Whether you want help finding opportunities, connecting with local businesses, or understanding how WFRemote works, our team is here to help.',
    },
    contactPanel: {
      title: 'Get in touch',
      subtitle:
        'We usually reply within one business day. Share a few details and we’ll point you in the right direction quickly.',
      items: [
        {
          title: 'Email Us',
          value: 'hello@wfremote.in',
          description: 'Reach out for partnerships, support, or general questions.',
          icon: 'mail',
        },
        {
          title: 'Call Support',
          value: '+91 98765 43210',
          description: 'Talk to our team for urgent booking or workspace help.',
          icon: 'phone',
        },
        {
          title: 'Visit Us',
          value: 'Bengaluru, India',
          description: 'Built for remote workers, travelers, and growing local businesses.',
          icon: 'mapPin',
        },
      ],
    },
    whyContact: {
      title: 'Why contact WFRemote?',
      items: [
        'Get help with temporary jobs, travel-friendly work, and platform support.',
        'Connect faster with opportunities that match your location and journey.',
        'Receive guidance for partnerships, hiring needs, and remote-work plans.',
      ],
    },
    form: {
      badge: 'Send a message',
      title: 'We’d love to hear from you',
      subtitle: 'Fill out the form below and our team will get back to you soon.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'Enter your email',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'What would you like help with?',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us a little more about your question or requirement',
      consentText: 'By sending this form, you agree to be contacted by the WFRemote team.',
      submitLabel: 'Send Message',
    },
  },
};
