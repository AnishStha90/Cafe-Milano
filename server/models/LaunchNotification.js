import mongoose from 'mongoose';
import { baseOptions, EMAIL_REGEX } from './plugins.js';
import { EXPERIENCE_INTERESTS } from '../config/constants.js';

const launchNotificationSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [EMAIL_REGEX, 'Invalid email address'],
    },
    interests: {
      type: [{ type: String, enum: EXPERIENCE_INTERESTS }],
      default: [],
    },
    notified: { type: Boolean, default: false, index: true },
  },
  baseOptions
);

export default mongoose.model('LaunchNotification', launchNotificationSchema);
