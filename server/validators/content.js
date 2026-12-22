import { body } from 'express-validator';
import { BREW_METHODS, FLAVOUR_KEYS, GALLERY_CATEGORIES, ROAST_LEVELS } from '../config/constants.js';

// Image URLs may be absolute https URLs or site-relative paths (e.g. /uploads/abc.webp).
const imageUrl = (field) =>
  body(field)
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 600 })
    .custom((value) => {
      if (value.startsWith('/') && !value.startsWith('//')) return true;
      const url = new URL(value);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('Image URL must be http(s)');
      return true;
    })
    .withMessage('Image must be a valid URL or site path');

const productBase = (isUpdate) => {
  const name = body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name must be 2–120 characters');
  return [
    isUpdate ? name.optional() : name,
    body('slug').optional({ values: 'falsy' }).trim().matches(/^[a-z0-9-]{2,80}$/).withMessage('Slug may contain lowercase letters, numbers and dashes'),
    body('origin').optional().trim().isLength({ max: 120 }),
    body('coffeeType').optional().trim().isLength({ max: 120 }),
    body('roastLevel').optional().isIn(ROAST_LEVELS).withMessage('Invalid roast level'),
    body('shortDescription').optional().trim().isLength({ max: 300 }),
    body('description').optional().trim().isLength({ max: 4000 }),
    body('tastingNotes').optional().isArray({ max: 8 }),
    body('tastingNotes.*').isString().trim().isLength({ min: 1, max: 40 }),
    ...FLAVOUR_KEYS.map((key) =>
      body(`flavour.${key}`).optional({ values: 'null' }).isInt({ min: 1, max: 5 }).withMessage('Choose a value from 1 to 5').toInt()
    ),
    body('brewMethods').optional().isArray({ max: BREW_METHODS.length }),
    body('brewMethods.*').isIn(BREW_METHODS).withMessage('Invalid brew method'),
    body('format').optional().trim().isLength({ max: 120 }),
    imageUrl('image.url'),
    body('image.alt').optional().trim().isLength({ max: 200 }),
    body('isPlaceholder').optional().isBoolean().toBoolean(),
    body('featured').optional().isBoolean().toBoolean(),
    body('published').optional().isBoolean().toBoolean(),
    body('order').optional().isInt({ min: 0, max: 9999 }).toInt(),
  ];
};

export const createProductRules = productBase(false);
export const updateProductRules = productBase(true);

const galleryBase = (isUpdate) => {
  const req = (chain) => (isUpdate ? chain.optional() : chain);
  return [
    req(body('title').trim().isLength({ min: 2, max: 120 }).withMessage('Title must be 2–120 characters')),
    req(body('alt').trim().isLength({ min: 3, max: 200 }).withMessage('Alt text must be 3–200 characters')),
    req(body('image').trim().notEmpty().withMessage('Image is required')),
    imageUrl('image'),
    req(body('category').isIn(GALLERY_CATEGORIES).withMessage('Invalid category')),
    body('aspect').optional().isIn(['portrait', 'landscape', 'square']),
    body('isConceptual').optional().isBoolean().toBoolean(),
    body('published').optional().isBoolean().toBoolean(),
    body('order').optional().isInt({ min: 0, max: 9999 }).toInt(),
  ];
};

export const createGalleryRules = galleryBase(false);
export const updateGalleryRules = galleryBase(true);
