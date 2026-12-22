/**
 * Seeds sample (placeholder) products and gallery items, and the first admin account.
 * Existing products/gallery items are left untouched unless you pass --fresh.
 * Usage: npm run seed            (only fills empty collections)
 *        npm run seed -- --fresh (replaces products & gallery with sample content)
 */
import { FLAVOUR_KEYS } from '../config/constants.js';
import { connectDB, disconnectDB } from '../config/db.js';
import { Gallery, Product, SiteContent } from '../models/index.js';
import { gallery, products } from '../data/seedData.js';
import { correctText } from '../data/textCorrections.js';
import { ensureAdmin } from './createAdmin.js';

const fresh = process.argv.includes('--fresh');

/** Gives sample products from an older seed their illustrative flavour profile. Edited or real products are not touched. */
async function addSampleProfiles() {
  let updated = 0;
  for (const { slug, roastLevel, flavour, brewMethods } of products) {
    const product = await Product.findOne({ slug, isPlaceholder: true, roastLevel: 'to-be-confirmed' });
    if (!product || product.brewMethods.length || FLAVOUR_KEYS.some((key) => product.flavour?.[key])) continue;
    product.set({ roastLevel, flavour, brewMethods });
    await product.save();
    updated += 1;
  }
  if (updated) console.info(`[seed] Added sample flavour profiles to ${updated} placeholder products`);
}

/** Corrects the old "coffee importer" wording in content saved from the admin. */
async function correctSavedContent() {
  for (const { _id, key, data } of await SiteContent.find().lean()) {
    const corrected = correctText(data);
    if (JSON.stringify(corrected) === JSON.stringify(data)) continue;
    await SiteContent.updateOne({ _id }, { $set: { data: corrected } });
    console.info(`[seed] Corrected the old importer wording in saved content: ${key}`);
  }
}

async function seed() {
  await connectDB();

  if (fresh) {
    await Promise.all([Product.deleteMany({}), Gallery.deleteMany({})]);
    console.info('[seed] Cleared products and gallery');
  }

  if ((await Product.estimatedDocumentCount()) === 0) {
    await Product.insertMany(products);
    console.info(`[seed] Inserted ${products.length} placeholder products`);
  } else {
    console.info('[seed] Products already exist — skipped');
    await addSampleProfiles();
  }

  if ((await Gallery.estimatedDocumentCount()) === 0) {
    await Gallery.insertMany(gallery);
    console.info(`[seed] Inserted ${gallery.length} gallery items`);
  } else console.info('[seed] Gallery already exists — skipped');

  await correctSavedContent();
  await ensureAdmin();
}

seed()
  .catch((err) => {
    console.error('[seed]', err);
    process.exitCode = 1;
  })
  .finally(disconnectDB);
