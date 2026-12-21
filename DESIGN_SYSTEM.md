# Design system

The website should feel like walking into the boutique: white walls, pastel pink shelves and counters, arched niches, gold rails, the lotus wall and the logo. It is light, clean and pretty, with nothing dark or heavy — but never a plain flat pink: backgrounds have soft movement and texture.

All tokens live in `src/styles/global.css` (`@theme`).

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `blush` | `#fdf7f8` | Page background: almost white, warm pink |
| `petal` | `#faeaee` | Soft section backgrounds |
| `rose` | `#f4d3db` | The boutique's shelf pink; image backdrops |
| `rose-mid` | `#e8b3c1` | Borders, outlines, decoration |
| `berry` | `#9c3d5d` | Small accents and links (readable on white) |
| `berry-deep` | `#7c2b48` | Main buttons; the only strong colour, used sparingly |
| `gold` | `#b48a46` | Rarely used; small decoration only |
| `gold-soft` | `#e7d3a8` | Fine gold lines and arch outlines |
| `ink` | `#3a2a30` | Body text (soft plum-brown, never pure black) |
| `muted` | `#75606a` | Secondary text |

Every text and colour pair meets WCAG AA contrast. Product photos should always sit on light backgrounds so garment colours look true.

## Type

- **Headings:** Cormorant Garamond 500/600, with italics for a graceful second line.
- **Body and interface:** Jost (variable), 17px base, with generous line height.
- **Marathi and Hindi:** Noto Serif Devanagari for headings and Marathi words, Noto Sans Devanagari for reading text. Both join ख properly and draw क्ष correctly on Apple devices in Marathi mode (Tiro was dropped because its ख looked like "रव"; Eczar was dropped because Safari showed क्ष as क्‍ष). Marathi accents are used for small decorative words such as हौस, नथ, पैठणी, लग्न. The English always appears alongside.

All fonts are self-hosted through `@fontsource`, so there are no Google Fonts requests.

## Shapes and motifs

- **The arch** (`.arch`, `.arch-full`) echoes the niches on the boutique walls. It is used for photo frames, piece cards and icons.
- **The jharokha** (scalloped Mughal arch, `/images/shapes/jharokha.svg`) is used inside the drawn placeholders.
- **The lotus,** taken from the logo, is used for section dividers and empty states.
- **The scalloped edge** sits at the top of the footer.
- **The lotus wall** (`.lotus-wall`, `.lotus-wall-soft`, `/images/shapes/lotus-butta.svg`) repeats the white lotus butta from the boutique's pink wall. Used behind page headers and the New in rail.
- **Rounded frames** (`.frame`) hold the hero and big feature blocks, inset slightly from the screen edge.

## Logo

The logo is the boutique's own design, recoloured from gold to **deep maroon** (`logo-maroon.png`, made by `npm run images`) because gold was too faint on pastel pink. The pearls and stones keep their natural colours. Favicons and the share card use the same maroon version.

## Backgrounds

- The whole site sits on a slowly drifting pastel mesh (blush, peach, lilac) with a very fine grain, so pages never look flat.
- The homepage hero is **flowing pastel silk** drawn live with a tiny WebGL shader (`SilkCanvas.astro`, no libraries). It ripples gently towards the mouse or finger, pauses when off-screen, and falls back to a soft gradient.

## Motion

- Content fades up gently as it scrolls in. Photos “open” upwards inside their arch.
- Headlines rise in word by word. Images zoom slowly on hover.
- Homepage: hero photos cross-fade with a slow zoom; a seal turns slowly; **Step inside** opens an arch into a full-screen photo as you scroll; section names glide past in a marquee; Clothing and Jewellery sections are arch panels that widen on hover (a swipeable row on phones); New in is a drag-to-scroll rail; the How renting works line fills as you scroll; the boutique gallery slides sideways while you scroll down (desktop).
- A soft maroon cursor with labels ("View", "Drag") appears for mouse users only.
- All of this lives in `src/scripts/motion.ts` — no animation libraries.
- Pages cross-fade when moving between them, using native view transitions.
- **All motion is off** when the visitor has “reduce motion” turned on, and nothing is ever hidden if JavaScript fails.

## Voice

- Simple, warm and everyday. Say “Visit us”, not “Atelier”, and “Modern”, not “Contemporary”.
- Speak as the boutique: “we”, “us”, “our”.
- Never invent prices, policies, reviews or founder details. Placeholders are labelled honestly, for example “Sample listing” and “Policy being finalised”.

## Layout and devices

- Designed mobile-first, then tablet, iPad and desktop. Content width tops out at 80rem.
- All tap targets are at least 44px. Inputs are 16px or larger, so iPhones don't zoom in.
- Phones get a full-screen menu and swipeable rows. Desktop gets dropdown menus with a photo.
