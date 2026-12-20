# Cafe Milano — how to run it, and what still needs fixing

## Run it on your computer

You need **Node.js 20+** and **MongoDB** (either install MongoDB Community, run `docker compose up -d` if you have Docker, or use a free MongoDB Atlas database).

```bash
# 1. In the project folder, install everything
npm run install:all

# 2. Create the settings files
cp server/.env.example server/.env
cp client/.env.example client/.env
#    Open server/.env and set:
#      MONGODB_URI     your MongoDB connection (the default works for local MongoDB)
#      JWT_SECRET      any long random text (32+ characters)
#      ADMIN_EMAIL / ADMIN_PASSWORD   the login you want for /admin

# 3. Load the sample products and gallery, and create your admin login
npm run seed

# 4. Start the API (terminal 1) and the website (terminal 2)
npm run dev:server
npm run dev:client
```

Open http://localhost:5173 for the website and http://localhost:5173/admin for the dashboard.
On Windows, use `copy` instead of `cp` in step 2.

## Content you need to supply (marked "to be confirmed" or "sample" on the site)

| What | Where to change it |
| --- | --- |
| Address, email, phone, opening hours | `client/src/config/site.js` → `contact` |
| Instagram / Facebook / TikTok / LinkedIn links | `client/src/config/site.js` → `social` |
| Google Map | `client/src/config/site.js` → `contact.mapEmbedUrl` |
| Real products (name, origin, roast, pack size, photos) | Admin → Products (untick "Placeholder") |
| Company story, approved brand introduction | `client/src/data/content.js` → `about.story`, `home.intro` |
| Experience Center details, confirmed experiences, photos | `client/src/data/content.js` → `experience` |
| Your own photography (currently Unsplash stock) | `client/src/data/images.js`, Admin → Gallery |
| Your domain name | `client/.env` → `VITE_SITE_URL` |

## Known issues and limitations

1. **Photos load from Unsplash over the internet.** They work, but they are stock images, not Cafe Milano's. With no internet they show a brown "Image to be replaced" panel.
2. **No email alerts for new enquiries.** Enquiries are saved and visible in the admin dashboard, but nobody is emailed. An email service can be plugged into `server/services/notificationService.js`.
3. **Uploaded images are stored on the server's disk** (`server/uploads`). On hosts with temporary disks (e.g. Render free tier, Heroku) they will disappear on restart; production needs persistent storage or a service like Cloudinary/S3.
4. **The sample admin password in `.env.example` must be changed** before going live. In production the server refuses the example password.
5. **JavaScript size is about 230 KB (gzipped)** because of the animation libraries. Fine on most connections; could be trimmed later.
6. **Admin "Delete" uses the browser's built-in confirm popup** — functional, but plain-looking.
7. **Automated tests are limited** to server utilities (`npm test`). Pages, forms and the admin were tested by hand/with a browser script, not with a committed test suite.
8. **GitHub:** the repository has no `main` branch yet; everything is on `claude/project-thread-65im1e`.
