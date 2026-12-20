import { escapeRegex, getPagination, paginated } from '../utils/pagination.js';
import ApiError from '../utils/ApiError.js';

/**
 * Generic list helper used by the admin dashboard for enquiries and subscribers.
 * `searchFields` are matched case-insensitively with an escaped regex (no user regex is ever executed).
 */
export async function listDocuments(Model, query, { searchFields = [], filterFields = [], sort = { createdAt: -1 } } = {}) {
  const pg = getPagination(query);
  const filter = {};

  for (const field of filterFields) {
    if (typeof query[field] === 'string' && query[field]) filter[field] = query[field];
  }
  if (typeof query.search === 'string' && query.search.trim() && searchFields.length) {
    const rx = new RegExp(escapeRegex(query.search.trim()), 'i');
    filter.$or = searchFields.map((f) => ({ [f]: rx }));
  }

  const [items, total] = await Promise.all([
    Model.find(filter).sort(sort).skip(pg.skip).limit(pg.limit),
    Model.countDocuments(filter),
  ]);
  return paginated(items, total, pg);
}

export async function findOrThrow(Model, id, label = 'Record') {
  const doc = await Model.findById(id);
  if (!doc) throw ApiError.notFound(`${label} not found`);
  return doc;
}

export function pick(source, keys) {
  return keys.reduce((acc, key) => {
    if (source[key] !== undefined) acc[key] = source[key];
    return acc;
  }, {});
}
