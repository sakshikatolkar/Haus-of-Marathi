/**
 * Language switch: English (default), मराठी, हिंदी.
 *
 * The pages are written in English. When a visitor picks Marathi or Hindi,
 * this swaps visible text using the word list in src/i18n/dict.ts, which is
 * keyed by the English text itself. Anything not in the list (product names,
 * section names like "Nauvari" or "Lehengas", the brand) simply stays in
 * English, which is what we want for nouns.
 *
 * Also handles:
 *  - [data-tri]      text given in all three languages (How to rent steps)
 *  - [data-tri-alt]  the second language line under it
 *  - [data-lang-only="en"] shown only in English
 *  - [data-i18n-skip] never translated
 * Interactive parts (rental bag, filters) are watched and translated as they change.
 */
import { dict, patterns } from '../i18n/dict';

export type Lang = 'en' | 'mr' | 'hi';
const KEY = 'hom.lang';
const root = document.documentElement;

export function getLang(): Lang {
  try { const l = localStorage.getItem(KEY); return l === 'mr' || l === 'hi' ? l : 'en'; } catch { return 'en'; }
}
const lang = getLang();
root.dataset.lang = lang;
root.lang = lang === 'en' ? 'en-IN' : lang;

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

// Browsers' own auto-translate must never touch the Marathi words, the
// brand name or the language buttons (Chrome once turned हौस into "Haus").
document.querySelectorAll('.marathi, [data-i18n-skip], .logo, .spin-slow').forEach((el) => el.setAttribute('translate', 'no'));

function translate(text: string): string | null {
  const key = norm(text);
  if (!key || lang === 'en') return null;
  const hit = dict[key];
  let out: string | undefined = hit ? hit[lang === 'mr' ? 0 : 1] : undefined;
  if (!out) {
    for (const [re, mr, hi] of patterns) {
      const m = key.match(re);
      if (m) { out = (lang === 'mr' ? mr : hi).replace(/\$(\d)/g, (_, i) => m[Number(i)] ?? ''); break; }
    }
  }
  if (!out) return null;
  // keep the original spacing around the text
  const lead = text.match(/^\s*/)![0], trail = text.match(/\s*$/)![0];
  return lead + out + trail;
}

// astro-island[ssr]: interactive parts are translated only once React has taken over them,
// so React never sees text it did not write.
const SKIP = 'script,style,noscript,textarea,[data-i18n-skip],.marathi,[contenteditable],astro-island[ssr]';
const ATTRS = ['aria-label', 'placeholder', 'title'];

function doText(n: Text) {
  const p = n.parentElement;
  if (!p || p.closest(SKIP)) return;
  const t = translate(n.nodeValue ?? '');
  if (t != null && t !== n.nodeValue) n.nodeValue = t;
}
function doAttrs(el: Element) {
  if (el.closest('[data-i18n-skip],astro-island[ssr]')) return;
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (v) { const t = translate(v); if (t != null && t !== v) el.setAttribute(a, t); }
  }
  if (el instanceof HTMLInputElement && (el.type === 'submit' || el.type === 'button') && el.value) {
    const t = translate(el.value); if (t != null) el.value = t;
  }
}
function walk(node: Node) {
  if (node.nodeType === 3) return doText(node as Text);
  if (node.nodeType !== 1) return;
  const el = node as Element;
  doAttrs(el);
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) n.nodeType === 3 ? doText(n as Text) : doAttrs(n as Element);
}

function doTri() {
  document.querySelectorAll<HTMLElement>('[data-tri]').forEach((el) => {
    const v = el.dataset[lang]; if (v) el.textContent = v;
  });
  // second line: Marathi under English, or English under Marathi / Hindi
  document.querySelectorAll<HTMLElement>('[data-tri-alt]').forEach((el) => {
    if (lang !== 'en') { el.textContent = el.dataset.en ?? ''; el.classList.remove('marathi'); }
  });
}

if (lang !== 'en') {
  doTri();
  walk(document.body);
  const title = translate(document.title.split(' | ')[0]);
  if (title) document.title = `${title.trim()} | Haus of Marathi`;
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') doText(m.target as Text);
      else if (m.type === 'attributes') {
        const t = m.target as Element;
        // React finishes taking over a moment after Astro marks the island ready
        if (m.attributeName === 'ssr') { if (!t.hasAttribute('ssr')) setTimeout(() => walk(t), 350); } else doAttrs(t);
      }
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS, 'ssr'] });
}
root.classList.remove('lang-wait');

// The switcher buttons
document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((b) => {
  b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
  b.addEventListener('click', () => {
    const next = b.dataset.setLang as Lang;
    if (next === lang) return;
    try { localStorage.setItem(KEY, next); } catch { /* private mode: nothing to remember */ }
    location.reload();
  });
});
