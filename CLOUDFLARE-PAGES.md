# Serving the miner site from Cloudflare Pages

The site is plain static files in `public/`. It can be served by Vercel (`vercel.json`) or Cloudflare Pages (`public/_headers`). A test (`test/CloudflareHeaders.test.js`) keeps the two sets of security headers identical.

## Why Cloudflare Pages

- The free Vercel "Hobby" plan is meant for personal, non-commercial use and has no data-processing agreement. Cloudflare's data-processing addendum applies automatically to its self-serve customers, and the domain is already on Cloudflare.
- No build step is needed.

## One-time setup (Cloudflare dashboard)

1. **Workers & Pages** > **Create** > **Pages** > **Connect to Git** > choose this repository (`zbtc-protocol`), branch `main`.
2. Project name: `zbtc-miner`. Framework preset: **None**.
3. **Build command:** leave empty. **Build output directory:** `public`. Save and deploy.
4. Open the preview address (`https://zbtc-miner.pages.dev`) and check the site loads, the wallet button works, and the browser console shows no blocked requests.
5. Check the headers: `curl -sI https://zbtc-miner.pages.dev | grep -i -E "content-security|x-frame|strict-transport"`.

## Cut over `miner.zynintel.com`

1. In **Vercel** > the project > **Settings** > **Domains**, remove `miner.zynintel.com`.
2. In Cloudflare Pages > the project > **Custom domains** > **Set up a custom domain** > `miner.zynintel.com`. Cloudflare replaces the DNS record for you (the zone is already on Cloudflare).
3. Wait a few minutes, then test `https://miner.zynintel.com/`.
4. Keep the Vercel project for a week in case you need to go back (re-add the domain there), then delete it.

## Afterwards

- Update the Privacy Notice on zynintel.com: the miner site is hosted by Cloudflare (no longer Vercel).
- Remove `vercel.json` and `.vercelignore` once you are sure you will not return to Vercel, and point the test at `public/_headers`.
- Cloudflare Pages serves `index.html` for unknown paths when there is no `404.html`, as Vercel's rewrite did.
