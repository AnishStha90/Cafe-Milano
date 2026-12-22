export const ENQUIRY_STATUSES = ['new', 'in-progress', 'resolved', 'archived'];

export const BUSINESS_ENQUIRY_TYPES = ['wholesale', 'distribution', 'partnership', 'general'];

export const GALLERY_CATEGORIES = ['coffee', 'products', 'brewing', 'experience-center', 'brand'];

export const ROAST_LEVELS = ['light', 'medium-light', 'medium', 'medium-dark', 'dark', 'to-be-confirmed'];

export const BREW_METHODS = ['espresso', 'milk', 'filter', 'french-press'];

// Each is scored 1 (low) to 5 (high), or null when not known yet.
export const FLAVOUR_KEYS = ['body', 'sweetness', 'acidity', 'bitterness'];

export const EXPERIENCE_INTERESTS = ['tasting', 'brewing', 'education', 'equipment', 'community'];

export const ADMIN_ROLES = ['admin', 'editor'];

// Editable website content sections (see client/src/content/defaults.js).
export const CONTENT_SECTIONS = [
  'general', 'contact', 'footer', 'home', 'business', 'about', 'ourCoffee', 'experience', 'galleryPage', 'contactPage', 'notFound',
];
