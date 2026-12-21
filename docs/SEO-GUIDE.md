# Muglocana Website: Speed & SEO Guide

*How www.muglocana.co.ke was optimized (December 2026), and a checklist to repeat it.*

Stack: React 19 + TypeScript + Vite + React Router 7 + Tailwind, hosted on Vercel, DNS on Cloudflare, domain at Novahost.

---

## 1. What was wrong (before)

| Problem | Effect |
|---|---|
| Camera-original photos (up to 8192 px, 3.6 MB each), ~18 MB on the home page | Images took seconds to appear when scrolling |
| All 3 hero slides and all portfolio images loaded at once | Slow first load, wasted data |
| Files cached for only 4 hours | Visitors re-downloaded everything often |
| Every page titled "MC", no description | Google could not tell pages apart |
| Empty `<div id="root">` HTML; content only after JavaScript | Google indexes slower; WhatsApp/LinkedIn previews empty |
| No sitemap, broken robots.txt | Google had no page list |
| Unknown addresses returned the homepage (200) | Google "soft 404" warnings |
| "Discover More" linked to `/solutions` (does not exist) | Broken link |
| Old Google Maps name "MC Laptops" | Brand split between two names |

---

## 2. Images and caching

### 2.1 Small WebP copies of every photo
- **Where:** `public/` (files like `droneh-1920.webp`, `blog/ai-480.webp`), made by `scripts/resize-images.mjs`.
- **How:** each JPG gets WebP copies 480, 960, 1024, 1600 and 1920 px wide at quality 72.
- **Why:** a hero went from 3.6 MB to ~170 KB; the home page from ~18 MB to under 1 MB.

### 2.2 `responsiveImage()` helper
- **Where:** `src/utils/responsiveImage.ts`
- **How:** `{...responsiveImage('/blog/ai.jpg')}` produces `src` + `srcSet`, so each phone or PC downloads only the size it needs.
- **Used in:** `HeroSection`, `PortfolioCard`, `BlogCard`, `BlogDetails`, `PortfolioDetails`, `About`.

### 2.3 Loading rules
- Hero: only slide 1 loads first (`fetchPriority="high"`); slides 2–3 after the page has loaded.
- Everything below the screen: `loading="lazy"` and `decoding="async"`.
- Every `<img>` has `width`/`height` so the page does not jump.
- Logo: 96 px WebP (3 KB instead of 119 KB).

### 2.4 Cache headers
- **Where:** `vercel.json` → `headers`
- `/assets/*` (Vite files with a hash in the name): `max-age=31536000, immutable` (1 year).
- Images and video: `max-age=2592000` (30 days). **Rename a file if you replace an image.**

---

## 3. SEO Phase 1: titles, sitemap, robots

### 3.1 Per-page title and description
- **Where:** `src/components/Seo.tsx`, used at the top of every file in `src/pages/`.
- **How:** add this at the top of the page:

    ```tsx
    <Seo
      title="Contact Us"
      description="Contact Muglocana Technologies at Taj Towers..."
      path="/contact"
    />
    ```

    It outputs `<title>`, meta description, canonical URL, Open Graph and Twitter tags. Detail pages use their data (blog title + excerpt + image).

- **Why:** the title is the blue link in Google and the strongest on-page signal.
- **Rules:** title 50–60 characters, description 140–160, every page unique, include the service + "Kenya"/"Nairobi" where natural.

### 3.2 Sitemap
- **Where:** `vite.config.ts` → `sitemap()` plugin; page list in `react-router.config.ts` → `PAGES`.
- **How:** every build writes `sitemap.xml`. Services, portfolio and blog pages come from `src/data/*.ts` automatically.

### 3.3 robots.txt
- **Where:** `public/robots.txt` (allows everything, points to the sitemap).

### 3.4 Company info for Google (structured data)
- **Where:** `src/root.tsx` → `organization` (LocalBusiness JSON-LD).
- Name, former names (`MC Laptops`, `MC Technologies`), logo, address, phone, email.

### 3.5 Share image
- `public/og-image.jpg`, 1200×630, shown when links are shared.

---

## 4. SEO Phase 2: pre-built pages and real 404s

### 4.1 Prerendering
- **Where:** `react-router.config.ts` (`ssr: false`, `prerender: [...PAGES, '/404']`).
- **How:** `npm run build` saves every page as finished HTML, e.g. `dist/client/about/index.html`, with text, title and meta already inside. React takes over in the browser.
- **Why:** Google sees the content immediately, social previews work.

### 4.2 Structure (replaces `index.html`, `main.tsx`, `App.tsx`, `routes/index.tsx`)
| File | Role |
|---|---|
| `src/root.tsx` | HTML shell for all pages: head, fonts, favicon, verification tag, JSON-LD, theme |
| `src/routes.ts` | List of pages and their addresses |
| `src/layouts/MainLayout.tsx` | Navbar + footer (unchanged) |
| `src/pages/*.tsx` | Pages (unchanged apart from `<Seo />`) |

### 4.3 Real 404
- `buildEnd` in `react-router.config.ts` copies the 404 page to `dist/client/404.html`.
- `vercel.json` no longer sends every address to the homepage; Vercel shows `404.html` with status 404.

### 4.4 Vercel settings (`vercel.json`)
- `"outputDirectory": "dist/client"`, `"trailingSlash": false`.

### 4.5 Theme
- `theme-provider.tsx` reads the saved theme after load; a small script in `root.tsx` applies it early (no flash).

---

## 5. Domain and Google setup

1. **One main address:** Vercel → Project → Settings → Domains → `muglocana.co.ke` → Redirect to `www.muglocana.co.ke` (308). Do it in Vercel, not Cloudflare, to avoid loops.
2. **Search Console:** verification tag in `src/root.tsx` (`google-site-verification`). Then Sitemaps → submit `sitemap.xml`.
3. **Check a page:** Search Console → URL Inspection → "View crawled page".

---

## 6. Google Business Profile (MC Laptops → Muglocana)

1. Edit the **existing** MC Laptops profile (keep reviews), do not create a new one.
2. Name: **Muglocana Technologies** (no extra keywords).
3. Website: `https://www.muglocana.co.ke`
4. Address and phone exactly as on the site: Taj Towers, Upperhill Road, Nairobi; +254 714 665 512.
5. Primary category: Computer consultant / IT services. Additional: Computer store, Computer support and services, Computer security service, Software company.
6. Description starts with "Muglocana Technologies (formerly MC Laptops)…".
7. Add services, logo, photos; post "MC Laptops is now Muglocana Technologies".
8. Update Facebook, Instagram, directories with the same name, address, phone (NAP).

---

## 7. Checklists for the future

### Adding a new image
1. Put the JPG in `public/` (e.g. `public/blog/new-post.jpg`).
2. Run `npm run images`.
3. In code: `<img {...responsiveImage('/blog/new-post.jpg')} sizes="..." alt="Describe the image" loading="lazy" width={960} height={540} />`.
4. Use `loading="lazy"` unless it is the first thing on screen.

### Adding a new blog post, service or portfolio item
1. Add it to `src/data/blog.ts`, `services.ts` or `portfolio.ts` (with a unique `slug`).
2. Add its image as above.
3. `npm run build` → it is pre-rendered and added to the sitemap automatically.

### Adding a brand-new page
1. Create `src/pages/NewPage.tsx` with `<Seo title description path />` at the top.
2. Add `route('new-page', 'pages/NewPage.tsx')` in `src/routes.ts`.
3. Add `'/new-page'` to `PAGES` in `react-router.config.ts`.
4. Link to it from the navbar or footer.

### Before every push
- `npm run build` succeeds and lists "Prerender (html)" for each page.
- No image over ~300 KB in what you added.
- Each new page has a unique title and description.

### Optimizing another website (general checklist)
1. Measure: PageSpeed Insights (pagespeed.web.dev) on mobile.
2. Images: resize to display size, WebP/AVIF, `srcset`, lazy-load below the fold, width/height set.
3. Caching: long cache for hashed assets, 30 days for images, no-cache for HTML.
4. Unique title + description per page; canonical URL; Open Graph image.
5. `robots.txt` + `sitemap.xml`; submit in Search Console.
6. Pre-render or server-render content pages; real 404 status for unknown URLs.
7. One domain (www or not) with 301/308 redirect.
8. Structured data (Organization/LocalBusiness, BlogPosting).
9. Google Business Profile with consistent name, address, phone.
10. Re-measure and watch Search Console coverage over the next weeks.

---

## 8. Useful commands

| Command | What it does |
|---|---|
| `npm install` | Install packages (after pulling changes to package.json) |
| `npm run dev` | Local development server |
| `npm run build` | Type-check, build and pre-render every page to `dist/client` |
| `npm run preview` | Serve the built site locally |
| `npm run images` | Make WebP copies of new photos in `public/` |
