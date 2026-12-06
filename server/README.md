# Future Admin Backend (Planned)

This folder is a placeholder for a future Node.js + Postgres backend that will
power an admin panel and a public availability banner.

## Planned Endpoints

- `GET /site-settings`
  - Returns availability banner state and text.
- `POST /site-settings`
  - Updates availability banner state and text (protected route).

## Suggested Postgres Schema

```sql
CREATE TABLE site_settings (
  id SERIAL PRIMARY KEY,
  banner_enabled BOOLEAN NOT NULL DEFAULT false,
  banner_text TEXT NOT NULL DEFAULT 'Currently unavailable for new call-outs.',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## Notes

- Add simple authentication for the admin panel (Supabase Auth or JWT).
- Host API on a free tier (Render, Railway, Fly.io) and use a managed Postgres
  (Supabase, Neon).

