/**
 * Technical site settings that are not edited in the admin.
 * All visible text, contact details, menu links and photos live in src/content/defaults.js
 * and are edited in Admin → Website content.
 */
export const siteUrl = (import.meta.env.VITE_SITE_URL || 'https://www.example.com').replace(/\/$/, '');

// The official logo, supplied by Cafe Milano (background made transparent, proportions preserved).
// Used whenever no replacement logo has been uploaded in Admin → Brand & menu.
export const officialLogo = {
  src: '/brand/cafe-milano-logo-640.webp',
  fallback: '/brand/cafe-milano-logo-640.png',
  full: '/brand/cafe-milano-logo.webp',
  width: 640,
  height: 175,
};

export const placeholderText = 'To be confirmed';
