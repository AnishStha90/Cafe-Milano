import mongoose from 'mongoose';
import { CONTENT_SECTIONS } from '../config/constants.js';

/**
 * One document per website content section (home page, about page, contact details…).
 * `data` holds only what an admin has saved; the client merges it over its built-in defaults.
 */
const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, enum: CONTENT_SECTIONS, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
    updatedBy: { type: String, trim: true, maxlength: 200 },
  },
  { timestamps: true, minimize: false, versionKey: false }
);

export default mongoose.model('SiteContent', siteContentSchema);
