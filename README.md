# Studio Nexivo website

The website for [studionexivo.com](https://www.studionexivo.com), built with React and Vite and
pre-rendered to static HTML so every page loads fast and is fully readable by Google.

## Commands

```bash
npm install      # install dependencies
npm run dev      # local site at http://localhost:5173 (includes the blog editor at /admin)
npm run build    # production build in dist/ (Vite build + pre-render + sitemap)
npm run preview  # preview the production build
npm run lint     # check the code
```

## How it is put together

| Folder / file | What it holds |
|---|---|
| `src/config/site.js` | Business details: name, phone, WhatsApp, email, hours, delivery times. Change them here once. |
| `src/data/services.jsx` | Service pages content (one entry per `/services/<slug>`). |
| `src/data/faqs.js` | FAQs shown on the Pricing page. |
| `src/content/posts.json` | Blog posts. |
| `src/seo/meta.js` | Title, description, canonical and structured data for every page. |
| `scripts/prerender.js` | After the build, writes a static HTML file for every page, `404.html` and `sitemap.xml`. |
| `bot/` | The WhatsApp bot, deployed separately on Render (see `bot/README.md`). |

## Writing blog posts

1. Run `npm run dev` and open http://localhost:5173/admin.
2. Write or edit a post and click **Save to posts.json**. Drafts stay hidden.
3. Commit and push `src/content/posts.json`. Vercel rebuilds, and the post gets its own page,
   meta tags and a sitemap entry.

The editor only exists in local development. It is not part of the live site, so there is no
admin login to protect.

## Environment variables

Copy `.env.example` to `.env` for local work and add the same keys in Vercel. All are optional:

- `VITE_GOOGLE_SHEET_URL`: Google Apps Script web app that saves enquiries to the leads sheet.
- `VITE_EMAILJS_*`: EmailJS keys to email the brochure and contact enquiries.
- `VITE_PAGESPEED_API_KEY`: Google PageSpeed Insights key for the Website Health Check.

## Lead sheet script

The Google Apps Script code for the leads sheet is in `src/utils/sheetService.js`
(`GOOGLE_APPS_SCRIPT_CODE`). It filters spam. After changing it, redeploy the script as a new version.

## Hosting

Deployed on Vercel. `vercel.json` serves the pre-rendered pages with clean URLs and returns the
real `404.html` for unknown addresses.
