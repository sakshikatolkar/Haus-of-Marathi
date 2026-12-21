/**
 * Rental Bag and Saved pieces, kept in the customer's own browser.
 * Nothing here is sent anywhere until the customer sends a request.
 */

export interface BagItem {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categoryName: string;
  price: number | null;
  size?: string;
  addedAt: number;
}
export interface BagState {
  items: BagItem[];
  /** Requested dates, YYYY-MM-DD (local). */
  start?: string;
  end?: string;
  saved: string[];
}

const KEY = 'hom.bag.v1';
const EVENT = 'hom:bag';
const empty = (): BagState => ({ items: [], saved: [] });

export function readBag(): BagState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const s = JSON.parse(raw) as Partial<BagState>;
    return { items: Array.isArray(s.items) ? s.items : [], saved: Array.isArray(s.saved) ? s.saved : [], start: s.start, end: s.end };
  } catch {
    return empty();
  }
}

function write(s: BagState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private mode or storage full — the bag still works for this page */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: s }));
}

export function updateBag(fn: (s: BagState) => BagState) {
  write(fn(readBag()));
}

export function addToBag(item: Omit<BagItem, 'addedAt'>, dates?: { start?: string; end?: string }) {
  updateBag((s) => ({
    ...s,
    start: dates?.start || s.start,
    end: dates?.end || s.end,
    items: [...s.items.filter((i) => i.id !== item.id), { ...item, addedAt: Date.now() }],
  }));
}
export const removeFromBag = (id: string) => updateBag((s) => ({ ...s, items: s.items.filter((i) => i.id !== id) }));
export const setDates = (start?: string, end?: string) => updateBag((s) => ({ ...s, start, end }));
export const toggleSaved = (id: string) =>
  updateBag((s) => ({ ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] }));
export const clearBag = () => updateBag((s) => ({ ...s, items: [], start: undefined, end: undefined }));

export function onBagChange(cb: (s: BagState) => void) {
  const h = () => cb(readBag());
  window.addEventListener(EVENT, h);
  window.addEventListener('storage', h);
  return () => {
    window.removeEventListener(EVENT, h);
    window.removeEventListener('storage', h);
  };
}

// ---------- dates ----------
export function todayLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
/** "12 Feb 2027" from YYYY-MM-DD, without timezone surprises. */
export function prettyDate(ymd?: string) {
  if (!ymd) return '';
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
export function daysBetween(start?: string, end?: string) {
  if (!start || !end) return 0;
  const [a, b] = [start, end].map((s) => {
    const [y, m, d] = s.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  });
  return Math.round((b - a) / 86400000) + 1;
}
