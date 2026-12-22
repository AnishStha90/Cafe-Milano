# Cafe Milano — 100% Nepalese Coffee

The official website for **Cafe Milano**, a 100% Nepalese coffee brand preparing the Cafe Milano Coffee Experience Center. A full MERN application:

- **client/** — React 19 + Vite, JavaScript, Tailwind CSS v4, React Router, GSAP + ScrollTrigger, Motion, Lenis, Lucide, Axios
- **server/** — Node.js + Express REST API, MongoDB + Mongoose

## Features

**Public website** — Home, About Us, Our Coffee (+ product detail pages), Experience Center (launching soon), Gallery (filters + lightbox), Contact.

**Backend functionality**

| Feature | Endpoint(s) |
| --- | --- |
| Contact enquiries | `POST /api/contact` |
| Business & wholesale enquiries | `POST /api/business-enquiries` |
| Experience Center launch notifications | `POST /api/launch-notifications` |
| Newsletter subscriptions | `POST /api/newsletter` |
| Products & gallery (public) | `GET /api/products`, `GET /api/products/:slug`, `GET /api/gallery?category=` |
| Admin authentication | `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `PATCH /api/auth/password` |
| Admin dashboard | `GET /api/admin/stats`, `GET/PATCH/DELETE /api/admin/{contact-enquiries,business-enquiries,newsletter-subscribers,launch-notifications}[/:id]`, `GET …/export` (CSV) |
| Content management | `GET/POST/PATCH/DELETE /api/admin/products[/:id]`, `/api/admin/gallery[/:id]`, `POST /api/admin/uploads` |
| Team accounts | `GET/POST/PATCH/DELETE /api/admin/users[/:id]` (admin role) |

**Admin dashboard** at `/admin`: overview, enquiry inbox with status + internal notes, subscriber lists, CSV export, product and gallery editors with image upload, team management.

### Security

- Passwords hashed with bcrypt (12 rounds); account lock-out after 5 failed sign-ins.
- Admin session is a signed JWT in an **httpOnly, SameSite=Strict cookie** — nothing sensitive in `localStorage` or readable by JavaScript.
- Role-based authorisation (`admin` / `editor`): editors cannot delete records, export data or manage users.
- Rate limiting on public forms, login and the API as a whole.
- Input validation (express-validator + Mongoose schemas), sanitisation (strips `$`/dotted keys, HTML tags), `sanitizeFilter` for queries, honeypot spam field.
- Helmet security headers, restricted CORS (`CLIENT_ORIGIN`), body-size limits, image-only uploads with server-generated filenames, CSV formula-injection protection.
- Centralised error handling with a consistent JSON shape; no stack traces in production.

## Project structure

```
cafe-milano/
├── client/
│   ├── public/            # logo, favicons, og-image, manifest
│   ├── scripts/           # Vite plugin: sitemap.xml + robots.txt
│   └── src/
│       ├── animations/    # GSAP setup, scroll reveals, Lenis, SplitWords, Motion variants
│       ├── components/    # ui/, navigation/, sections/, forms/, coffee/, gallery/, admin/
│       ├── config/        # site.js — brand, contact details, social links, navigation
│       ├── context/       # AuthContext (admin)
│       ├── data/          # content.js (copy), images.js (photography), fallbackContent.js
│       ├── hooks/         # useForm, useApiResource, useScrolled, useReducedMotion
│       ├── layouts/       # SiteLayout, AdminLayout, ScrollManager
│       ├── pages/         # public pages + admin/
│       ├── services/      # Axios instance + reusable API functions
│       ├── utils/
│       └── App.jsx
├── server/
│   ├── config/            # env, db, constants
│   ├── controllers/
│   ├── data/              # seed content (placeholder products, gallery)
│   ├── middleware/        # auth, validation, rate limiting, sanitise, uploads, errors
│   ├── models/            # Admin, ContactEnquiry, BusinessEnquiry, NewsletterSubscriber, LaunchNotification, Product, Gallery
│   ├── routes/
│   ├── scripts/           # seed.js, createAdmin.js
│   ├── services/          # generic CRUD helpers, notification hook
│   ├── tests/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   └── server.js
├── .gitignore
└── README.md
```

## Getting started

Requirements: Node.js 18.18+ (20+ recommended) and MongoDB (MongoDB Community installed locally, or a free MongoDB Atlas cluster).

```bash
# 1. Install dependencies
npm run install:all

# 2. Configure environment
cp server/.env.example server/.env   # set MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
cp client/.env.example client/.env   # set VITE_SITE_URL
# Windows (Command Prompt or PowerShell): use `copy server\.env.example server\.env` (same for client)

# 3. Make sure MongoDB is running (local MongoDB Community, or use an Atlas connection string in MONGODB_URI)

# 4. Seed sample content and create the first admin
npm run seed

# 5. Run the API and the website (two terminals)
npm run dev:server    # http://localhost:5000
npm run dev:client    # http://localhost:5173  (proxies /api to the server)
```

Sign in at <http://localhost:5173/admin> with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev:server` / `npm run dev:client` | Development servers |
| `npm run build` | Production build of the website (`client/dist`, incl. sitemap.xml and robots.txt) |
| `npm start` | Start the API (production mode when `NODE_ENV=production` is set in `server/.env` or the host environment) |
| `npm run seed` | Seed placeholder products/gallery (only into empty collections) and the admin account. `npm --prefix server run seed -- --fresh` replaces them. |
| `npm --prefix server run create-admin` | Create or reset the admin account from env vars |
| `npm test` / `npm run lint` | Server unit tests / client lint |

### Deployment

- **Single server:** `npm run build`, set `SERVE_CLIENT=true` and `NODE_ENV=production` in `server/.env`, then `npm start` — Express serves the API and the built site.
- **Separate hosting:** deploy `client/dist` to any static host (with SPA fallback to `index.html`) and set `VITE_API_URL` to the API URL; add the site origin to `CLIENT_ORIGIN` on the server. Prefer serving both under the same domain so the admin cookie stays first-party.
- Behind a proxy, set `TRUST_PROXY` (e.g. `1`) so rate limiting sees real client IPs. Use HTTPS (the session cookie is `Secure` in production).

## Content still needed from Cafe Milano

Everything below is clearly marked on the site as a placeholder or "to be confirmed":

- [ ] **Contact details** — address, email, business email, phone, opening hours (`client/src/config/site.js`)
- [ ] **Social media URLs** (`site.social` in the same file); icons show as "coming soon" until set
- [ ] **Map** — Google Maps embed URL once the address is confirmed (`site.contact.mapEmbedUrl`)
- [ ] **Products** — real names, origins, coffee types, roast levels, pack sizes, tasting notes and product photography. Edit in **/admin → Products** and untick "Placeholder".
- [ ] **Company story** for About Us (`client/src/data/content.js → about.story`) and approval of the brand introduction copy (`home.intro`)
- [ ] **Experience Center** — confirmed experience categories, interior/renders, location and (when ready) launch date
- [ ] **Brand photography** — the site currently uses licensed Unsplash stock (`client/src/data/images.js`); replace with Cafe Milano photography when available
- [ ] **Domain** — set `VITE_SITE_URL` for canonical URLs, Open Graph, sitemap and robots.txt
- [ ] **Email notifications** (optional) — plug an email provider into `server/services/notificationService.js` to receive an email for every enquiry

See **KNOWN-ISSUES.md** for a plain-language run guide and the list of known limitations.

The logo in `client/public/brand/` is the supplied Cafe Milano logo with its white background made transparent; proportions and colours are unchanged. The original file is kept as `cafe-milano-logo-original.png`.
