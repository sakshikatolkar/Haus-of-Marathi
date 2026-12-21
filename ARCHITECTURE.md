# Architecture

## Today (Phase 2 baseline)

```
Astro 7 (static pages)  +  React islands (interactive parts)  +  Tailwind CSS 4
        │
        └── dist/  →  Cloudflare Pages (free, global CDN, HTTPS)
```

- **Astro** turns every page into ready-made HTML at build time, which is fast and easy for Google to read. JavaScript loads only for interactive parts: filters, the Rental Bag, the date picker and Complete the Look.
- **Data** comes from `src/data/*.ts`. Pages read it only through the helpers in `src/data/catalog.ts`, so swapping to a database later changes one layer, not every page.
- **Images:** originals stay in `/pictures`, which is ignored by Git. `npm run images` makes 2400px masters in `src/assets/images/`. Astro then builds AVIF and WebP versions at 420–1700px wide, lazy-loaded, with sizes chosen per layout.
- **The Rental Bag** is stored in the customer's own browser (`localStorage`). Nothing is sent until the customer sends a request.
- **Requests** currently go by WhatsApp click-to-chat (`wa.me`), with a pre-written message and a reference number. This is free and needs no API.

### Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/clothing`, `/accessories` | Departments |
| `/clothing/[slug]`, `/accessories/[slug]` | Section pages (from data). A piece can appear in several sections |
| `/new` | New in |
| `/rent/[slug]` | One page per piece for rent |
| `/buy/[slug]` | One page per piece for sale (WhatsApp enquiry, no bag, no payment) |
| `/bag` | Rental Bag and request (not indexed) |
| `/how-to-rent`, `/visit`, `/faq` | Information pages (there is no Our Story page, by the owner's choice) |

## Languages

English is the main language and is what Google sees. Visitors can switch to मराठी or हिंदी (top right).
`src/scripts/i18n.ts` swaps visible text using `src/i18n/dict.ts`, a list keyed by the English text.
Names stay in English on purpose: products, sections, sizes, the brand, WhatsApp, Instagram, "Rental bag".
The "How to rent" steps (`src/data/steps.ts`) always show two languages together.
The choice is remembered in the visitor's browser (`hom.lang`). To translate new text, add its exact English wording to the dictionary.

## Next: Phases 4 and 5 (planned, not built)

```
Browser ──► Cloudflare Pages Function  /api/request
              │  validate, Turnstile spam check, rate limit, de-duplicate
              ├─► Supabase Postgres   (insert booking_request, status = pending)
              ├─► Email to founders   (boutique Gmail SMTP, free)
              └─► respond with the reference number → confirmation screen
Founders ──► /admin (React, Supabase Auth, Row Level Security)
```

- **Database:** Supabase Free (500 MB). Tables: `sections`, `pieces`, `piece_sections`, `piece_images`, `piece_matches`, `booking_requests`, `booking_items`, `blocked_dates`, `notifications`, `admin_users`. `pieces` carries `for_sale` and `most_rented` (later this can be worked out from confirmed bookings).
- **No double bookings:** a Postgres exclusion constraint on `tstzrange` stops two *confirmed* bookings overlapping for the same piece (or physical unit). Pending requests never block dates.
- **Content updates:** when a founder saves a piece, a Cloudflare deploy hook rebuilds the site (about 1–3 minutes). Availability is always read live.
- **Photos:** compressed to WebP in the browser before upload to Supabase Storage (1 GB free).
- **Keeping the free database awake:** Supabase pauses free projects after 7 days without activity. A free daily scheduled check (Cloudflare Cron) keeps it active, and a weekly export backs up the data.
- **Secrets** live only in Cloudflare's environment settings, never in code. See `.env.example`.

## Cost check (December 2026)

| Service | Free allowance | Notes |
| --- | --- | --- |
| Cloudflare Pages | Unlimited static requests, 500 builds a month | Free `.pages.dev` address with HTTPS |
| Supabase | 500 MB database, 1 GB storage, 5 GB egress | Pauses after 7 inactive days (handled as above) |
| WhatsApp click-to-chat | Free | The automated WhatsApp API is paid, so it is not used |
| Gmail SMTP | Free (Gmail's daily sending limits apply) | For founder notification emails |
| SMS | Not free in India | Not used without owner approval |

## Portability

Everything is standard: static HTML, Postgres, SQL migrations in Git, and plain image files. The site can move to another host or database without a rewrite.
