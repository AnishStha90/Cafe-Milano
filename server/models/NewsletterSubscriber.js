import mongoose from 'mongoose';
import { baseOptions, EMAIL_REGEX } from './plugins.js';

const newsletterSubscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [EMAIL_REGEX, 'Invalid email address'],
    },
    status: { type: String, enum: ['subscribed', 'unsubscribed'], default: 'subscribed', index: true },
    source: { type: String, trim: true, maxlength: 50, default: 'website' },
    unsubscribedAt: Date,
  },
  baseOptions
);

export default mongoose.model('NewsletterSubscriber', newsletterSubscriberSchema);
