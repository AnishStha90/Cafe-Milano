import rateLimit from 'express-rate-limit';
import env from '../config/env.js';

const json = (message) => ({ success: false, message });

export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: json('Too many requests. Please slow down.'),
});

// Public forms (contact, enquiries, subscriptions).
export const formLimiter = rateLimit({
  windowMs: env.publicFormRateLimit.windowMs,
  limit: env.publicFormRateLimit.max,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: json('Too many submissions from this device. Please try again a little later.'),
});

export const loginLimiter = rateLimit({
  windowMs: env.loginRateLimit.windowMs,
  limit: env.loginRateLimit.max,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: json('Too many sign-in attempts. Please try again in 15 minutes.'),
});

// New captcha images for the sign-in page.
export const captchaLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: json('Too many requests. Please try again in a few minutes.'),
});
