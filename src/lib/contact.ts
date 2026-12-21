import { site } from '../data/site';

/**
 * Free WhatsApp "click to chat" link with a pre-filled message.
 * If the boutique number has not been added yet, WhatsApp opens and lets the
 * customer pick the chat — nothing breaks.
 */
export function whatsappLink(message: string) {
  const text = encodeURIComponent(message);
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${text}` : `https://wa.me/?text=${text}`;
}

export const hasWhatsapp = Boolean(site.whatsapp);
export const primaryPhone = site.phones[0];
export const telLink = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;
