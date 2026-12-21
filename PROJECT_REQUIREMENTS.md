# Project requirements and status

This summarises the agreed brief for the Haus of Marathi website and tracks what is built. The full original brief is kept by the project owner.

## The brief in short

- A premium, clean, **pastel-pink** website that feels like the boutique: white walls, pink shelves, arched niches and gold details.
- **Simple, everyday words** throughout. No fashion jargon.
- Works well on every device: phones, tablets, iPads, laptops and desktops.
- A **rental** platform, not a shop. Customers send requests, and the founders confirm personally. **No online payments** until the owner explicitly approves them.
- Target running cost: **₹0 per month**.
- Easy to find on Google for “Haus of Marathi” and for rental searches in Amravati.
- The founders will manage pieces, bookings and photos from a simple, phone-friendly admin dashboard (Phase 5).

## Confirmed business details

| Item | Value |
| --- | --- |
| Name | Haus of Marathi (हौस of Marathi) |
| Founders | Mrs. Sampada Katolkar, Ms. Renuka Lodam |
| Address | 4th Floor, Shivray Complex, Kathora Naka, Pote Road, Amravati, Maharashtra 444605 |
| Hours | Mon–Sat 12–9 PM; Sun 3–8 PM |
| Instagram | https://www.instagram.com/haus_of_marathi/ |
| Logo | Supplied as `pictures/Logo.png` (gold on deep red); a transparent gold version is generated for the site |

## Still needed

- WhatsApp Business number, phone numbers and business email. Add these in `src/data/site.ts`.
- Real pieces, photographs, prices and sizes.
- Rental policies: duration, deposit, delivery, cancellation, late return and damage. The FAQ shows these as “being finalised” until they are approved.
- The founders' story, biographies and photographs.
- The exact Google Maps pin, once the Google Business Profile exists.

## Notifications (decided)

- **SMS is not free in India.** It needs DLT registration of about ₹5,900 plus a charge per message, so it is not used.
- **Customer to boutique:** a free WhatsApp click-to-chat message, already written for the customer, containing the request details. This is built.
- **Email to the founders when a request arrives:** planned for Phase 4, sent from the boutique's own Gmail through a server function. It costs nothing and needs no extra app.
- **Dashboard notifications:** Phase 5.

## Status

| Phase | Status |
| --- | --- |
| 1. Discovery and planning | Done. Direction changed to pastel pink with simple language. |
| 2. Baseline website | **Built**. See below. |
| 3. Brand assets and collections | Logo and 12 boutique photos in use. Waiting on product photos and details. |
| 4. Rental backend (Supabase, email) | Not started |
| 5. Founders' dashboard | Not started |
| 6. Testing and SEO | Lighthouse (mobile, home): accessibility, best practices and SEO 100. Home LCP about 2.1 s on throttled mobile (under the 2.5 s target; the word-by-word headline accounts for most of it). |
| 7. Deployment | Not started. Needs owner's Cloudflare and GitHub accounts. |

### Sections (kept to a minimum)

A piece can be in more than one section, for example a Nauvari saree in both *Nauvari & Baravaari* and *Bridal*.

Every section has an English and a Marathi name, shown together everywhere.

- **Clothing (कपडे):** Bridal · Nauvari & Baravaari · Designer sarees · Ready to wear · Lehengas · Designer blouses · Shela · Sarees for sale
- **Accessories (दागिने व ॲक्सेसरीज):** Necklace sets · Earrings & nath · Bangles · Rings · Hair accessories · Waistbands (Kamarbandh)

**Sarees for sale:** the boutique is mainly for rent, but a few sarees are sold. A piece with `forSale: true` gets a `/buy/...` page with an "Ask to buy on WhatsApp" button. It never goes in the Rental Bag and is always labelled "For sale".

**Most rented:** the homepage shows pieces with a `mostRented` position. The current order is a placeholder until real rental numbers exist.

**Founders' names:** Ms. Renuka Lodam first at the start of pages (`site.founders`), Mrs. Sampada Katolkar first in the footer at the end (`site.foundersClosing`).

There are no occasion pages (removed at the owner's request). The request form still asks “What's the occasion?” so the founders know.

### What works now

- Homepage, clothing, accessories, 14 section pages, “new in”, a page for each piece (rent or buy), Rental Bag, How to rent, Visit us (with map), Questions, and a 404 page. No Our Story page (owner's choice).
- Language switch: English (default), मराठी, हिंदी. Names of products and sections stay in English. Marathi and Hindi wording needs the founders' check.
- No em dashes anywhere in the website text (owner's preference).
- Search, section and colour filters, sort and quick look on listing pages. Filters are kept in the page link, so a filtered list can be shared.
- Rental Bag with dates and sizes, “Saved for later”, and Complete the Look (add matching accessories).
- Request form with validation. It opens WhatsApp with the full request and a reference number, then shows a clear “press Send in WhatsApp” screen. It never claims the request was received.
- “Open now” status in India time, and today's hours highlighted.
- SEO: page titles, descriptions, canonical links, Open Graph, sitemap, robots.txt, and ClothingStore, WebSite and BreadcrumbList structured data. Sample pieces are marked `noindex` and left out of the sitemap.

### Placeholders, clearly labelled on the site

- All 15 pieces are **sample listings**, with drawn placeholders, no prices and the label “Sample listing”.
- The founders' photos and biographies, and the full brand story.
- All rental policies.
