import { getPath } from './utils.js';

const LINK = /^(\/|#|https?:\/\/|mailto:|tel:)/i;

function problemWith(f, v) {
  if (f.path === 'mapEmbedUrl' && v && !/^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(v)) return 'Use the Google Maps embed link. It starts with https://www.google.com/maps/embed';
  if (f.type === 'url' && v && !/^https:\/\//i.test(v)) return 'The link must start with https://';
  if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'This is not a valid email address';
  if (f.type === 'link' && v?.to && !LINK.test(v.to)) return 'The link must start with / or https://';
  if (f.path === 'to' && v && !LINK.test(v)) return 'The link must start with / or https://';
  if (f.type === 'repeater' && !f.fixed && Array.isArray(v) && v.length === 0) return 'Add at least one item';
  return '';
}

/** Checks a section before saving. Returns `{ errors: { 'field.path': message }, groups: [indexes with errors] }`. */
export function validateSection(section, data) {
  const errors = {};
  const groups = new Set();
  const walk = (fields, obj, prefix, group) => {
    for (const f of fields) {
      const v = getPath(obj, f.path);
      const path = `${prefix}${f.path}`;
      const problem = problemWith(f, v);
      if (problem) {
        errors[path] = problem;
        groups.add(group);
      }
      if (f.type === 'repeater' && Array.isArray(v)) v.forEach((item, i) => walk(f.fields, item, `${path}.${i}.`, group));
    }
  };
  section.groups.forEach((g, i) => walk(g.fields, data, '', i));
  return { errors, groups: [...groups] };
}
