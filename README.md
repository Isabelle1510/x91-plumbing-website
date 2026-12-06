# X91 Plumbing website

One-page website for X91 Plumbing, a 24/7 emergency and general plumber in Waterford, Ireland.
Live at https://x91plumbing.ie (hosted on GitHub Pages).

## Making changes

- Services, areas, FAQs, phone number and profile links: `src/content.ts`
- Page layout and other text: `src/App.tsx`
- Search and social sharing tags: `index.html`
- Images, favicon, robots.txt, sitemap and custom domain (`CNAME`): `public/`

The build writes the page as plain HTML (`scripts/prerender.mjs`) and adds Google's business
details and FAQ data from `src/content.ts`, so they always match what is on the page.
When the page changes, update `<lastmod>` in `public/sitemap.xml`.

Every push to `main` rebuilds and republishes the site automatically (see `.github/workflows/deploy.yml`).

## Running locally

```
npm install
npm run dev
```

## Google reviews

Paste the Google Business Profile reviews link into `GOOGLE_REVIEWS_URL` in `src/content.ts`,
and add the profile's own link to `PROFILE_LINKS`.
While it is empty, the reviews section is hidden.
