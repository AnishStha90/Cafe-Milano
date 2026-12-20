import mongoose from 'mongoose';
import { baseOptions } from './plugins.js';
import { GALLERY_CATEGORIES } from '../config/constants.js';

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    alt: { type: String, required: true, trim: true, maxlength: 200 },
    image: { type: String, required: true, trim: true, maxlength: 600 },
    category: { type: String, enum: GALLERY_CATEGORIES, required: true, index: true },
    // Layout hint for the editorial masonry grid.
    aspect: { type: String, enum: ['portrait', 'landscape', 'square'], default: 'portrait' },
    isConceptual: { type: Boolean, default: false },
    published: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  baseOptions
);

export default mongoose.model('Gallery', galleryItemSchema);
