/**
 * Sample content used to seed an empty database.
 *
 * IMPORTANT: every product below is a clearly-marked PLACEHOLDER (isPlaceholder: true).
 * Replace names, origins, roast levels and descriptions with verified Cafe Milano product
 * information via the admin dashboard (/admin/products) before launch.
 * Roast levels, flavour scores and brew methods are illustrative, so the filters and coffee finder
 * can be tried; they do not describe real coffees.
 * Photography is licensed stock (Unsplash) used for layout until brand photography is available.
 */
const u = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const products = [
  {
    name: 'Signature Espresso Blend',
    slug: 'sample-espresso-blend',
    origin: 'Origin to be confirmed',
    coffeeType: 'Whole bean · Espresso',
    roastLevel: 'medium-dark',
    shortDescription: 'Sample product. A placeholder for a house espresso blend, to be replaced with verified details.',
    description:
      'This is placeholder content for layout purposes. Replace with the verified product name, origin, processing method, roast profile and tasting notes supplied by Cafe Milano.',
    tastingNotes: ['Tasting note', 'Tasting note', 'Tasting note'],
    flavour: { body: 5, sweetness: 3, acidity: 2, bitterness: 4 },
    brewMethods: ['espresso', 'milk'],
    format: 'Pack size to be confirmed',
    image: { url: u('photo-1447933601403-0c6688de566e'), alt: 'Freshly roasted coffee beans (sample product image)' },
    isPlaceholder: true,
    featured: true,
    order: 1,
  },
  {
    name: 'Single Origin Selection',
    slug: 'sample-single-origin',
    origin: 'Origin to be confirmed',
    coffeeType: 'Whole bean · Filter & espresso',
    roastLevel: 'light',
    shortDescription: 'Sample product. A placeholder for a single-origin coffee, to be replaced with verified details.',
    description:
      'This is placeholder content for layout purposes. Replace with the verified product name, origin, processing method, roast profile and tasting notes supplied by Cafe Milano.',
    tastingNotes: ['Tasting note', 'Tasting note'],
    flavour: { body: 2, sweetness: 4, acidity: 5, bitterness: 1 },
    brewMethods: ['filter', 'french-press'],
    format: 'Pack size to be confirmed',
    image: { url: u('photo-1497935586351-b67a49e012bf'), alt: 'Espresso preparation with coffee beans (sample product image)' },
    isPlaceholder: true,
    featured: true,
    order: 2,
  },
  {
    name: 'Ground Coffee Selection',
    slug: 'sample-ground-coffee',
    origin: 'Origin to be confirmed',
    coffeeType: 'Ground · Filter',
    roastLevel: 'medium',
    shortDescription: 'Sample product. A placeholder for a ground coffee, to be replaced with verified details.',
    description:
      'This is placeholder content for layout purposes. Replace with the verified product name, origin, grind size, roast profile and tasting notes supplied by Cafe Milano.',
    tastingNotes: ['Tasting note', 'Tasting note'],
    flavour: { body: 3, sweetness: 4, acidity: 3, bitterness: 2 },
    brewMethods: ['filter', 'french-press'],
    format: 'Pack size to be confirmed',
    image: { url: u('photo-1514432324607-a09d9b4aefdd'), alt: 'Brewed coffee with crema (sample product image)' },
    isPlaceholder: true,
    featured: true,
    order: 3,
  },
  {
    name: 'Professional Café Range',
    slug: 'sample-professional-range',
    origin: 'Origin to be confirmed',
    coffeeType: 'Whole bean · Wholesale',
    roastLevel: 'dark',
    shortDescription: 'Sample product. A placeholder for a wholesale and hospitality coffee range.',
    description:
      'This is placeholder content for layout purposes. Replace with verified details of Cafe Milano wholesale and hospitality products.',
    tastingNotes: ['Tasting note', 'Tasting note'],
    flavour: { body: 5, sweetness: 2, acidity: 1, bitterness: 5 },
    brewMethods: ['espresso', 'milk'],
    format: 'Wholesale pack size to be confirmed',
    image: { url: u('photo-1511920170033-f8396924c348'), alt: 'Portafilters with ground coffee and beans (sample product image)' },
    isPlaceholder: true,
    featured: false,
    order: 4,
  },
];

export const gallery = [
  { title: 'Hand-poured', alt: 'Coffee being hand-poured over a filter at a brewing bar', image: u('photo-1442512595331-e89e73853f31', 1200), category: 'brewing', aspect: 'landscape', order: 1 },
  { title: 'Whole bean', alt: 'Close-up of freshly roasted coffee beans', image: u('photo-1447933601403-0c6688de566e', 1200), category: 'products', aspect: 'portrait', order: 2 },
  { title: 'Shared moments', alt: 'Friends sharing cups of coffee', image: u('photo-1495474472287-4d71bcdd2085', 1200), category: 'brand', aspect: 'square', order: 3 },
  { title: 'Latte art', alt: 'Hands holding a cup of coffee with latte art', image: u('photo-1495774856032-8b90bbb32b32', 1200), category: 'coffee', aspect: 'portrait', order: 4 },
  { title: 'Espresso preparation', alt: 'Espresso preparation with ground coffee, beans, a portafilter and a latte', image: u('photo-1497935586351-b67a49e012bf', 1200), category: 'brewing', aspect: 'landscape', order: 5 },
  { title: 'Experience Center concept', alt: 'Bright, modern coffee space with seating — conceptual reference', image: u('photo-1554118811-1e0d58224f24', 1400), category: 'experience-center', aspect: 'landscape', isConceptual: true, order: 6 },
  { title: 'The crema', alt: 'Freshly brewed coffee with crema, seen from above', image: u('photo-1514432324607-a09d9b4aefdd', 1200), category: 'coffee', aspect: 'square', order: 7 },
  { title: 'Coffee bar concept', alt: 'Warm coffee bar interior with pendant lights — conceptual reference', image: u('photo-1501339847302-ac426a4a7cbb', 1400), category: 'experience-center', aspect: 'portrait', isConceptual: true, order: 8 },
  { title: 'Café table', alt: 'Cups of coffee with latte art on a café table', image: u('photo-1509042239860-f550ce710b93', 1200), category: 'brand', aspect: 'landscape', order: 9 },
  { title: 'Grind & extraction', alt: 'Portafilters holding ground coffee, whole beans and a latte', image: u('photo-1511920170033-f8396924c348', 1200), category: 'products', aspect: 'portrait', order: 10 },
  { title: 'A quiet cup', alt: 'A cup of coffee on a dark stone surface', image: u('photo-1510591509098-f4fdc6d0ff04', 1200), category: 'coffee', aspect: 'square', order: 11 },
];
