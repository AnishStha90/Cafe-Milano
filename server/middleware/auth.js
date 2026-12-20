import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { Admin } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Admin sessions use a signed JWT stored in an httpOnly, SameSite=Strict cookie.
 * Nothing sensitive is ever exposed to frontend JavaScript or localStorage.
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[env.cookieName];
  if (!token) throw ApiError.unauthorized();

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw ApiError.unauthorized('Your session has expired. Please sign in again.');
  }

  const admin = await Admin.findById(payload.sub);
  if (!admin || !admin.isActive) throw ApiError.unauthorized();

  req.admin = admin;
  next();
});

export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.admin) return next(ApiError.unauthorized());
  if (!roles.includes(req.admin.role)) return next(ApiError.forbidden());
  next();
};
