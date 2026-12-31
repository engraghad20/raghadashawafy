# Portfolio deployment

## GitHub

Do not push this portfolio into `engraghad20/NutriMind`: its README and root files identify it as a separate nutrition application.

The owner must confirm this portfolio's actual synced repository in Lovable → Project settings → Git. Lovable's Git sync creates a new private repository when initially connected; it cannot connect an existing repository. The GitHub API connection is separate from Git sync and does not prove automatic synchronization is active.

## Vercel

After confirming the portfolio repository, import that repository in Vercel and select its actual production branch.

Verified project settings:
- Framework: Vite
- Root directory: repository root
- Install command: `bun install`
- Build command: `bun run build`
- Output directory: `dist`

Configure the application's existing public client environment settings in Vercel, without copying server credentials into browser variables. Lovable Cloud remains the backend; do not deploy its function files as Vercel functions.

`vercel.json` proxies CDN asset paths to the published Lovable origin before the SPA fallback. That proxy has not yet been tested on a Vercel deployment. Publish the updated Lovable version and verify the PDF and all PNG assets through the proxy during initial Vercel QA.

After importing the Git repository, verify a new synchronized commit triggers a successful production deployment. Confirm the deployed commit, project image, PDF download, individual PNG downloads, and mobile navigation before marking automatic deployment complete.

No Vercel deployment or production URL has been verified for this update.
