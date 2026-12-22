import mongoose from 'mongoose';
import { baseOptions } from './plugins.js';
import { BREW_METHODS, FLAVOUR_KEYS, ROAST_LEVELS } from '../config/constants.js';
import slugify from '../utils/slugify.js';

const score = { type: Number, min: 1, max: 5, default: null };

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    origin: { type: String, trim: true, maxlength: 120, default: 'To be confirmed' },
    coffeeType: { type: String, trim: true, maxlength: 120, default: 'To be confirmed' },
    roastLevel: { type: String, enum: ROAST_LEVELS, default: 'to-be-confirmed' },
    shortDescription: { type: String, trim: true, maxlength: 300 },
    description: { type: String, trim: true, maxlength: 4000 },
    tastingNotes: { type: [{ type: String, trim: true, maxlength: 40 }], default: [] },
    // Drives the flavour scales, the filters and the coffee finder on the Our Coffee page.
    flavour: Object.fromEntries(FLAVOUR_KEYS.map((key) => [key, score])),
    brewMethods: { type: [{ type: String, enum: BREW_METHODS }], default: [] },
    format: { type: String, trim: true, maxlength: 120 },
    image: {
      url: { type: String, trim: true, maxlength: 600 },
      alt: { type: String, trim: true, maxlength: 200 },
    },
    // Flag sample content so the site can label it until real product data is supplied.
    isPlaceholder: { type: Boolean, default: false },
    featured: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  baseOptions
);

productSchema.pre('validate', function setSlug() {
  if (!this.slug && this.name) this.slug = slugify(this.name);
});

export default mongoose.model('Product', productSchema);
