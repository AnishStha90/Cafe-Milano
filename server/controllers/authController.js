import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { Admin } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createCaptcha, verifyCaptcha } from '../utils/captcha.js';

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

const cookieOptions = () => ({
  httpOnly: true,
  secure: env.isProd,
  sameSite: 'strict',
  path: '/api',
});

function issueSession(res, admin) {
  const token = jwt.sign({ sub: admin.id, role: admin.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
    algorithm: 'HS256',
  });
  const decoded = jwt.decode(token);
  res.cookie(env.cookieName, token, { ...cookieOptions(), maxAge: decoded.exp * 1000 - Date.now() });
}

export const captcha = (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ success: true, ...createCaptcha() });
};

export const login = asyncHandler(async (req, res) => {
  const { email, password, captchaToken, captchaAnswer } = req.body;

  // The image check comes first, so password guessing always needs a solved captcha.
  if (env.loginCaptcha) {
    const problem = verifyCaptcha(captchaToken, captchaAnswer);
    if (problem) throw ApiError.badRequest(problem, [{ field: 'captchaAnswer', message: problem }]);
  }
  const admin = await Admin.findOne({ email }).select('+password +failedLoginAttempts +lockUntil');

  // Same message for unknown email and wrong password to avoid account enumeration.
  const invalid = ApiError.unauthorized('Invalid email or password');
  if (!admin || !admin.isActive) throw invalid;
  if (admin.isLocked()) throw new ApiError(423, 'This account is temporarily locked. Please try again later.');

  const ok = await admin.comparePassword(password);
  if (!ok) {
    admin.failedLoginAttempts += 1;
    if (admin.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
      admin.lockUntil = new Date(Date.now() + LOCK_MS);
      admin.failedLoginAttempts = 0;
    }
    await admin.save();
    throw invalid;
  }

  admin.failedLoginAttempts = 0;
  admin.lockUntil = undefined;
  admin.lastLoginAt = new Date();
  await admin.save();

  issueSession(res, admin);
  res.json({ success: true, admin: admin.toJSON() });
});

export const logout = (_req, res) => {
  res.clearCookie(env.cookieName, cookieOptions());
  res.json({ success: true });
};

export const me = (req, res) => {
  res.json({ success: true, admin: req.admin.toJSON() });
};

export const changePassword = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select('+password');
  if (!(await admin.comparePassword(req.body.currentPassword))) {
    throw ApiError.badRequest('Current password is incorrect', [{ field: 'currentPassword', message: 'Current password is incorrect' }]);
  }
  admin.password = req.body.newPassword;
  await admin.save();
  issueSession(res, admin);
  res.json({ success: true, message: 'Password updated' });
});
