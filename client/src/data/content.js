/**
 * Centralised website copy. Edit text here without touching layout components.
 * Anything marked [PLACEHOLDER] needs verified business information before launch.
 */
export const home = {
  hero: {
    eyebrow: 'Cafe Milano · 100% Nepalese Coffee',
    headline: ['Discover', 'the', 'World', 'of', { text: 'Exceptional', accent: true }, 'Coffee.'],
    subheadline: 'Bringing Exceptional Coffee Experiences Closer to Nepal.',
    description:
      'Explore carefully selected coffee and discover a world of exceptional taste, quality and craftsmanship with Cafe Milano.',
    primaryCta: { label: 'Explore Our Coffee', to: '/our-coffee' },
    secondaryCta: { label: 'Discover Our Story', to: '/about' },
  },
  intro: {
    eyebrow: 'Our Philosophy',
    title: ['More Than Coffee.', { text: 'A Passion for Every Cup.', accent: true }],
    lead: 'Cafe Milano exists for people who believe a cup of coffee can be something more: a moment of care, craft and connection.',
    body:
      'We select coffee with attention to quality and character, and we bring it to Nepal with the same respect it receives at origin. From the first aroma to the last sip, every step matters.',
    note: '[PLACEHOLDER] Replace with Cafe Milano’s approved brand introduction.',
    cta: { label: 'Discover More', to: '/about' },
  },
  coffee: {
    eyebrow: 'The Collection',
    title: ['Explore Our', { text: 'Coffee Collection.', accent: true }],
    description: 'A considered selection of coffee for home, hospitality and business. Product details shown here are samples awaiting confirmation.',
    cta: { label: 'Explore Our Collection', to: '/our-coffee' },
  },
  experience: {
    eyebrow: 'Cafe Milano Coffee Experience Center',
    label: 'Coming Soon',
    title: ['A New Way to', { text: 'Experience Coffee.', accent: true }],
    description:
      'Something special is brewing. Discover a dedicated space to explore, taste and experience the world of coffee. Coming soon with Cafe Milano.',
    cta: { label: 'Stay Updated', to: '/experience-center#notify' },
  },
  why: {
    eyebrow: 'Why Cafe Milano',
    title: ['Why Choose', { text: 'Cafe Milano?', accent: true }],
    items: [
      {
        icon: 'bean',
        title: 'Carefully Selected Coffee',
        text: 'Every coffee we offer is chosen for its character, consistency and the experience it creates in the cup.',
      },
      {
        icon: 'leaf',
        title: 'Quality-Focused Sourcing',
        text: 'We approach sourcing with care and attention to quality, from selection through to delivery.',
      },
      {
        icon: 'flame',
        title: 'Coffee Expertise',
        text: 'A genuine passion for coffee guides how we select, present and share it with our customers and partners.',
      },
      {
        icon: 'mountain',
        title: 'Bringing Better Coffee Experiences to Nepal',
        text: 'Our goal is simple: to make exceptional coffee experiences more accessible across Nepal.',
      },
    ],
  },
  gallery: {
    eyebrow: 'Coffee Gallery',
    title: ['The Art of', { text: 'Coffee.', accent: true }],
    cta: { label: 'View the Gallery', to: '/gallery' },
  },
  business: {
    eyebrow: 'Business & Wholesale',
    title: ['Let’s Build Something', { text: 'Exceptional Together.', accent: true }],
    description: 'Interested in our coffee products or business opportunities? Connect with Cafe Milano.',
    categories: [
      { value: 'wholesale', label: 'Wholesale Enquiries', text: 'Coffee supply for cafés, hotels, restaurants and offices.' },
      { value: 'distribution', label: 'Distribution Enquiries', text: 'Opportunities to distribute Cafe Milano products.' },
      { value: 'partnership', label: 'Retail & Business Partnerships', text: 'Collaborations with retailers and brands.' },
      { value: 'general', label: 'General Enquiries', text: 'Anything else you would like to discuss with us.' },
    ],
  },
  finalCta: {
    title: ['Every Great Experience', { text: 'Begins With Coffee.', accent: true }],
    description: 'Discover Cafe Milano.',
    primary: { label: 'Explore Our Coffee', to: '/our-coffee' },
    secondary: { label: 'Contact Us', to: '/contact' },
  },
};

export const about = {
  hero: {
    eyebrow: 'About Cafe Milano',
    title: ['Coffee, Considered', { text: 'With Care.', accent: true }],
    description: 'An importer of coffee and a curator of coffee experiences, bringing exceptional coffee closer to Nepal.',
  },
  story: {
    eyebrow: 'Our Story',
    title: ['Where Our', { text: 'Story Begins.', accent: true }],
    paragraphs: [
      '[PLACEHOLDER] This space is reserved for the Cafe Milano story: how the company began, the people behind it and what inspired it. Please supply the approved story so it can be told accurately.',
      'Until then, what we can say is simple: Cafe Milano is built on a love of good coffee and a belief that people in Nepal deserve access to exceptional coffee experiences.',
    ],
  },
  philosophy: {
    eyebrow: 'Our Philosophy',
    title: ['Quality Is a', { text: 'Daily Practice.', accent: true }],
    text: 'We believe great coffee is the sum of many careful decisions. We take the time to choose well, handle well and share well, so that every cup reflects the care that went into it.',
  },
  commitment: {
    eyebrow: 'Our Commitment to Coffee',
    items: [
      { title: 'Selection', text: 'Choosing coffee for character, freshness and consistency.' },
      { title: 'Care', text: 'Respecting coffee at every step between origin and cup.' },
      { title: 'Knowledge', text: 'Sharing what we learn so more people can enjoy coffee fully.' },
    ],
  },
  values: {
    eyebrow: 'Brand Values',
    title: ['What We', { text: 'Stand For.', accent: true }],
    items: [
      { title: 'Integrity', text: 'Honest information about our coffee, always.' },
      { title: 'Craft', text: 'Attention to detail in everything we do.' },
      { title: 'Warmth', text: 'Coffee is about people. We welcome everyone.' },
      { title: 'Curiosity', text: 'There is always more to discover in coffee.' },
    ],
  },
};

export const experience = {
  hero: {
    eyebrow: 'Cafe Milano Coffee Experience Center',
    title: ['A New Way to', { text: 'Experience Coffee.', accent: true }],
    description:
      'Something special is brewing. Discover a dedicated space to explore, taste and experience the world of coffee. Coming soon with Cafe Milano.',
  },
  concept: {
    eyebrow: 'The Concept',
    title: ['A Space Dedicated to', { text: 'Coffee Culture.', accent: true }],
    paragraphs: [
      'The Cafe Milano Coffee Experience Center is being designed as a place to slow down and discover coffee: how it is grown, roasted, brewed and enjoyed.',
      'More details will be shared as the project develops. Imagery on this page is conceptual and does not show the final space.',
    ],
  },
  // Planned categories — subject to business confirmation.
  categories: [
    { icon: 'coffee', value: 'tasting', title: 'Coffee Tasting', text: 'Guided tastings to explore aroma, body and flavour.' },
    { icon: 'droplets', value: 'brewing', title: 'Brewing Demonstrations', text: 'Espresso and manual brewing methods, shown step by step.' },
    { icon: 'graduation', value: 'education', title: 'Coffee Education', text: 'Learning experiences for enthusiasts and professionals.' },
    { icon: 'machine', value: 'equipment', title: 'Coffee Equipment', text: 'A closer look at professional and home coffee equipment.' },
    { icon: 'users', value: 'community', title: 'Culture & Community', text: 'A gathering place for people who love coffee.' },
  ],
  categoriesNote: 'Planned experiences are indicative and subject to confirmation.',
};
