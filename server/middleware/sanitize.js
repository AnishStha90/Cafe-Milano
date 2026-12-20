/**
 * Defence-in-depth input sanitiser:
 *  - drops keys that could become MongoDB operators ($-prefixed or dotted)
 *  - drops prototype-pollution keys
 *  - strips HTML tags and control characters from strings
 * Field-level validation still happens in express-validator chains and Mongoose schemas.
 */
const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function cleanString(value) {
  return value
    .replace(/<[^>]*>/g, '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export function sanitizeValue(value, depth = 0) {
  if (depth > 10) return undefined;
  if (typeof value === 'string') return cleanString(value);
  if (Array.isArray(value)) return value.map((v) => sanitizeValue(v, depth + 1));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, val] of Object.entries(value)) {
      if (key.startsWith('$') || key.includes('.') || BLOCKED_KEYS.has(key)) continue;
      out[key] = sanitizeValue(val, depth + 1);
    }
    return out;
  }
  return value;
}

export default function sanitize(req, _res, next) {
  if (req.body && typeof req.body === 'object') req.body = sanitizeValue(req.body);
  if (req.params) req.params = sanitizeValue(req.params);
  if (req.query) {
    const clean = sanitizeValue(req.query);
    for (const key of Object.keys(req.query)) delete req.query[key];
    Object.assign(req.query, clean);
  }
  next();
}
