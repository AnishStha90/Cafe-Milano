import { Admin } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { findOrThrow, pick } from '../services/crudService.js';

export const listUsers = asyncHandler(async (_req, res) => {
  res.json({ success: true, items: await Admin.find().sort({ createdAt: 1 }) });
});

export const createUser = asyncHandler(async (req, res) => {
  const user = await Admin.create(pick(req.body, ['name', 'email', 'password', 'role']));
  res.status(201).json({ success: true, item: user });
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await findOrThrow(Admin, req.params.id, 'User');
  if (user.id === req.admin.id && (req.body.isActive === false || req.body.role === 'editor')) {
    throw ApiError.badRequest('You cannot deactivate or demote your own account');
  }
  user.set(pick(req.body, ['name', 'role', 'isActive']));
  await user.save();
  res.json({ success: true, item: user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await findOrThrow(Admin, req.params.id, 'User');
  if (user.id === req.admin.id) throw ApiError.badRequest('You cannot delete your own account');
  await user.deleteOne();
  res.json({ success: true });
});
