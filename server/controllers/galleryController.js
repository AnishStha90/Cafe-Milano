import { Gallery } from '../models/index.js';
import { GALLERY_CATEGORIES } from '../config/constants.js';
import asyncHandler from '../utils/asyncHandler.js';
import { findOrThrow, pick } from '../services/crudService.js';

const FIELDS = ['title', 'alt', 'image', 'category', 'aspect', 'isConceptual', 'published', 'order'];

export const listPublishedGallery = asyncHandler(async (req, res) => {
  const filter = { published: true };
  if (GALLERY_CATEGORIES.includes(req.query.category)) filter.category = req.query.category;
  const items = await Gallery.find(filter).sort({ order: 1, createdAt: 1 });
  res.json({ success: true, items, categories: GALLERY_CATEGORIES });
});

export const listAllGallery = asyncHandler(async (_req, res) => {
  const items = await Gallery.find().sort({ order: 1, createdAt: 1 });
  res.json({ success: true, items, categories: GALLERY_CATEGORIES });
});

export const createGalleryItem = asyncHandler(async (req, res) => {
  const item = await Gallery.create(pick(req.body, FIELDS));
  res.status(201).json({ success: true, item });
});

export const updateGalleryItem = asyncHandler(async (req, res) => {
  const item = await findOrThrow(Gallery, req.params.id, 'Gallery item');
  item.set(pick(req.body, FIELDS));
  await item.save();
  res.json({ success: true, item });
});

export const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await findOrThrow(Gallery, req.params.id, 'Gallery item');
  await item.deleteOne();
  res.json({ success: true });
});
