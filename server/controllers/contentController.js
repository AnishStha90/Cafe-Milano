import { SiteContent } from '../models/index.js';
import { CONTENT_SECTIONS } from '../config/constants.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

const MAX_DEPTH = 6;
const MAX_STRING = 5000;
const MAX_ARRAY = 60;
const MAX_BYTES = 45 * 1024;
const UNSAFE_URL = /^\s*(javascript|data|vbscript|file):/i;

/** Checks an edited content section: plain JSON only, bounded size, no script URLs. */
export function checkContent(value, path = 'data', depth = 0) {
  if (depth > MAX_DEPTH) return `${path} is nested too deeply`;
  if (value === null || typeof value === 'boolean' || typeof value === 'number') return null;
  if (typeof value === 'string') {
    if (value.length > MAX_STRING) return `${path} is too long (max ${MAX_STRING} characters)`;
    if (UNSAFE_URL.test(value)) return `${path} contains a link type that is not allowed`;
    return null;
  }
  if (Array.isArray(value)) {
    if (value.length > MAX_ARRAY) return `${path} has too many items (max ${MAX_ARRAY})`;
    for (let i = 0; i < value.length; i += 1) {
      const err = checkContent(value[i], `${path}[${i}]`, depth + 1);
      if (err) return err;
    }
    return null;
  }
  if (typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k.length > 60) return `${path} has an invalid field name`;
      const err = checkContent(v, `${path}.${k}`, depth + 1);
      if (err) return err;
    }
    return null;
  }
  return `${path} has an unsupported value`;
}

const toMap = (docs) =>
  docs.reduce((acc, doc) => {
    acc[doc.key] = doc.data || {};
    return acc;
  }, {});

// Public: everything the site needs in one request.
export const getPublicContent = asyncHandler(async (_req, res) => {
  const docs = await SiteContent.find({}, { key: 1, data: 1 }).lean();
  res.set('Cache-Control', 'no-cache');
  res.json({ success: true, content: toMap(docs) });
});

// Admin: saved content plus who changed each section and when.
export const getAdminContent = asyncHandler(async (_req, res) => {
  const docs = await SiteContent.find().lean();
  const meta = {};
  for (const d of docs) meta[d.key] = { updatedAt: d.updatedAt, updatedBy: d.updatedBy };
  res.json({ success: true, content: toMap(docs), meta, sections: CONTENT_SECTIONS });
});

export const saveContentSection = asyncHandler(async (req, res) => {
  const { key } = req.params;
  if (!CONTENT_SECTIONS.includes(key)) throw ApiError.notFound('Unknown content section');
  const { data } = req.body || {};
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw ApiError.badRequest('Content must be an object');
  if (Buffer.byteLength(JSON.stringify(data)) > MAX_BYTES) throw ApiError.badRequest('This section is too large to save');
  const problem = checkContent(data);
  if (problem) throw ApiError.badRequest(problem);

  const doc = await SiteContent.findOneAndUpdate(
    { key },
    { $set: { data, updatedBy: req.admin.email } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  ).lean();
  res.json({ success: true, message: 'Saved', key, data: doc.data, meta: { updatedAt: doc.updatedAt, updatedBy: doc.updatedBy } });
});

export const resetContentSection = asyncHandler(async (req, res) => {
  const { key } = req.params;
  if (!CONTENT_SECTIONS.includes(key)) throw ApiError.notFound('Unknown content section');
  await SiteContent.deleteOne({ key });
  res.json({ success: true, message: 'Reset to default', key });
});
