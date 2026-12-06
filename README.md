# X91 Plumbing website

One-page website for X91 Plumbing, a 24/7 emergency and general plumber in Waterford, Ireland.
Live at https://x91plumbing.ie (hosted on GitHub Pages).

## Making changes

- Page text, services, areas and FAQs: `src/App.tsx`
- Search/social tags and structured data: `index.html`
- Images, favicon, robots.txt, sitemap and custom domain (`CNAME`): `public/`

Every push to `main` rebuilds and republishes the site automatically (see `.github/workflows/deploy.yml`).

## Running locally

```
npm install
npm run dev
```

## Google reviews

Paste the Google Business Profile reviews link into `GOOGLE_REVIEWS_URL` at the top of `src/App.tsx`.
While it is empty, the reviews section is hidden.
