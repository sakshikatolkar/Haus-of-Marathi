# Deployment (Phase 7: not done yet)

The steps below will be followed together with the owner. Nothing has been deployed or registered yet.

## 1. Cloudflare Pages (free)

1. The owner creates a free Cloudflare account and connects the GitHub repository.
2. Build command: `npm run build`. Output folder: `dist`. Environment variable: `NODE_VERSION=22`.
3. Project name: `hausofmarathi`. This gives https://hausofmarathi.pages.dev, if the name is available.
4. Every push to `main` then publishes automatically.

## 2. Google Search Console

1. Add the property `https://hausofmarathi.pages.dev`.
2. Choose “HTML tag” verification and put the code in Cloudflare's environment variables as `PUBLIC_GOOGLE_SITE_VERIFICATION`, then redeploy.
3. Submit the sitemap: `https://hausofmarathi.pages.dev/sitemap-index.xml`.
4. Use “URL inspection”, then “Request indexing” for the home page.

## 3. Google Business Profile

Create or claim the profile for the Amravati address, add the website link, and then update `mapsLink` and `mapsEmbed` in `src/data/site.ts` with the exact pin.

Google decides the final ranking and appearance in search, so no position can be guaranteed.
