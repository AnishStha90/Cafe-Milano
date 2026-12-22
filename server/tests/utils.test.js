import { test } from 'node:test';
import assert from 'node:assert/strict';
import { correctText } from '../data/textCorrections.js';
import { sanitizeValue } from '../middleware/sanitize.js';
import { toCSV } from '../utils/csv.js';
import { escapeRegex, getPagination } from '../utils/pagination.js';
import slugify from '../utils/slugify.js';

test('sanitizeValue drops Mongo operators, dotted and prototype keys and strips tags', () => {
  const out = sanitizeValue({ email: { $gt: '' }, 'a.b': 1, __proto__: { x: 1 }, name: ' <b>Ana</b> ', list: ['<i>x</i>'] });
  assert.deepEqual(out, { email: {}, name: 'Ana', list: ['x'] });
});

test('toCSV escapes quotes and neutralises formula injection', () => {
  const csv = toCSV([{ a: '=HYPERLINK("x")', b: 'He said "hi"' }], [{ label: 'A', key: 'a' }, { label: 'B', key: 'b' }]);
  assert.equal(csv, 'A,B\r\n"\'=HYPERLINK(""x"")","He said ""hi"""');
});

test('pagination clamps values and escapeRegex escapes specials', () => {
  assert.deepEqual(getPagination({ page: '-2', limit: '1000' }), { page: 1, limit: 100, skip: 0 });
  assert.equal(escapeRegex('a.*b'), 'a\\.\\*b');
});

test('slugify', () => {
  assert.equal(slugify('Café Milano — Espresso Blend!'), 'cafe-milano-espresso-blend');
});

test('correctText replaces only exact matches of the old wording, at any depth', () => {
  const saved = { hero: { sideText: 'Coffee Importer · Nepal', n: 1 }, list: ['Our own Coffee Importer · Nepal text', null] };
  assert.deepEqual(correctText(saved), { hero: { sideText: '100% Nepalese Coffee', n: 1 }, list: ['Our own Coffee Importer · Nepal text', null] });
});
