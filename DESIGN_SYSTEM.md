# Design system

The website should feel like walking into the boutique: white walls, pastel pink shelves and counters, arched niches, gold rails and the gold logo. It is light, clean and pretty, with nothing dark or heavy.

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
| `gold` | `#b48a46` | Logo gold, for decoration and icons only, never body text |
| `gold-soft` | `#e7d3a8` | Fine gold lines and arch outlines |
| `ink` | `#3a2a30` | Body text (soft plum-brown, never pure black) |
| `muted` | `#75606a` | Secondary text |

Every text and colour pair meets WCAG AA contrast. Product photos should always sit on light backgrounds so garment colours look true.

## Type

- **Headings:** Cormorant Garamond 500/600, with italics for a graceful second line.
- **Body and interface:** Jost (variable), 17px base, with generous line height.
- **Marathi accents:** Tiro Devanagari Marathi, used for small decorative words such as हौस, नथ, पैठणी, लग्न. The English always appears alongside.

All fonts are self-hosted through `@fontsource`, so there are no Google Fonts requests.

## Shapes and motifs

- **The arch** (`.arch`, `.arch-full`) echoes the niches on the boutique walls. It is used for photo frames, piece cards and icons.
- **The jharokha** (scalloped Mughal arch, `/images/shapes/jharokha.svg`) is used inside the drawn placeholders.
- **The lotus,** taken from the logo, is used for section dividers and empty states.
- **The scalloped edge** sits at the top of the footer.

## Motion

- Content fades up gently as it scrolls in. Photos “open” upwards inside their arch.
- Images zoom slowly on hover. The gold हौस on the homepage shimmers softly.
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
