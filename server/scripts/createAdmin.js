/**
 * Creates (or resets the password of) the first admin account from environment variables:
 *   ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD
 * Usage: npm run create-admin
 */
import { pathToFileURL } from 'node:url';
import env from '../config/env.js';
import { connectDB, disconnectDB } from '../config/db.js';
import { Admin } from '../models/index.js';

export async function ensureAdmin() {
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password, ADMIN_NAME: name = 'Cafe Milano Admin' } = process.env;
  if (!email || !password) {
    console.warn('[admin] ADMIN_EMAIL / ADMIN_PASSWORD not set — skipping admin creation.');
    return null;
  }
  if (password.length < 10) throw new Error('ADMIN_PASSWORD must be at least 10 characters');
  if (env.isProd && /change-me/i.test(password)) throw new Error('Refusing to use the example ADMIN_PASSWORD in production');

  let admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');
  if (admin) {
    admin.password = password;
    admin.role = 'admin';
    admin.isActive = true;
    await admin.save();
    console.info(`[admin] Updated existing admin ${admin.email}`);
  } else {
    admin = await Admin.create({ name, email, password, role: 'admin' });
    console.info(`[admin] Created admin ${admin.email}`);
  }
  return admin;
}

// pathToFileURL keeps this check correct on Windows, where paths look like C:\folder\file.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  connectDB()
    .then(ensureAdmin)
    .catch((err) => {
      console.error('[admin]', err.message);
      process.exitCode = 1;
    })
    .finally(disconnectDB);
}
