/**
 * All the site's optional motion in one small file (no libraries).
 * Everything here is an enhancement: content is visible and usable without it,
 * and it switches itself off when the visitor prefers reduced motion.
 */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---------- Split headlines into words ----------
for (const el of document.querySelectorAll<HTMLElement>('[data-split]')) {
  const walk = (node: Node, i = { n: 0 }) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of (child.textContent ?? '').split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const w = document.createElement('span');
          w.className = 'w';
          const inner = document.createElement('span');
          inner.textContent = part;
          inner.style.setProperty('--i', String(i.n++));
          w.append(inner);
          frag.append(w);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child, i);
      }
    }
  };
  walk(el);
  el.classList.add('split');
}

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal], [data-split]');
if (reduce || !('IntersectionObserver' in window)) {
  revealEls.forEach((e) => e.classList.add('is-in'));
} else {
  const targets = new Map<Element, HTMLElement>();
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        targets.get(en.target)?.classList.add('is-in');
        revealObserver.unobserve(en.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((e) => {
    // Clipped elements can't be seen by the observer, so watch their parent.
    const watch = e.dataset.reveal === 'arch' && e.parentElement ? e.parentElement : e;
    targets.set(watch, e);
    revealObserver.observe(watch);
  });
}

// ---------- Scroll-linked sections ----------
// [data-progress]: sets --p from 0 → 1 while the section scrolls through its sticky stage.
// [data-hpin]: a sticky stage whose [data-hpin-track] slides sideways as you scroll down.
const progressEls = [...document.querySelectorAll<HTMLElement>('[data-progress]')];
const hpins = [...document.querySelectorAll<HTMLElement>('[data-hpin]')];
const desktop = matchMedia('(min-width: 1024px)');

function sizeHpins() {
  for (const sec of hpins) {
    const track = sec.querySelector<HTMLElement>('[data-hpin-track]');
    if (!track) continue;
    if (!desktop.matches || reduce) { sec.style.height = ''; track.style.transform = ''; continue; }
    const extra = Math.max(0, track.scrollWidth - innerWidth);
    sec.style.height = `${innerHeight + extra}px`;
    sec.dataset.extra = String(extra);
  }
}

let ticking = false;
function onScroll() {
  ticking = false;
  const vh = innerHeight;
  for (const el of progressEls) {
    const r = el.getBoundingClientRect();
    let p: number;
    if (el.dataset.progress === 'pass') {
      // How far the element has passed a line 70% down the screen.
      p = Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height));
    } else {
      const total = r.height - vh;
      p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : r.top < vh / 2 ? 1 : 0;
    }
    el.style.setProperty('--p', p.toFixed(4));
  }
  if (desktop.matches && !reduce) {
    for (const sec of hpins) {
      const track = sec.querySelector<HTMLElement>('[data-hpin-track]');
      const extra = Number(sec.dataset.extra || 0);
      if (!track || !extra) continue;
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      track.style.transform = `translate3d(${-p * extra}px,0,0)`;
    }
  }
}
if (progressEls.length || hpins.length) {
  sizeHpins();
  onScroll();
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { sizeHpins(); onScroll(); });
  addEventListener('load', () => { sizeHpins(); onScroll(); });
}

// ---------- Drag to scroll (desktop mouse) ----------
if (finePointer) {
  for (const rail of document.querySelectorAll<HTMLElement>('[data-drag]')) {
    let down = false, startX = 0, startLeft = 0, moved = false;
    rail.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = rail.scrollLeft;
      rail.style.scrollSnapType = 'none';
    });
    addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', () => { if (down) { down = false; rail.style.scrollSnapType = ''; } });
    rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
}

// ---------- Soft custom cursor with labels ----------
if (finePointer && !reduce) {
  const c = document.createElement('div');
  c.className = 'cursor';
  c.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  c.append(label);
  document.body.append(c);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; c.classList.add('is-on'); }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]');
    if (t) { label.textContent = t.dataset.cursor ?? ''; c.classList.add('is-big'); } else c.classList.remove('is-big');
  });
  const loop = () => {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    c.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    requestAnimationFrame(loop);
  };
  loop();
}

// ---------- Rotating hero photos ----------
for (const show of document.querySelectorAll<HTMLElement>('[data-slideshow]')) {
  const slides = [...show.querySelectorAll<HTMLElement>('[data-slide]')];
  if (slides.length < 2 || reduce) continue;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    slides[i].classList.remove('is-active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('is-active');
  }, 5200);
}
