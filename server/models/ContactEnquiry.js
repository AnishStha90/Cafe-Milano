import mongoose from 'mongoose';
import { baseOptions, EMAIL_REGEX } from './plugins.js';
import { ENQUIRY_STATUSES } from '../config/constants.js';

const contactEnquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, match: [EMAIL_REGEX, 'Invalid email address'] },
    phone: { type: String, trim: true, maxlength: 30 },
    subject: { type: String, trim: true, maxlength: 150 },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
    status: { type: String, enum: ENQUIRY_STATUSES, default: 'new', index: true },
    internalNotes: { type: String, trim: true, maxlength: 2000 },
    meta: {
      ip: { type: String, select: false },
      userAgent: { type: String, select: false },
    },
  },
  baseOptions
);

contactEnquirySchema.index({ createdAt: -1 });

export default mongoose.model('ContactEnquiry', contactEnquirySchema);
