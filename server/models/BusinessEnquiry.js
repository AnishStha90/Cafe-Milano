import mongoose from 'mongoose';
import { baseOptions, EMAIL_REGEX } from './plugins.js';
import { BUSINESS_ENQUIRY_TYPES, ENQUIRY_STATUSES } from '../config/constants.js';

const businessEnquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    companyName: { type: String, trim: true, maxlength: 150 },
    email: { type: String, required: true, trim: true, lowercase: true, match: [EMAIL_REGEX, 'Invalid email address'] },
    phone: { type: String, trim: true, maxlength: 30 },
    enquiryType: { type: String, enum: BUSINESS_ENQUIRY_TYPES, required: true, index: true },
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

businessEnquirySchema.index({ createdAt: -1 });

export default mongoose.model('BusinessEnquiry', businessEnquirySchema);
