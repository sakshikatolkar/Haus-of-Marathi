# Setup

## Run the site on your computer

1. Install [Node.js](https://nodejs.org) 22.23 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open http://localhost:4321.

## Update boutique details

Edit `src/data/site.ts`:

- `whatsapp`: the number with country code and digits only, for example `'919800000000'`. Until this is set, WhatsApp buttons open WhatsApp and let the customer choose the chat.
- `phones`: for example `[{ label: 'Boutique', number: '+91 98000 00000' }]`. The “Call” buttons appear automatically once a number is added.
- `email`: the email card on the Visit page appears automatically once this is set.

## Add or change sections and pieces

Edit `src/data/catalog.ts`. Every section and piece gets its own page, menu entry and sitemap entry automatically. List every section a piece belongs to in its `sections` array (the first one is its main section). When a sample piece is replaced with a real one, set `sample: false`.

> In Phase 5 the founders will do this from the admin dashboard instead.

## Add photographs

1. Put the original photo in `/pictures`. Originals are not committed to Git because they are very large.
2. Add a line to the `photos` list in `scripts/prepare-images.mjs`, for example `['IMG_1234.JPG', 'boutique/new-photo.jpg']`.
3. Run `npm run images`. Photos are straightened and resized, and their colours are never changed.
4. Register the photo in `src/data/photos.ts` with a clear description (alt text).

## Environment variables

Copy `.env.example` to `.env` for local settings. Never commit `.env`. Nothing is required for the current version.
