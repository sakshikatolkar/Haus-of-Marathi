/**
 * Business details for Haus of Marathi.
 *
 * Everything the website says about the boutique comes from this one file.
 * Values marked TODO have not been provided yet: leave them empty ('') and
 * the website hides or softens the matching buttons automatically.
 */

export const site = {
  name: 'Haus of Marathi',
  nameMarathi: 'हौस of Marathi',
  url: 'https://hausofmarathi.pages.dev',
  tagline: 'Wear the extraordinary. Celebrate your heritage.',
  description:
    'Discover exquisite traditional designer outfits and statement jewellery for weddings, festive occasions and celebrations. Rent your perfect look with Haus of Marathi, Amravati.',

  address: {
    line1: '4th Floor, Shivray Complex',
    line2: 'Kathora Naka, Pote Road',
    city: 'Amravati',
    state: 'Maharashtra',
    postcode: '444605',
    country: 'IN',
  },

  /** Opens Google Maps at the boutique. Replace with the exact pin link once the Google Business Profile exists. */
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Haus+of+Marathi+Shivray+Complex+Kathora+Naka+Pote+Road+Amravati+444605',
  mapsEmbed:
    'https://www.google.com/maps?q=Shivray+Complex,+Kathora+Naka,+Pote+Road,+Amravati,+Maharashtra+444605&output=embed',

  /** Opening hours. Days use 0 = Sunday … 6 = Saturday. Times are 24-hour, India time. */
  hours: [
    { day: 'Monday', short: 'Mon', dow: 1, open: '12:00', close: '21:00' },
    { day: 'Tuesday', short: 'Tue', dow: 2, open: '12:00', close: '21:00' },
    { day: 'Wednesday', short: 'Wed', dow: 3, open: '12:00', close: '21:00' },
    { day: 'Thursday', short: 'Thu', dow: 4, open: '12:00', close: '21:00' },
    { day: 'Friday', short: 'Fri', dow: 5, open: '12:00', close: '21:00' },
    { day: 'Saturday', short: 'Sat', dow: 6, open: '12:00', close: '21:00' },
    { day: 'Sunday', short: 'Sun', dow: 0, open: '15:00', close: '20:00' },
  ],

  instagram: 'https://www.instagram.com/haus_of_marathi/',
  instagramHandle: '@haus_of_marathi',

  /** WhatsApp number with country code, digits only. NOTE: testing number for now — owner will replace before launch. */
  whatsapp: '917767095420',
  /** TODO: Boutique phone number(s) to call, e.g. '+91 98000 00000'. */
  phones: [] as { label: string; number: string }[],
  /** TODO: Business email. */
  email: '',

  /** Order used at the start of pages (homepage, page descriptions). */
  founders: ['Ms. Renuka Lodam', 'Mrs. Sampada Katolkar'],
  /** Reversed order, used in the closing "about" parts (founders section and footer). */
  foundersClosing: ['Mrs. Sampada Katolkar', 'Ms. Renuka Lodam'],
} as const;

export const fullAddress = [
  site.address.line1,
  site.address.line2,
  `${site.address.city}, ${site.address.state} ${site.address.postcode}`,
].join(', ');

/** "12–9 PM" style label from 24-hour times. */
export function hoursLabel(open: string, close: string) {
  const fmt = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const h12 = h % 12 || 12;
    return m ? `${h12}:${String(m).padStart(2, '0')}` : `${h12}`;
  };
  const ampm = (t: string) => (Number(t.split(':')[0]) >= 12 ? 'PM' : 'AM');
  return ampm(open) === ampm(close)
    ? `${fmt(open)}–${fmt(close)} ${ampm(close)}`
    : `${fmt(open)} ${ampm(open)}–${fmt(close)} ${ampm(close)}`;
}

/** Hours grouped for display, e.g. Mon–Sat 12–9 PM, Sun 3–8 PM. */
export const hoursSummary = [
  { days: 'Monday – Saturday', time: hoursLabel('12:00', '21:00') },
  { days: 'Sunday', time: hoursLabel('15:00', '20:00') },
];
