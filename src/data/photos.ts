/**
 * Boutique photographs used on the website, with their descriptions
 * (alt text for screen readers and Google Images).
 * To add a photo: list it in scripts/prepare-images.mjs, run `npm run images`,
 * then add it here.
 */
import type { ImageMetadata } from 'astro';
import jewelleryWall from '../assets/images/boutique/jewellery-wall.jpg';
import clothingRacks from '../assets/images/boutique/clothing-racks.jpg';
import entrance from '../assets/images/boutique/entrance.jpg';
import logoSign from '../assets/images/boutique/logo-sign.jpg';
import plumSaree from '../assets/images/boutique/plum-saree-pink-wall.jpg';
import lotusMural from '../assets/images/boutique/lotus-mural.jpg';
import redSaree from '../assets/images/boutique/red-saree-lotus-mural.jpg';
import callBoutique from '../assets/images/boutique/call-the-boutique.jpg';
import welcomeCounter from '../assets/images/boutique/welcome-counter.jpg';
import stylingSession from '../assets/images/boutique/styling-session.jpg';
import bridalLehenga from '../assets/images/boutique/bridal-lehenga.jpg';
import jewelleryShowing from '../assets/images/boutique/jewellery-showing.jpg';

export interface Photo { src: ImageMetadata; alt: string; /** CSS object-position for good crops */ focus?: string }

export const photos = {
  jewelleryWall: { src: jewelleryWall, alt: 'Necklace sets displayed on pastel pink shelves beside the glowing Haus of Marathi logo', focus: '40% 50%' },
  clothingRacks: { src: clothingRacks, alt: 'Gold rails in the boutique filled with colourful sarees, blouses and gowns', focus: '55% 55%' },
  entrance: { src: entrance, alt: 'The boutique entrance decorated with marigold garlands, with sarees on mannequins behind the glass', focus: '50% 55%' },
  logoSign: { src: logoSign, alt: 'The illuminated Haus of Marathi logo on the boutique wall', focus: '50% 50%' },
  plumSaree: { src: plumSaree, alt: 'A woman in a plum sequinned saree in front of the pink lotus wall at Haus of Marathi', focus: '50% 30%' },
  lotusMural: { src: lotusMural, alt: 'A woman in an orange silk saree beside the hand-painted lotus and cow mural in the boutique', focus: '45% 35%' },
  redSaree: { src: redSaree, alt: 'A woman in a red embroidered saree standing in the arched lotus mural niche', focus: '50% 30%' },
  callBoutique: { src: callBoutique, alt: 'A smiling woman in a red saree holding a vintage telephone at the boutique counter', focus: '50% 30%' },
  welcomeCounter: { src: welcomeCounter, alt: 'Two women at the pink boutique counter surrounded by flower bouquets', focus: '50% 45%' },
  stylingSession: { src: stylingSession, alt: 'A customer being shown a colourful dupatta in front of the clothing racks', focus: '50% 40%' },
  bridalLehenga: { src: bridalLehenga, alt: 'A red and gold embroidered bridal lehenga being shown to a customer', focus: '50% 50%' },
  jewelleryShowing: { src: jewelleryShowing, alt: 'A statement necklace set being shown to a customer at the counter', focus: '50% 40%' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
