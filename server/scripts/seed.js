/**
 * Seeds sample (placeholder) products and gallery items, and the first admin account.
 * Existing products/gallery items are left untouched unless you pass --fresh.
 * Usage: npm run seed            (only fills empty collections)
 *        npm run seed -- --fresh (replaces products & gallery with sample content)
 */
import { connectDB, disconnectDB } from '../config/db.js';
import { Gallery, Product } from '../models/index.js';
import { gallery, products } from '../data/seedData.js';
import { ensureAdmin } from './createAdmin.js';

const fresh = process.argv.includes('--fresh');

async function seed() {
  await connectDB();

  if (fresh) {
    await Promise.all([Product.deleteMany({}), Gallery.deleteMany({})]);
    console.info('[seed] Cleared products and gallery');
  }

  if ((await Product.estimatedDocumentCount()) === 0) {
    await Product.insertMany(products);
    console.info(`[seed] Inserted ${products.length} placeholder products`);
  } else console.info('[seed] Products already exist — skipped');

  if ((await Gallery.estimatedDocumentCount()) === 0) {
    await Gallery.insertMany(gallery);
    console.info(`[seed] Inserted ${gallery.length} gallery items`);
  } else console.info('[seed] Gallery already exists — skipped');

  await ensureAdmin();
}

seed()
  .catch((err) => {
    console.error('[seed]', err);
    process.exitCode = 1;
  })
  .finally(disconnectDB);
