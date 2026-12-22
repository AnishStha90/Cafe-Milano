import { Product } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import slugify from '../utils/slugify.js';
import { findOrThrow, pick } from '../services/crudService.js';

const FIELDS = [
  'name', 'slug', 'origin', 'coffeeType', 'roastLevel', 'shortDescription', 'description',
  'tastingNotes', 'flavour', 'brewMethods', 'format', 'image', 'isPlaceholder', 'featured', 'published', 'order',
];

// ---- Public ----
export const listPublishedProducts = asyncHandler(async (req, res) => {
  const filter = { published: true };
  if (req.query.featured === 'true') filter.featured = true;
  const products = await Product.find(filter).sort({ order: 1, createdAt: 1 });
  res.json({ success: true, items: products });
});

export const getPublishedProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: String(req.params.slug), published: true });
  if (!product) throw ApiError.notFound('Coffee not found');
  res.json({ success: true, item: product });
});

// ---- Admin ----
export const listAllProducts = asyncHandler(async (_req, res) => {
  const products = await Product.find().sort({ order: 1, createdAt: 1 });
  res.json({ success: true, items: products });
});

export const createProduct = asyncHandler(async (req, res) => {
  const data = pick(req.body, FIELDS);
  if (data.slug) data.slug = slugify(data.slug);
  const product = await Product.create(data);
  res.status(201).json({ success: true, item: product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await findOrThrow(Product, req.params.id, 'Product');
  const data = pick(req.body, FIELDS);
  if (data.slug) data.slug = slugify(data.slug);
  product.set(data);
  await product.save();
  res.json({ success: true, item: product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await findOrThrow(Product, req.params.id, 'Product');
  await product.deleteOne();
  res.json({ success: true });
});
