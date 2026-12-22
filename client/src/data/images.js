/**
 * Central image library.
 *
 * Photography is licensed stock from Unsplash (https://unsplash.com/license), used for
 * art direction until Cafe Milano brand photography is available. Replace any entry
 * with a local file in /public/images/... or an uploaded asset — every component reads from here.
 *
 * `conceptual: true` marks imagery that illustrates an idea (e.g. the Experience Center)
 * rather than showing a real Cafe Milano space.
 */
const unsplash = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const img = (id, alt, extra = {}) => ({
  src: unsplash(id, 1600),
  srcSet: [640, 960, 1280, 1600, 2200].map((w) => `${unsplash(id, w)} ${w}w`).join(', '),
  alt,
  ...extra,
});

export const images = {
  heroPour: img('photo-1442512595331-e89e73853f31', 'Coffee being hand-poured over a filter at a brewing bar'),
  heroBeans: img('photo-1447933601403-0c6688de566e', 'Close-up of freshly roasted coffee beans'),
  latteArt: img('photo-1495774856032-8b90bbb32b32', 'Hands holding a cup of coffee with latte art'),
  cupAndBeans: img('photo-1497935586351-b67a49e012bf', 'Espresso preparation with ground coffee, beans, a portafilter and a latte'),
  blackCup: img('photo-1514432324607-a09d9b4aefdd', 'Freshly brewed coffee with crema, seen from above'),
  beansCup: img('photo-1511920170033-f8396924c348', 'Portafilters holding ground coffee, whole beans and a latte'),
  pourOver: img('photo-1510591509098-f4fdc6d0ff04', 'A cup of coffee on a dark stone surface'),
  cups: img('photo-1495474472287-4d71bcdd2085', 'Friends sharing cups of coffee'),
  overhead: img('photo-1509042239860-f550ce710b93', 'Cups of coffee with latte art on a café table'),
  beanSack: img('photo-1524350876685-274059332603', 'Burlap sack filled with dark roasted coffee beans'),
  steamingCup: img('photo-1518057111178-44a106bad636', 'Hand holding a steaming cup of coffee outdoors'),
  tastingTable: img('photo-1498804103079-a6351b050096', 'Cups of coffee, from black to milky, in a circle on a wooden table'),
  gardenLattes: img('photo-1507133750040-4a8f57021571', 'Two cups of latte art on a wooden table among green leaves'),
  interior: img('photo-1554118811-1e0d58224f24', 'Bright, modern coffee space with seating — conceptual reference', { conceptual: true }),
  interior2: img('photo-1501339847302-ac426a4a7cbb', 'Warm coffee bar interior with pendant lights — conceptual reference', { conceptual: true }),
};
