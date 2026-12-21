/**
 * Recommended image sizes for every image slot on the site.
 * Shown next to each upload field in the admin and listed in the Help center.
 * Sizes are about twice the largest size the slot is displayed at, so photos stay sharp on
 * high-resolution (retina) screens without making pages slow.
 */
export const IMAGE_SIZES = {
  fullScreen: { width: 2400, height: 1600, shape: 'Landscape 3:2', use: 'Full-screen hero photographs', maxKb: 800 },
  pageHero: { width: 2400, height: 1350, shape: 'Landscape 16:9', use: 'Page header photographs', maxKb: 700 },
  wide: { width: 2400, height: 1030, shape: 'Panorama 21:9', use: 'Wide banner photographs', maxKb: 700 },
  background: { width: 2000, height: 1200, shape: 'Landscape 5:3', use: 'Faded background photographs behind text', maxKb: 500 },
  portrait: { width: 1200, height: 1500, shape: 'Portrait 4:5', use: 'Tall feature photographs', maxKb: 400 },
  tall: { width: 1200, height: 1600, shape: 'Portrait 3:4', use: 'Tall side photographs', maxKb: 400 },
  square: { width: 1200, height: 1200, shape: 'Square 1:1', use: 'Small square photographs', maxKb: 300 },
  landscape: { width: 1600, height: 1200, shape: 'Landscape 4:3', use: 'Medium landscape photographs', maxKb: 400 },
  halfScreen: { width: 1400, height: 1600, shape: 'Portrait 7:8', use: 'Half-screen photographs beside a form', maxKb: 500 },
  product: { width: 1200, height: 1500, shape: 'Portrait 4:5', use: 'Product photographs', maxKb: 400 },
  galleryPortrait: { width: 1200, height: 1600, shape: 'Portrait 3:4', use: 'Gallery images set to “Portrait”', maxKb: 400 },
  galleryLandscape: { width: 1600, height: 1067, shape: 'Landscape 3:2', use: 'Gallery images set to “Landscape”', maxKb: 400 },
  gallerySquare: { width: 1200, height: 1200, shape: 'Square 1:1', use: 'Gallery images set to “Square”', maxKb: 300 },
  logo: { width: 1280, height: 350, shape: 'Wide, transparent background', use: 'Logo (PNG or WebP with transparency)', maxKb: 150, transparent: true },
  share: { width: 1200, height: 630, shape: 'Landscape 1.91:1', use: 'Preview image when the site is shared on social media', maxKb: 300 },
};

export const GALLERY_SIZE_BY_ASPECT = {
  portrait: IMAGE_SIZES.galleryPortrait,
  landscape: IMAGE_SIZES.galleryLandscape,
  square: IMAGE_SIZES.gallerySquare,
};

export const describeSize = (size) =>
  size ? `${size.width} × ${size.height} px · ${size.shape} · ${size.transparent ? 'PNG/WebP' : 'JPG or WebP'}, under ${size.maxKb} KB` : '';
