# Haus of Marathi

The website for **Haus of Marathi** (हौस of Marathi), a designer clothing and accessories rental boutique in Amravati, Maharashtra.

Customers browse outfits and accessories, choose their dates, and send a rental request. The founders confirm each booking personally. There are no online payments.

## The story behind this website

Haus of Marathi is my mother's business. Mrs. Sampada Katolkar founded it with Ms. Renuka Lodam, and together they have built a boutique where women find the perfect Nauvari, Paithani, lehenga or jewellery for the days that matter most.

In Marathi, *हौस* means a heartfelt love for something. That love is in every piece they choose, and I wanted the website to carry the same feeling.

Until now, every customer had to visit the boutique or ask on WhatsApp just to see what was available. I built this website to change that. Now anyone can explore the collection from their phone, see every piece in clear, detailed photos, put together a complete look, and send a booking request in a few taps. My mother and her partner can spend less time answering the same questions and more time doing what they love: helping each customer feel beautiful.

It is my way of helping her business grow, and of bringing a little more of हौस to everyone who walks through the door, whether in person or online.

*Sakshi Katolkar*

- **Live address (planned):** https://hausofmarathi.pages.dev
- **Instagram:** [@haus_of_marathi](https://www.instagram.com/haus_of_marathi/)

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build in dist/
npm run preview    # preview the production build
npm run images     # re-process boutique photos from /pictures (see SETUP.md)
npm run products   # prepare product photos from /pictures/products, up to 4K
npm run logo       # rebuild the sharp vector logo
```

Requires Node.js 22.23 or newer.

## Where things live

| What | Where |
| --- | --- |
| Boutique details: address, hours, WhatsApp, phone, email | `src/data/site.ts` |
| Sections and pieces | `src/data/catalog.ts` |
| Boutique photographs and their descriptions | `src/data/photos.ts`, `src/assets/images/` |
| Product photographs (prepared by `npm run products`) | `src/assets/images/products/` |
| Marathi and Hindi wording | `src/i18n/dict.ts` |
| Colours, fonts and shared styles | `src/styles/global.css` |
| Pages | `src/pages/` |

## Documentation

- [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md): what the site must do, and project status
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): colours, type, shapes and tone of voice
- [ARCHITECTURE.md](ARCHITECTURE.md): how the site is built, and the plan for the database and admin
- [SETUP.md](SETUP.md): local development and adding photos
- [DEPLOYMENT.md](DEPLOYMENT.md): publishing to Cloudflare Pages and setting up Google

© Haus of Marathi. All rights reserved.
