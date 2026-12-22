/**
 * Default website content.
 *
 * Every piece of text and every photograph on the public site starts here and can be
 * overridden from Admin → Website content. What an admin saves is stored in MongoDB
 * (collection `sitecontents`) and merged over these defaults at runtime, so this file
 * is only the starting point and the "Reset to default" target.
 *
 * Headlines use *asterisks* around the words shown in the red italic accent style,
 * e.g. "Discover the World of *Exceptional* Coffee."
 *
 * Anything marked [PLACEHOLDER] needs verified business information before launch.
 */
import { images } from '../data/images.js';

const pic = (image) => ({ src: image.src, alt: image.alt });

export const defaultContent = {
  general: {
    siteName: 'Cafe Milano',
    tagline: '100% Nepalese Coffee',
    seoDescription:
      'Cafe Milano offers 100% Nepalese coffee, carefully selected. Discover our coffee and the upcoming Cafe Milano Coffee Experience Center.',
    logo: { src: '', alt: 'Cafe Milano — 100% Nepalese Coffee' },
    shareImage: { src: '/og-image.jpg', alt: 'Cafe Milano' },
    businessCta: { label: 'Business Enquiry', to: '/contact#business-enquiry' },
    navigation: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Our Coffee', to: '/our-coffee' },
      { label: 'Experience Center', to: '/experience-center' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Contact', to: '/contact' },
    ],
  },

  contact: {
    // [PLACEHOLDER] Empty values show "To be confirmed" on the site.
    address: '',
    email: '',
    businessEmail: '',
    phone: '',
    hours: '',
    mapEmbedUrl: '',
    instagram: '',
    facebook: '',
    tiktok: '',
    linkedin: '',
  },

  footer: {
    about: '100% Nepalese coffee, carefully selected and shared with care.',
    exploreHeading: 'Explore',
    coffeeHeading: 'Coffee',
    coffeeLinks: [
      { label: 'Our Coffee', to: '/our-coffee' },
      { label: 'The Collection', to: '/our-coffee#collection' },
      { label: 'Experience Center', to: '/experience-center' },
      { label: 'Launch Updates', to: '/experience-center#notify' },
    ],
    businessHeading: 'Business',
    businessText: 'Wholesale, distribution and partnership enquiries are welcome.',
    businessLink: { label: 'Enquire', to: '/contact#business-enquiry' },
    contactHeading: 'Contact',
    newsletterTitle: 'Newsletter',
    copyright: '© {year} Cafe Milano. All rights reserved.',
  },

  home: {
    hero: {
      eyebrow: 'Cafe Milano · 100% Nepalese Coffee',
      headline: 'Discover the World of *Exceptional* Coffee.',
      subheadline: '100% Nepalese Coffee, Selected With Care.',
      description:
        'Explore carefully selected coffee and discover a world of exceptional taste, quality and craftsmanship with Cafe Milano.',
      primaryCta: { label: 'Explore Our Coffee', to: '/our-coffee' },
      secondaryCta: { label: 'Discover Our Story', to: '/about' },
      image: pic(images.heroPour),
      sideText: '100% Nepalese Coffee',
      badgeText: '100% Nepalese Coffee · Cafe Milano · ',
    },
    tickers: {
      first: ['100% Nepalese Coffee', 'Espresso', 'Carefully Selected', 'Experience Center', 'Wholesale', 'Crafted With Care'],
    },
    intro: {
      eyebrow: 'Our Philosophy',
      title: 'More Than Coffee. *A Passion for Every Cup.*',
      lead: 'Cafe Milano exists for people who believe a cup of coffee can be something more: a moment of care, craft and connection.',
      body:
        'Our coffee is 100% Nepalese. We select it with attention to quality and character, and we treat it with respect at every step. From the first aroma to the last sip, every detail matters.',
      cta: { label: 'Discover More', to: '/about' },
      sideText: 'Selected with care',
      imageMain: pic(images.beanSack),
      imageSmall: pic(images.steamingCup),
    },
    coffee: {
      eyebrow: 'The Collection',
      title: 'Explore Our *Coffee Collection.*',
      description:
        'A considered selection of coffee for home, hospitality and business. Product details shown here are samples awaiting confirmation.',
      cta: { label: 'Explore Our Collection', to: '/our-coffee' },
      finderCta: { label: 'Find Your Coffee', to: '/our-coffee#find-your-coffee' },
    },
    experience: {
      eyebrow: 'Cafe Milano Coffee Experience Center',
      label: 'Coming Soon',
      title: 'A New Way to *Experience Coffee.*',
      description:
        'Something special is brewing. Discover a dedicated space to explore, taste and experience the world of coffee. Coming soon with Cafe Milano.',
      cta: { label: 'Stay Updated', to: '/experience-center#notify' },
      secondaryCta: { label: 'Learn More', to: '/experience-center' },
      image: pic(images.interior),
      imageLabel: 'Conceptual visual',
      backgroundWord: 'Coming Soon · Coming Soon',
    },
    why: {
      eyebrow: 'Why Cafe Milano',
      title: 'Why Choose *Cafe Milano?*',
      image: pic(images.tastingTable),
      items: [
        { icon: 'bean', title: 'Carefully Selected Coffee', text: 'Every coffee we offer is chosen for its character, consistency and the experience it creates in the cup.' },
        { icon: 'leaf', title: 'Quality-Focused Sourcing', text: 'We approach sourcing with care and attention to quality, from selection through to delivery.' },
        { icon: 'flame', title: 'Coffee Expertise', text: 'A genuine passion for coffee guides how we select, present and share it with our customers and partners.' },
        { icon: 'mountain', title: '100% Nepalese Coffee', text: 'Our goal is simple: to share exceptional coffee from Nepal with more people.' },
      ],
    },
    gallery: {
      eyebrow: 'Coffee Gallery',
      title: 'The Art of *Coffee.*',
      cta: { label: 'View the Gallery', to: '/gallery' },
    },
    finalCta: {
      title: 'Every Great Experience *Begins With Coffee.*',
      description: 'Discover Cafe Milano.',
      primary: { label: 'Explore Our Coffee', to: '/our-coffee' },
      secondary: { label: 'Contact Us', to: '/contact' },
      image: pic(images.gardenLattes),
    },
  },

  business: {
    eyebrow: 'Business & Wholesale',
    title: 'Let’s Build Something *Exceptional Together.*',
    description: 'Interested in our coffee products or business opportunities? Connect with Cafe Milano.',
    homeCta: { label: 'Send a Business Enquiry', to: '/contact#business-enquiry' },
    categories: {
      wholesale: { label: 'Wholesale Enquiries', text: 'Coffee supply for cafés, hotels, restaurants and offices.' },
      distribution: { label: 'Distribution Enquiries', text: 'Opportunities to distribute Cafe Milano products.' },
      partnership: { label: 'Retail & Business Partnerships', text: 'Collaborations with retailers and brands.' },
      general: { label: 'General Enquiries', text: 'Anything else you would like to discuss with us.' },
    },
    formEyebrow: 'Enquiry form',
    formTitle: 'Tell us about your business.',
    emailPrompt: 'Prefer email?',
  },

  about: {
    seoTitle: 'About Us',
    seoDescription: 'Cafe Milano offers 100% Nepalese coffee, carefully selected, and is preparing the Cafe Milano Coffee Experience Center.',
    hero: {
      eyebrow: 'About Cafe Milano',
      title: 'Coffee, Considered *With Care.*',
      description: '100% Nepalese coffee, chosen for quality and character and shared with care.',
      image: pic(images.latteArt),
    },
    story: {
      eyebrow: 'Our Story',
      title: 'Where Our *Story Begins.*',
      paragraphs: [
        '[PLACEHOLDER] This space is reserved for the Cafe Milano story: how the company began, the people behind it and what inspired it. Please supply the approved story so it can be told accurately.',
        'Until then, what we can say is simple: Cafe Milano is built on a love of good coffee and a belief that people in Nepal deserve access to exceptional coffee experiences.',
      ],
      quote: '“A cup of coffee can be something more.”',
      imageMain: pic(images.heroBeans),
      imageSmall: pic(images.blackCup),
    },
    philosophy: {
      eyebrow: 'Our Philosophy',
      title: 'Quality Is a *Daily Practice.*',
      text: 'We believe great coffee is the sum of many careful decisions. We take the time to choose well, handle well and share well, so that every cup reflects the care that went into it.',
    },
    commitment: {
      eyebrow: 'Our Commitment to Coffee',
      image: pic(images.pourOver),
      items: [
        { title: 'Selection', text: 'Choosing coffee for character, freshness and consistency.' },
        { title: 'Care', text: 'Respecting coffee at every step between origin and cup.' },
        { title: 'Knowledge', text: 'Sharing what we learn so more people can enjoy coffee fully.' },
      ],
    },
    values: {
      eyebrow: 'Brand Values',
      title: 'What We *Stand For.*',
      items: [
        { title: 'Integrity', text: 'Honest information about our coffee, always.' },
        { title: 'Craft', text: 'Attention to detail in everything we do.' },
        { title: 'Warmth', text: 'Coffee is about people. We welcome everyone.' },
        { title: 'Curiosity', text: 'There is always more to discover in coffee.' },
      ],
    },
    finalCta: {
      title: 'Discover Coffee *With Cafe Milano.*',
      description: 'Explore our collection',
      primary: { label: 'Explore Our Coffee', to: '/our-coffee' },
      secondary: { label: 'Contact Us', to: '/contact' },
      image: pic(images.blackCup),
    },
  },

  ourCoffee: {
    seoTitle: 'Our Coffee',
    seoDescription: 'Explore the Cafe Milano coffee collection: carefully selected coffee for home, hospitality and business in Nepal.',
    hero: {
      eyebrow: 'Our Coffee',
      title: 'The Cafe Milano *Collection.*',
      description: 'Carefully selected coffee for home, hospitality and business, presented with honest information about every cup.',
      image: pic(images.heroBeans),
    },
    approach: {
      eyebrow: 'Our Approach',
      title: 'Coffee Chosen for *Character.*',
      pillars: [
        { title: 'Origin', text: 'Where each coffee comes from will be listed once verified.' },
        { title: 'Roast', text: 'Roast levels are shown for every coffee as they are confirmed.' },
        { title: 'Brewing', text: 'Guidance on brewing each coffee at home or in a café.' },
      ],
    },
    finder: {
      eyebrow: 'Coffee Finder',
      title: 'Find *Your Coffee.*',
      description: 'Answer three quick questions and we will suggest a coffee from the collection.',
      brewQuestion: 'How do you make your coffee?',
      strengthQuestion: 'How strong do you like it?',
      tasteQuestion: 'Which taste sounds best?',
      resultHeading: 'We suggest',
    },
    collectionHeading: 'The collection',
    noMatches: 'No coffees match these filters.',
    sampleNote: 'Products marked as samples are placeholders until verified Cafe Milano product details are added.',
    detail: {
      eyebrow: 'Cafe Milano Coffee',
      backLink: 'All coffee',
      enquireCta: { label: 'Enquire About This Coffee', to: '/contact#business-enquiry' },
      backCta: 'Back to Collection',
      tastingNotesHeading: 'Tasting notes',
      flavourHeading: 'Flavour profile',
      relatedHeading: 'More from the *collection*',
    },
    finalCta: {
      title: 'Coffee for Your *Business.*',
      description: 'Wholesale & partnerships',
      primary: { label: 'Business Enquiry', to: '/contact#business-enquiry' },
      secondary: { label: 'Contact Us', to: '/contact' },
      image: pic(images.cups),
    },
  },

  experience: {
    seoTitle: 'Experience Center — Launching Soon',
    seoDescription:
      'The Cafe Milano Coffee Experience Center is coming soon: a dedicated space to explore, taste and experience the world of coffee. Sign up for launch updates.',
    hero: {
      eyebrow: 'Cafe Milano Coffee Experience Center',
      title: 'A New Way to *Experience Coffee.*',
      description:
        'Something special is brewing. Discover a dedicated space to explore, taste and experience the world of coffee. Coming soon with Cafe Milano.',
      badge: 'Launching Soon',
      cta: 'Stay Updated',
      image: pic(images.interior2),
      imageLabel: 'Conceptual visual',
    },
    announcement: {
      bigWord: 'Coming',
      accentWord: 'soon',
      leftNote: 'Launch date to be announced.',
      rightNote: 'Location details will be shared closer to opening.',
    },
    concept: {
      eyebrow: 'The Concept',
      title: 'A Space Dedicated to *Coffee Culture.*',
      paragraphs: [
        'The Cafe Milano Coffee Experience Center is being designed as a place to slow down and discover coffee: how it is grown, roasted, brewed and enjoyed.',
        'More details will be shared as the project develops. Imagery on this page is conceptual and does not show the final space.',
      ],
      imageMain: pic(images.interior),
      imageSmall: pic(images.heroPour),
      imageNote: 'Conceptual visuals — not the final space',
    },
    planned: {
      eyebrow: 'Planned Experiences',
      title: 'What You May *Discover.*',
      badge: 'Subject to confirmation',
      note: 'Planned experiences are indicative and subject to confirmation.',
      // `value` links each card to the launch-list interest checkbox; only the text is editable.
      items: [
        { icon: 'coffee', value: 'tasting', title: 'Coffee Tasting', text: 'Guided tastings to explore aroma, body and flavour.' },
        { icon: 'droplets', value: 'brewing', title: 'Brewing Demonstrations', text: 'Espresso and manual brewing methods, shown step by step.' },
        { icon: 'graduation', value: 'education', title: 'Coffee Education', text: 'Learning experiences for enthusiasts and professionals.' },
        { icon: 'machine', value: 'equipment', title: 'Coffee Equipment', text: 'A closer look at professional and home coffee equipment.' },
        { icon: 'users', value: 'community', title: 'Culture & Community', text: 'A gathering place for people who love coffee.' },
      ],
    },
    notify: {
      eyebrow: 'Launch Updates',
      title: 'Be the First *to Know.*',
      text: 'Leave your details and we will let you know as soon as the Cafe Milano Coffee Experience Center opens its doors.',
      image: pic(images.latteArt),
    },
    partner: {
      title: 'Interested in partnering on the *Experience Center?*',
      primary: { label: 'Business Enquiry', to: '/contact#business-enquiry' },
      secondary: { label: 'Contact Us', to: '/contact' },
    },
  },

  galleryPage: {
    seoTitle: 'Gallery',
    seoDescription: 'A visual journey through coffee: beans, brewing, craft and the upcoming Cafe Milano Coffee Experience Center.',
    eyebrow: 'Gallery',
    title: 'The Art *of Coffee.*',
    description: 'Beans, brewing, craft and the spaces where coffee is shared. Experience Center images are conceptual.',
    emptyText: 'No images in this category yet.',
    categories: {
      all: 'All',
      coffee: 'Coffee',
      products: 'Products',
      brewing: 'Brewing',
      'experience-center': 'Experience Center',
      brand: 'Brand',
    },
  },

  contactPage: {
    seoTitle: 'Contact Us',
    seoDescription: 'Get in touch with Cafe Milano for general, wholesale, distribution and partnership enquiries.',
    eyebrow: 'Contact',
    title: 'Let’s Talk *Coffee.*',
    description: 'Questions, ideas or business opportunities — we would love to hear from you.',
    formEyebrow: 'General enquiries',
    formTitle: 'Send us a *message.*',
    followLabel: 'Follow',
    mapComingTitle: 'Location coming soon',
    mapComingText: 'The map will appear here once the Cafe Milano address is confirmed.',
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'This cup is *empty.*',
    text: 'The page you are looking for has moved or no longer exists.',
    primary: { label: 'Back to Home', to: '/' },
    secondary: { label: 'Our Coffee', to: '/our-coffee' },
  },
};

export const CONTENT_SECTIONS = Object.keys(defaultContent);
