/**
 * Centralised brand configuration.
 *
 * ⚠️  Fields marked PLACEHOLDER must be replaced with verified Cafe Milano
 *     business details before launch. They render with a visible "to be confirmed"
 *     treatment so nothing invented is presented as fact.
 */
export const site = {
  name: 'Cafe Milano',
  tagline: '100% Nepalese Coffee',
  description:
    'Cafe Milano brings carefully selected coffee and exceptional coffee experiences closer to Nepal. Discover our coffee and the upcoming Cafe Milano Coffee Experience Center.',
  url: (import.meta.env.VITE_SITE_URL || 'https://www.example.com').replace(/\/$/, ''),
  logo: {
    // The official logo, supplied by Cafe Milano (background made transparent, proportions preserved).
    src: '/brand/cafe-milano-logo-640.webp',
    fallback: '/brand/cafe-milano-logo-640.png',
    full: '/brand/cafe-milano-logo.webp',
    width: 640,
    height: 175,
    alt: 'Cafe Milano — 100% Nepalese Coffee',
  },
  contact: {
    // PLACEHOLDER — replace with real details.
    email: null, // e.g. 'hello@cafemilano.com.np'
    businessEmail: null, // e.g. 'business@cafemilano.com.np'
    phone: null, // e.g. '+977 1 ...'
    address: null, // e.g. 'Street, Kathmandu, Nepal'
    hours: null, // e.g. 'Sunday–Friday, 9:00–18:00'
    mapEmbedUrl: null, // Google Maps embed URL once the address is confirmed
    country: 'Nepal',
  },
  social: [
    // PLACEHOLDER — set `url` to the official profile URLs. Links with url: null render as "coming soon".
    { label: 'Instagram', icon: 'instagram', url: null },
    { label: 'Facebook', icon: 'facebook', url: null },
    { label: 'TikTok', icon: 'tiktok', url: null },
    { label: 'LinkedIn', icon: 'linkedin', url: null },
  ],
};

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Coffee', to: '/our-coffee' },
  { label: 'Experience Center', to: '/experience-center' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const businessCta = { label: 'Business Enquiry', to: '/contact#business-enquiry' };

export const placeholderText = 'To be confirmed';
