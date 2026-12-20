import { body } from 'express-validator';
import { BUSINESS_ENQUIRY_TYPES, EXPERIENCE_INTERESTS } from '../config/constants.js';
import { email, optionalPhone, optionalText, requiredText } from './common.js';

export const contactRules = [
  requiredText('name', 'Name', { min: 2, max: 100 }),
  email(),
  optionalPhone(),
  optionalText('subject', 'Subject', { max: 150 }),
  requiredText('message', 'Message', { min: 10, max: 3000 }),
];

export const businessEnquiryRules = [
  requiredText('fullName', 'Full name', { min: 2, max: 100 }),
  optionalText('companyName', 'Company name', { max: 150 }),
  email(),
  optionalPhone(),
  body('enquiryType')
    .trim()
    .notEmpty().withMessage('Please choose an enquiry type').bail()
    .isIn(BUSINESS_ENQUIRY_TYPES).withMessage('Please choose a valid enquiry type'),
  requiredText('message', 'Message', { min: 10, max: 3000 }),
];

export const newsletterRules = [email(), optionalText('source', 'Source', { max: 50 })];

export const launchNotificationRules = [
  optionalText('name', 'Name', { max: 100 }),
  email(),
  body('interests').optional().isArray({ max: EXPERIENCE_INTERESTS.length }).withMessage('Invalid interests'),
  body('interests.*').isIn(EXPERIENCE_INTERESTS).withMessage('Invalid interest'),
];
