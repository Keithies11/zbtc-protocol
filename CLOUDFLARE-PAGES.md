# Serving the miner site from Cloudflare Pages

The site is plain static files in `public/`. **Live since 2 January 2027:** `https://miner.zynintel.com` is served by Cloudflare Pages (project `zbtc-miner`, production branch `main`, no build command, output directory `public`), with security headers from `public/_headers`. `vercel.json` is a legacy copy of the same headers; `test/CloudflareHeaders.test.js` keeps the two identical.

## Why Cloudflare Pages

- The free Vercel "Hobby" plan is meant for personal, non-commercial use and has no data-processing agreement. Cloudflare's data-processing addendum applies automatically to its self-serve customers, and the domain is already on Cloudflare.
- No build step is needed.

## One-time setup (Cloudflare dashboard)

1. **Workers & Pages** > **Create** > **Pages** > **Connect to Git** > choose this repository (`zbtc-protocol`), branch `main`.
2. Project name: `zbtc-miner`. Framework preset: **None**.
3. **Build command:** leave empty. **Build output directory:** `public`. Save and deploy.
4. Open the preview address (`https://zbtc-miner.pages.dev`) and check the site loads, the wallet button works, and the browser console shows no blocked requests.
5. Check the headers: `curl -sI https://zbtc-miner.pages.dev | grep -i -E "content-security|x-frame|strict-transport"`.

## Cut over `miner.zynintel.com` (completed 2 January 2027)

1. `miner.zynintel.com` was removed from the Vercel project's Domains.
2. It was added under Cloudflare Pages > the project > **Custom domains**; Cloudflare replaced the `miner` DNS record (now a CNAME to `zbtc-miner.pages.dev`).
3. Checked afterwards: HTTP 200, identical page, all security headers present, valid certificate.
4. The Vercel project no longer serves any domain and can be deleted.

## Afterwards

- The Privacy Notice on zynintel.com now names Cloudflare as the miner site's host (done).
- Still to do: delete the old Vercel project, then remove `vercel.json` and `.vercelignore` and point the test at `public/_headers`.
- Cloudflare Pages serves `index.html` for unknown paths when there is no `404.html`, as Vercel's rewrite did.
