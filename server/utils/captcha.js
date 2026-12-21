import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import svgCaptcha from 'svg-captcha';
import env from '../config/env.js';

/**
 * Self-hosted image captcha for the admin sign-in.
 * No third-party service or API keys: the server draws the characters as SVG paths (not text,
 * so they can't simply be read from the markup) and returns a signed, short-lived token that holds
 * only a hash of the answer. Each token can be used once.
 */
const TTL_SECONDS = 5 * 60;
const secret = () => `${env.jwtSecret}:login-captcha`;
const used = new Map(); // nonce -> expiry (ms)

const hash = (answer, nonce) =>
  crypto.createHmac('sha256', secret()).update(`${nonce}:${String(answer).trim().toLowerCase()}`).digest('hex');

function purge() {
  const now = Date.now();
  for (const [nonce, exp] of used) if (exp < now) used.delete(nonce);
}

export function createCaptcha() {
  const { text, data } = svgCaptcha.create({
    size: 5,
    ignoreChars: '0oO1iIlL5sS2zZ',
    noise: 3,
    color: true,
    background: '#f7f1e8',
    width: 180,
    height: 60,
    fontSize: 56,
  });
  const nonce = crypto.randomBytes(12).toString('hex');
  const token = jwt.sign({ n: nonce, h: hash(text, nonce) }, secret(), { expiresIn: TTL_SECONDS, algorithm: 'HS256' });
  return { token, svg: data, expiresIn: TTL_SECONDS };
}

/** Returns null when the answer is right, otherwise a message for the user. */
export function verifyCaptcha(token, answer) {
  if (!token || !answer) return 'Please type the characters shown in the image.';
  let payload;
  try {
    payload = jwt.verify(String(token), secret(), { algorithms: ['HS256'] });
  } catch {
    return 'The security check expired. Please try the new image.';
  }
  purge();
  if (used.has(payload.n)) return 'The security check expired. Please try the new image.';
  used.set(payload.n, payload.exp * 1000);
  const expected = Buffer.from(payload.h, 'hex');
  const given = Buffer.from(hash(answer, payload.n), 'hex');
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) {
    return 'The characters did not match. Please try the new image.';
  }
  return null;
}
