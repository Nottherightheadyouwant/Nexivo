# Studio Nexivo website

**Next.js 15** site for [www.studionexivo.com](https://www.studionexivo.com), deployed on Vercel from this repo.

- `npm install`, then `npm run dev` (local) or `npm run build` (production build)
- Blog posts: `src/content/posts.json` (written by the blog automation and the founders' editor at `/admin`); covers in `public/blog/`
- Business facts, prices, work and founders: `src/content.ts`; service pages: `src/data/services.json`
- Analytics: Google Tag Manager `GTM-N64DNR9D` (GA4 `G-0CZB6VMWHG` fires inside it), loaded only on studionexivo.com after cookie consent
- Search Console: verification meta tag in `src/content.ts` plus `public/google0b6d939ae2b8eb8f.html`
- Enquiries: saved to the Google Sheet (Apps Script) and emailed to studio.nexivo@gmail.com through Web3Forms (key in `src/content.ts`)
- WhatsApp bot: `bot/` (deployed separately on Render, see `render.yaml`)

---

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

1. Go to https://www.studionexivo.com/admin and click **Sign in with GitHub**.
   Only the GitHub usernames listed in `ADMIN_GITHUB_USERS` can get in.
2. Write or edit a post and click **Save & publish**. Drafts stay hidden.
3. The save is committed to GitHub under your name, and Vercel republishes the site in about a
   minute. The post gets its own page, meta tags and a sitemap entry.

Formatting inside text blocks: `[link text](/services/seo)` makes an internal link,
`[source](https://...)` an external link (opens in a new tab), and `**text**` bold.
Every cover image needs alt text (the editor has a field for it).

Branded cover images: `python3 scripts/make_blog_cover.py --slug my-post --title "Post title" --category "SEO"`
writes `public/blog/my-post.webp` (1200×630, also used as the share image). Set the post's cover to `/blog/my-post.webp`.

If both founders edit at the same time, the second save is stopped with a message to reload,
so nobody overwrites the other's work.

Running `npm run dev` gives the same editor at http://localhost:5173/admin without signing in;
there it saves straight into `src/content/posts.json`.

| Folder / file | What it holds |
|---|---|
| `api/auth/*` | GitHub sign-in for the admin (Vercel serverless functions). |
| `api/posts.js` | Loads and saves posts by committing `src/content/posts.json` to GitHub. |

## Environment variables

Copy `.env.example` to `.env` for local work and add the same keys in Vercel. All are optional:

- `VITE_GOOGLE_SHEET_URL`: Google Apps Script web app that saves enquiries to the leads sheet.
- `VITE_EMAILJS_*`: EmailJS keys to email the brochure and contact enquiries.
- `VITE_PAGESPEED_API_KEY`: Google PageSpeed Insights key for the Website Health Check.
- `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `SESSION_SECRET`, `ADMIN_GITHUB_USERS`: the admin sign-in
  (server only, see `.env.example` for how to create the GitHub OAuth app).

## Lead sheet script

The Google Apps Script code for the leads sheet is in `src/utils/sheetService.js`
(`GOOGLE_APPS_SCRIPT_CODE`). It filters spam. After changing it, redeploy the script as a new version.

## Hosting

Deployed on Vercel. `vercel.json` serves the pre-rendered pages with clean URLs and returns the
real `404.html` for unknown addresses.
