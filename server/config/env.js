import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const required = ['MONGODB_URI', 'JWT_SECRET'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  // Fail fast: the API cannot run safely without these.
  console.error(`[config] Missing required environment variables: ${missing.join(', ')}`);
  console.error('[config] Copy server/.env.example to server/.env and fill in the values.');
  process.exit(1);
}

if (process.env.NODE_ENV === 'production' && process.env.JWT_SECRET.length < 32) {
  console.error('[config] JWT_SECRET must be at least 32 characters in production.');
  process.exit(1);
}

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
  cookieName: process.env.AUTH_COOKIE_NAME || 'cm_admin',
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  publicFormRateLimit: {
    windowMs: Number(process.env.FORM_RATE_WINDOW_MS) || 15 * 60 * 1000,
    max: Number(process.env.FORM_RATE_MAX) || 10,
  },
  loginRateLimit: {
    windowMs: 15 * 60 * 1000,
    max: Number(process.env.LOGIN_RATE_MAX) || 8,
  },
  uploadMaxBytes: Number(process.env.UPLOAD_MAX_BYTES) || 5 * 1024 * 1024,
  serveClient: process.env.SERVE_CLIENT === 'true',
  // Image captcha on the admin sign-in. Always on in production; LOGIN_CAPTCHA=false turns it off for local testing only.
  loginCaptcha: process.env.NODE_ENV === 'production' || process.env.LOGIN_CAPTCHA !== 'false',
  trustProxy: process.env.TRUST_PROXY || 'loopback',
};

export default env;
