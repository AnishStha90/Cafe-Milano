import { body, param, query } from 'express-validator';
import { ENQUIRY_STATUSES } from '../config/constants.js';

export const email = (field = 'email') =>
  body(field)
    .trim()
    .notEmpty().withMessage('Email is required').bail()
    .isEmail().withMessage('Please enter a valid email address').bail()
    .isLength({ max: 254 })
    .normalizeEmail({ gmail_remove_dots: false });

export const optionalPhone = (field = 'phone') =>
  body(field)
    .optional({ values: 'falsy' })
    .trim()
    .matches(/^[+()\d\s-]{6,30}$/).withMessage('Please enter a valid phone number');

export const requiredText = (field, label, { min = 1, max = 200 } = {}) =>
  body(field)
    .trim()
    .notEmpty().withMessage(`${label} is required`).bail()
    .isLength({ min, max }).withMessage(`${label} must be between ${min} and ${max} characters`);

export const optionalText = (field, label, { max = 200 } = {}) =>
  body(field)
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max }).withMessage(`${label} must be at most ${max} characters`);

export const mongoIdParam = (field = 'id') => param(field).isMongoId().withMessage('Invalid id');

export const listQuery = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('search').optional().isString().isLength({ max: 100 }),
  query('status').optional().isString().isLength({ max: 30 }),
];

export const statusUpdate = [
  body('status').optional().isIn(ENQUIRY_STATUSES).withMessage('Invalid status'),
  optionalText('internalNotes', 'Notes', { max: 2000 }),
];
