# Project decisions

- Use Vitest with jsdom for frontend rule tests; mock external requests so tests never require live services.
- External Vercel hosting must proxy `/__l5e/assets-v1/` to the published Lovable origin before the SPA fallback, because CDN asset pointers use same-origin paths.