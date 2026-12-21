import { useEffect, useState } from 'react';
import { addToBag, readBag, todayLocal, prettyDate, daysBetween } from '../../lib/bag';

interface Props {
  piece: { id: string; slug: string; sku: string; name: string; categoryName: string; price: number | null; sizes: string[] };
  pageUrl: string;
  whatsapp: string;
  phone?: string;
  boutique: string;
}

/** Size, dates and the main actions on a piece's page. */
export default function RentPanel({ piece, pageUrl, whatsapp, phone, boutique }: Props) {
  const [size, setSize] = useState(piece.sizes.length === 1 ? piece.sizes[0] : '');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [added, setAdded] = useState(false);
  const [err, setErr] = useState('');
  const today = todayLocal();

  // Re-use dates already chosen for the bag.
  useEffect(() => {
    const b = readBag();
    if (b.start && b.start >= today) setStart(b.start);
    if (b.end && b.end >= today) setEnd(b.end);
    setAdded(b.items.some((i) => i.id === piece.id));
  }, [piece.id, today]);

  const datesText = start && end ? `${prettyDate(start)} to ${prettyDate(end)}` : start ? `from ${prettyDate(start)}` : '';
  const wa = (() => {
    const lines = [
      `Hello ${boutique}! I'm interested in renting:`,
      `• ${piece.name} (code ${piece.sku})${size ? `, size ${size}` : ''}`,
      datesText && `Dates: ${datesText}`,
      `Is it available?`,
      pageUrl,
    ].filter(Boolean);
    const t = encodeURIComponent(lines.join('\n'));
    return whatsapp ? `https://wa.me/${whatsapp}?text=${t}` : `https://wa.me/?text=${t}`;
  })();

  const add = () => {
    if (piece.sizes.length > 1 && !size) return setErr('Please choose a size first.');
    if (start && end && end < start) return setErr('The return date must be after the start date.');
    setErr('');
    addToBag({ id: piece.id, slug: piece.slug, sku: piece.sku, name: piece.name, categoryName: piece.categoryName, price: piece.price, size }, { start, end });
    setAdded(true);
  };

  const days = daysBetween(start, end);

  return (
    <div className="space-y-6">
      {piece.sizes.length > 1 && (
        <fieldset>
          <legend className="mb-2 font-medium">Size</legend>
          <div className="flex flex-wrap gap-2">
            {piece.sizes.map((s) => (
              <button key={s} type="button" className="chip min-w-14 justify-center" aria-pressed={size === s} onClick={() => { setSize(s); setErr(''); }}>{s}</button>
            ))}
          </div>
        </fieldset>
      )}
      {piece.sizes.length === 1 && <p className="text-muted"><span className="font-medium text-ink">Size:</span> {piece.sizes[0]}</p>}

      <fieldset>
        <legend className="mb-2 font-medium">When do you need it?</legend>
        <div className="grid grid-cols-2 gap-3">
          <label className="field">
            <span className="label !text-sm !font-normal text-muted">Pick-up date</span>
            <input className="input" type="date" min={today} value={start} onChange={(e) => { setStart(e.target.value); if (end && e.target.value > end) setEnd(''); }} />
          </label>
          <label className="field">
            <span className="label !text-sm !font-normal text-muted">Return date</span>
            <input className="input" type="date" min={start || today} value={end} onChange={(e) => setEnd(e.target.value)} />
          </label>
        </div>
        <p className="mt-2 text-sm text-muted">
          {days > 0 ? `${days} ${days === 1 ? 'day' : 'days'}. ` : ''}We'll confirm availability for your dates personally.
        </p>
      </fieldset>

      {err && <p className="error-text" role="alert">{err}</p>}

      <div className="flex flex-col gap-3">
        {added ? (
          <a href="/bag" className="btn btn-primary">In your rental bag — view bag</a>
        ) : (
          <button type="button" className="btn btn-primary" onClick={add}>Add to rental bag</button>
        )}
        <div className={`grid gap-3 ${phone ? 'grid-cols-2' : ''}`}>
          <a href={wa} target="_blank" rel="noopener" className="btn btn-soft" data-wa-page>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1f9d55" strokeWidth="1.5" aria-hidden="true"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20Z" /></svg>
            Ask on WhatsApp
          </a>
          {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="btn btn-soft">Call the boutique</a>}
        </div>
      </div>
    </div>
  );
}
