/**
 * Offline fallback for products and gallery.
 * The live site loads these from the API (MongoDB, managed in /admin). This copy is used
 * only if the API is unreachable, so pages never render empty.
 * Keep in sync with server/data/seedData.js.
 */
import { images } from './images.js';

const sample = {
  origin: 'Origin to be confirmed',
  format: 'Pack size to be confirmed',
  isPlaceholder: true,
  published: true,
};

export const fallbackProducts = [
  {
    ...sample,
    id: 'sample-espresso-blend',
    slug: 'sample-espresso-blend',
    name: 'Signature Espresso Blend',
    coffeeType: 'Whole bean · Espresso',
    shortDescription: 'Sample product. A placeholder for a house espresso blend, to be replaced with verified details.',
    description:
      'This is placeholder content for layout purposes. Replace with the verified product name, origin, processing method, roast profile and tasting notes supplied by Cafe Milano.',
    tastingNotes: ['Tasting note', 'Tasting note', 'Tasting note'],
    roastLevel: 'medium-dark',
    flavour: { body: 5, sweetness: 3, acidity: 2, bitterness: 4 },
    brewMethods: ['espresso', 'milk'],
    image: { url: images.heroBeans.src, alt: 'Freshly roasted coffee beans (sample product image)' },
    featured: true,
  },
  {
    ...sample,
    id: 'sample-single-origin',
    slug: 'sample-single-origin',
    name: 'Single Origin Selection',
    coffeeType: 'Whole bean · Filter & espresso',
    shortDescription: 'Sample product. A placeholder for a single-origin coffee, to be replaced with verified details.',
    description:
      'This is placeholder content for layout purposes. Replace with the verified product name, origin, processing method, roast profile and tasting notes supplied by Cafe Milano.',
    tastingNotes: ['Tasting note', 'Tasting note'],
    roastLevel: 'light',
    flavour: { body: 2, sweetness: 4, acidity: 5, bitterness: 1 },
    brewMethods: ['filter', 'french-press'],
    image: { url: images.cupAndBeans.src, alt: 'Espresso preparation with coffee beans (sample product image)' },
    featured: true,
  },
  {
    ...sample,
    id: 'sample-ground-coffee',
    slug: 'sample-ground-coffee',
    name: 'Ground Coffee Selection',
    coffeeType: 'Ground · Filter',
    shortDescription: 'Sample product. A placeholder for a ground coffee, to be replaced with verified details.',
    description:
      'This is placeholder content for layout purposes. Replace with the verified product name, origin, grind size, roast profile and tasting notes supplied by Cafe Milano.',
    tastingNotes: ['Tasting note', 'Tasting note'],
    roastLevel: 'medium',
    flavour: { body: 3, sweetness: 4, acidity: 3, bitterness: 2 },
    brewMethods: ['filter', 'french-press'],
    image: { url: images.blackCup.src, alt: 'Brewed coffee with crema (sample product image)' },
    featured: true,
  },
  {
    ...sample,
    id: 'sample-professional-range',
    slug: 'sample-professional-range',
    name: 'Professional Café Range',
    coffeeType: 'Whole bean · Wholesale',
    shortDescription: 'Sample product. A placeholder for a wholesale and hospitality coffee range.',
    description: 'This is placeholder content for layout purposes. Replace with verified details of Cafe Milano wholesale and hospitality products.',
    tastingNotes: ['Tasting note', 'Tasting note'],
    format: 'Wholesale pack size to be confirmed',
    roastLevel: 'dark',
    flavour: { body: 5, sweetness: 2, acidity: 1, bitterness: 5 },
    brewMethods: ['espresso', 'milk'],
    image: { url: images.beansCup.src, alt: 'Portafilters with ground coffee and beans (sample product image)' },
    featured: false,
  },
];

const g = (id, title, image, category, aspect, extra = {}) => ({
  id, title, alt: image.alt, image: image.src, category, aspect, published: true, ...extra,
});

export const fallbackGallery = [
  g('g1', 'Hand-poured', images.heroPour, 'brewing', 'landscape'),
  g('g2', 'Whole bean', images.heroBeans, 'products', 'portrait'),
  g('g3', 'Shared moments', images.cups, 'brand', 'square'),
  g('g4', 'Latte art', images.latteArt, 'coffee', 'portrait'),
  g('g5', 'Espresso preparation', images.cupAndBeans, 'brewing', 'landscape'),
  g('g6', 'Experience Center concept', images.interior, 'experience-center', 'landscape', { isConceptual: true }),
  g('g7', 'The crema', images.blackCup, 'coffee', 'square'),
  g('g8', 'Coffee bar concept', images.interior2, 'experience-center', 'portrait', { isConceptual: true }),
  g('g9', 'Café table', images.overhead, 'brand', 'landscape'),
  g('g10', 'Grind & extraction', images.beansCup, 'products', 'portrait'),
  g('g11', 'A quiet cup', images.pourOver, 'coffee', 'square'),
];

export const galleryCategories = [
  { value: 'all', label: 'All' },
  { value: 'coffee', label: 'Coffee' },
  { value: 'products', label: 'Products' },
  { value: 'brewing', label: 'Brewing' },
  { value: 'experience-center', label: 'Experience Center' },
  { value: 'brand', label: 'Brand' },
];
