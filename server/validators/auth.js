import { body } from 'express-validator';

export const loginRules = [
  body('email').trim().isEmail().withMessage('Please enter a valid email').normalizeEmail({ gmail_remove_dots: false }),
  body('password').isString().isLength({ min: 1, max: 200 }).withMessage('Password is required'),
  body('captchaToken').optional().isString().isLength({ max: 1000 }),
  body('captchaAnswer').optional().isString().isLength({ max: 20 }),
];

export const changePasswordRules = [
  body('currentPassword').isString().notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isString()
    .isLength({ min: 10, max: 200 }).withMessage('New password must be at least 10 characters')
    .matches(/[A-Za-z]/).withMessage('New password must include a letter')
    .matches(/\d/).withMessage('New password must include a number'),
];
