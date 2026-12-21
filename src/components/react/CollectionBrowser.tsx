import { useEffect, useMemo, useRef, useState } from 'react';
import type { CardData } from '../../data/catalog';
import PieceCard from './PieceCard';
import PiecePlaceholder from './PiecePlaceholder';
import { addToBag } from '../../lib/bag';

interface Opt { slug: string; name: string }
interface Props {
  pieces: CardData[];
  categories?: Opt[];
  occasions?: Opt[];
}

type Sort = 'featured' | 'new' | 'name';

export default function CollectionBrowser({ pieces, categories = [], occasions = [] }: Props) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [occ, setOcc] = useState('');
  const [colour, setColour] = useState('');
  const [style, setStyle] = useState('');
  const [sort, setSort] = useState<Sort>('featured');
  const [peek, setPeek] = useState<CardData | null>(null);

  // Remember filters in the link, so a filtered list can be shared.
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setQ(p.get('q') ?? ''); setCat(p.get('type') ?? ''); setOcc(p.get('occasion') ?? '');
    setColour(p.get('colour') ?? ''); setStyle(p.get('style') ?? '');
  }, []);
  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set('q', q); if (cat) p.set('type', cat); if (occ) p.set('occasion', occ);
    if (colour) p.set('colour', colour); if (style) p.set('style', style);
    const s = p.toString();
    history.replaceState(null, '', s ? `?${s}` : location.pathname);
  }, [q, cat, occ, colour, style]);

  const colours = useMemo(() => [...new Set(pieces.map((p) => p.colour))].sort(), [pieces]);
  const usedCats = categories.filter((c) => pieces.some((p) => p.category === c.slug));
  const usedOccs = occasions.filter((o) => pieces.some((p) => p.occasions.includes(o.slug)));

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const out = pieces.filter(
      (p) =>
        (!term || `${p.name} ${p.categoryName} ${p.colour} ${p.sku}`.toLowerCase().includes(term)) &&
        (!cat || p.category === cat) &&
        (!occ || p.occasions.includes(occ)) &&
        (!colour || p.colour === colour) &&
        (!style || p.style === style),
    );
    if (sort === 'new') out.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [pieces, q, cat, occ, colour, style, sort]);

  const filtersOn = Boolean(q || cat || occ || colour || style);
  const clear = () => { setQ(''); setCat(''); setOcc(''); setColour(''); setStyle(''); };

  return (
    <div>
      {/* Search + filters */}
      <div className="sticky top-[4.75rem] z-30 -mx-[clamp(1.1rem,4vw,2.5rem)] mb-8 border-y border-line bg-blush/90 px-[clamp(1.1rem,4vw,2.5rem)] py-3 backdrop-blur-md lg:top-[6rem]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1 lg:max-w-xs">
            <span className="sr-only">Search pieces</span>
            <svg className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></svg>
            <input className="input !rounded-full !pl-10" type="search" placeholder="Search by name, colour or code" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="hscroll !pb-0 lg:flex-1">
            {usedOccs.length > 0 && (
              <Select label="Occasion" value={occ} onChange={setOcc} options={usedOccs.map((o) => [o.slug, o.name])} />
            )}
            <Select label="Colour" value={colour} onChange={setColour} options={colours.map((c) => [c, c])} />
            <Select label="Style" value={style} onChange={setStyle} options={[['traditional', 'Traditional'], ['contemporary', 'Modern']]} />
            <Select label="Sort" value={sort} onChange={(v) => setSort((v || 'featured') as Sort)} options={[['featured', 'Our picks'], ['new', 'Newest first'], ['name', 'Name A–Z']]} noAll />
          </div>
        </div>
        {usedCats.length > 1 && (
          <div className="hscroll mt-3 !pb-0" role="group" aria-label="Type">
            <button type="button" className="chip" aria-pressed={!cat} onClick={() => setCat('')}>All</button>
            {usedCats.map((c) => (
              <button key={c.slug} type="button" className="chip" aria-pressed={cat === c.slug} onClick={() => setCat(cat === c.slug ? '' : c.slug)}>
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mb-6 flex items-center justify-between gap-4 text-[0.95rem] text-muted" aria-live="polite">
        <p>{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
        {filtersOn && <button type="button" className="link" onClick={clear}>Clear filters</button>}
      </div>

      {list.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => <PieceCard key={p.id} piece={p} onQuickView={setPeek} interactive />)}
        </div>
      ) : (
        <div className="card mx-auto max-w-lg p-10 text-center">
          <p className="font-display text-2xl">Nothing matches just yet</p>
          <p className="mt-2 text-muted">Try fewer filters — or message us. Many pieces are in the boutique before they reach the website.</p>
          <button type="button" className="btn btn-soft mt-5" onClick={clear}>Clear filters</button>
        </div>
      )}

      {peek && <QuickLook piece={peek} onClose={() => setPeek(null)} />}
    </div>
  );
}

function Select({ label, value, onChange, options, noAll }: { label: string; value: string; onChange: (v: string) => void; options: string[][]; noAll?: boolean }) {
  return (
    <label className="relative inline-flex">
      <span className="sr-only">{label}</span>
      <select
        className="chip appearance-none !pr-9"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-pressed={!noAll && Boolean(value)}
      >
        {!noAll && <option value="">{label}: all</option>}
        {options.map(([v, l]) => <option key={v} value={v}>{noAll ? `${label}: ${l}` : l}</option>)}
      </select>
      <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </label>
  );
}

function QuickLook({ piece, onClose }: { piece: CardData; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [size, setSize] = useState(piece.sizes[0] ?? '');
  const [added, setAdded] = useState(false);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto w-[min(56rem,calc(100%-1.5rem))] rounded-3xl bg-blush p-0 backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
      aria-label={`Quick look: ${piece.name}`}
    >
      <div className="grid md:grid-cols-2">
        <div className="aspect-[4/5] max-h-[50vh] md:max-h-none"><PiecePlaceholder category={piece.category} colour={piece.colour} /></div>
        <div className="flex flex-col p-6 sm:p-8">
          <button type="button" onClick={() => ref.current?.close()} className="btn btn-ghost -mr-3 -mt-3 self-end" aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <p className="text-muted">{piece.categoryName}</p>
          <h2 className="font-display text-4xl">{piece.name}</h2>
          <p className="mt-2 text-lg">{piece.price == null ? 'Price on request' : `₹${piece.price.toLocaleString('en-IN')} rent`}</p>
          <p className="text-sm text-muted">Code {piece.sku}</p>
          {piece.sample && <span className="tag-sample mt-2 self-start">Sample listing</span>}
          {piece.sizes.length > 1 && (
            <fieldset className="mt-5">
              <legend className="mb-2 text-[0.95rem] font-medium">Size</legend>
              <div className="flex flex-wrap gap-2">
                {piece.sizes.map((s) => (
                  <button key={s} type="button" className="chip" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </fieldset>
          )}
          <div className="mt-auto flex flex-col gap-2 pt-6">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => { addToBag({ id: piece.id, slug: piece.slug, sku: piece.sku, name: piece.name, categoryName: piece.categoryName, price: piece.price, size }); setAdded(true); }}
            >
              {added ? 'Added to your rental bag ✓' : 'Add to rental bag'}
            </button>
            {added ? <a className="btn btn-soft" href="/bag">View rental bag</a> : <a className="btn btn-soft" href={`/rent/${piece.slug}`}>See full details</a>}
          </div>
        </div>
      </div>
    </dialog>
  );
}
