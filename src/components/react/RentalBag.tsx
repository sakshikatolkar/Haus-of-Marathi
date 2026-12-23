import { useEffect, useMemo, useState } from 'react';
import { readBag, onBagChange, removeFromBag, setDates, toggleSaved, addToBag, clearBag, todayLocal, prettyDate, daysBetween, type BagState } from '../../lib/bag';
import PiecePlaceholder from './PiecePlaceholder';
import PiecePhoto from './PiecePhoto';
import type { CardData } from '../../data/catalog';

interface Props {
  catalog: CardData[];
  occasions: string[];
  boutique: string;
  whatsapp: string;
  phone?: string;
  siteUrl: string;
}

interface Form { name: string; mobile: string; email: string; occasion: string; handover: string; notes: string; consent: boolean }
const emptyForm: Form = { name: '', mobile: '', email: '', occasion: '', handover: 'pickup', notes: '', consent: false };

const makeRef = () => {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `HOM-${ymd}-${rand}`;
};

export default function RentalBag({ catalog, occasions, boutique, whatsapp, phone, siteUrl }: Props) {
  const [bag, setBag] = useState<BagState>({ items: [], saved: [] });
  const [ready, setReady] = useState(false);
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof Form | 'items' | 'dates', string>>>({});
  const [sent, setSent] = useState<null | { ref: string; link: string; snapshot: BagState; form: Form }>(null);
  const today = todayLocal();

  useEffect(() => {
    setBag(readBag());
    setReady(true);
    try { const draft = sessionStorage.getItem('hom.request.draft'); if (draft) setForm({ ...emptyForm, ...JSON.parse(draft), consent: false }); } catch {}
    return onBagChange(setBag);
  }, []);
  useEffect(() => {
    try { const { consent, ...rest } = form; sessionStorage.setItem('hom.request.draft', JSON.stringify(rest)); } catch {}
  }, [form]);

  const saved = useMemo(() => catalog.filter((p) => bag.saved.includes(p.id)), [catalog, bag.saved]);
  const priced = bag.items.filter((i) => i.price != null);
  const total = priced.reduce((s, i) => s + (i.price ?? 0), 0);
  const unpriced = bag.items.length - priced.length;
  const days = daysBetween(bag.start, bag.end);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const validate = () => {
    const e: typeof errors = {};
    if (!bag.items.length) e.items = 'Your bag is empty. Add at least one piece.';
    if (!bag.start || !bag.end) e.dates = 'Please choose your pick-up and return dates.';
    else if (bag.end < bag.start) e.dates = 'The return date must be after the pick-up date.';
    else if (bag.start < today) e.dates = 'The pick-up date has already passed.';
    if (form.name.trim().length < 2) e.name = 'Please enter your name.';
    const digits = form.mobile.replace(/\D/g, '');
    if (!/^(91)?[6-9]\d{9}$/.test(digits)) e.mobile = 'Please enter a 10-digit Indian mobile number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'This email address does not look right.';
    if (!form.consent) e.consent = 'Please agree so we can contact you about your request.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: { preventDefault(): void }) => {
    ev.preventDefault();
    if (!validate()) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"], [data-error]')?.focus());
      return;
    }
    const ref = makeRef();
    const occ = form.occasion;
    const lines = [
      `Hello ${boutique}! I'd like to request a rental.`,
      ``,
      `Request: ${ref}`,
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Dates: ${prettyDate(bag.start)} to ${prettyDate(bag.end)}`,
      occ ? `Occasion: ${occ}` : null,
      `Pickup/delivery: ${form.handover === 'pickup' ? 'I will pick up from the boutique' : 'I would like delivery (please share details)'}`,
      ``,
      `Pieces:`,
      ...bag.items.map((i) => `• ${i.name} (${i.sku})${i.size ? `, size ${i.size}` : ''}: ${siteUrl}/rent/${i.slug}`),
      form.notes.trim() ? `\nNotes: ${form.notes.trim()}` : null,
      ``,
      `Please confirm availability. Thank you!`,
    ].filter((l): l is string => typeof l === 'string');
    const text = encodeURIComponent(lines.join('\n'));
    const link = whatsapp ? `https://wa.me/${whatsapp}?text=${text}` : `https://wa.me/?text=${text}`;
    setSent({ ref, link, snapshot: bag, form });
    window.open(link, '_blank', 'noopener');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!ready) return <div className="min-h-[40vh]" aria-busy="true" />;

  // ---------- After sending ----------
  if (sent) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-t-full rounded-b-2xl border border-rose-mid bg-white text-berry-deep">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20Z" /></svg>
        </div>
        <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.2rem)] font-medium">Almost done! Press Send in WhatsApp</h2>
        <p className="lede mx-auto mt-4">
          We've written your request as a WhatsApp message to {boutique}. Please press <strong className="font-medium text-ink">Send</strong> in WhatsApp so we receive it. If WhatsApp didn't open, use the button below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn btn-primary" href={sent.link} target="_blank" rel="noopener">Open WhatsApp</a>
          {phone && <a className="btn btn-soft" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>Call the boutique</a>}
        </div>

        <div className="card mt-10 p-6 text-left sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-2xl">Your request</p>
            <p className="text-sm text-muted">Reference <span className="font-medium text-ink">{sent.ref}</span></p>
          </div>
          <p className="mt-1 text-sm text-muted">Status: waiting for our confirmation</p>
          <ul className="mt-5 divide-y divide-line">
            {sent.snapshot.items.map((i) => <li key={i.id} className="flex justify-between gap-4 py-2.5"><span>{i.name}{i.size && <span className="text-muted"> · {i.size}</span>}</span><span className="shrink-0 text-muted">{i.price == null ? 'Price on request' : `₹${i.price.toLocaleString('en-IN')}`}</span></li>)}
          </ul>
          <p className="mt-4 border-t border-line pt-4">{prettyDate(sent.snapshot.start)} to {prettyDate(sent.snapshot.end)}</p>
        </div>

        <ol className="mt-10 grid gap-4 text-left sm:grid-cols-3">
          {[
            ['We check availability', 'For your pieces and dates.'],
            ['We contact you', 'By WhatsApp or phone, usually during boutique hours.'],
            ['We arrange everything', 'Payment, fitting, pickup or delivery, all in person.'],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-2xl bg-petal p-5"><span className="text-sm text-berry">Next {i + 1}</span><p className="font-medium">{t}</p><p className="text-sm text-muted">{d}</p></li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-soft" onClick={() => { clearBag(); setForm(emptyForm); setSent(null); try { sessionStorage.removeItem('hom.request.draft'); } catch {} }}>I've sent it. Clear my bag</button>
          <button type="button" className="btn btn-ghost" onClick={() => setSent(null)}>Go back and edit</button>
        </div>
      </div>
    );
  }

  // ---------- Bag + form ----------
  return (
    <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div>
        <h2 className="font-display text-3xl">Your pieces {bag.items.length > 0 && <span className="text-muted">({bag.items.length})</span>}</h2>
        {bag.items.length === 0 ? (
          <div className="mt-6 rounded-3xl bg-petal p-8 text-center" data-error={errors.items ? '' : undefined} tabIndex={-1}>
            <p className="font-display text-2xl">Your rental bag is empty</p>
            <p className="mt-2 text-muted">Browse our collections and add the pieces you love.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a className="btn btn-primary" href="/clothing">Browse clothing</a>
              <a className="btn btn-soft" href="/accessories">Browse accessories</a>
            </div>
            {errors.items && <p className="error-text mt-4" role="alert">{errors.items}</p>}
          </div>
        ) : (
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {bag.items.map((i) => {
              const c = catalog.find((p) => p.id === i.id);
              return (
                <li key={i.id} className="flex gap-4 py-5">
                  <a href={`/rent/${i.slug}`} className="w-20 shrink-0 overflow-hidden rounded-t-full rounded-b-lg sm:w-24">
                    <div className="aspect-[4/5] overflow-hidden">{c?.photo ? <PiecePhoto photo={c.photo} sizes="8rem" /> : <PiecePlaceholder kind={c?.kind ?? ''} colour={c?.colour ?? ''} label={i.name} />}</div>
                  </a>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-sm text-muted">{i.categoryName}</p>
                    <a href={`/rent/${i.slug}`} className="font-display text-xl font-semibold leading-tight hover:text-berry-deep">{i.name}</a>
                    <p className="text-sm text-muted">Code {i.sku}{i.size ? ` · Size ${i.size}` : ''}</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                      <p>{i.price == null ? 'Price on request' : `₹${i.price.toLocaleString('en-IN')}`}</p>
                      <div className="flex gap-1">
                        <button type="button" className="btn btn-ghost !min-h-10 text-sm" onClick={() => { toggleSaved(i.id); removeFromBag(i.id); }}>Save for later</button>
                        <button type="button" className="btn btn-ghost !min-h-10 text-sm" onClick={() => removeFromBag(i.id)} aria-label={`Remove ${i.name}`}>Remove</button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {saved.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl">Saved for later</h2>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {saved.map((p) => (
                <li key={p.id} className="text-center">
                  <a href={`/rent/${p.slug}`} className="block overflow-hidden rounded-t-full rounded-b-lg"><div className="aspect-[4/5] overflow-hidden">{p.photo ? <PiecePhoto photo={p.photo} sizes="(min-width: 768px) 14rem, 45vw" /> : <PiecePlaceholder kind={p.kind} colour={p.colour} label={p.name} />}</div></a>
                  <p className="mt-2 font-display text-lg font-semibold leading-tight">{p.name}</p>
                  <div className="flex justify-center gap-1">
                    {!bag.items.some((i) => i.id === p.id) && (
                      <button type="button" className="btn btn-ghost !min-h-10 text-sm" onClick={() => addToBag({ id: p.id, slug: p.slug, sku: p.sku, name: p.name, categoryName: p.sectionName, price: p.price, size: p.sizes.length === 1 ? p.sizes[0] : '' })}>Add to bag</button>
                    )}
                    <button type="button" className="btn btn-ghost !min-h-10 text-sm text-muted" onClick={() => toggleSaved(p.id)} aria-label={`Remove ${p.name} from saved`}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Request form */}
      <form onSubmit={submit} noValidate className="card h-fit p-6 sm:p-8 lg:sticky lg:top-28" aria-labelledby="req-title">
        <h2 id="req-title" className="font-display text-3xl">Send your request</h2>
        <p className="mt-1 text-sm text-muted">No payment now. We'll confirm availability with you personally.</p>

        <fieldset className="mt-6">
          <legend className="mb-2 font-medium">Your dates</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="field"><span className="label !text-sm !font-normal text-muted">Pick-up date</span>
              <input id="req-start" className="input" type="date" min={today} value={bag.start ?? ''} aria-invalid={Boolean(errors.dates)} aria-describedby={errors.dates ? 'err-dates' : undefined}
                onChange={(e) => { setDates(e.target.value, bag.end && bag.end < e.target.value ? undefined : bag.end); setErrors((x) => ({ ...x, dates: undefined })); }} />
            </label>
            <label className="field"><span className="label !text-sm !font-normal text-muted">Return date</span>
              <input id="req-end" className="input" type="date" min={bag.start || today} value={bag.end ?? ''} aria-invalid={Boolean(errors.dates)}
                onChange={(e) => { setDates(bag.start, e.target.value); setErrors((x) => ({ ...x, dates: undefined })); }} />
            </label>
          </div>
          {errors.dates ? <p id="err-dates" className="error-text mt-2" role="alert">{errors.dates}</p> : days > 0 && <p className="mt-2 text-sm text-muted">{days} {days === 1 ? 'day' : 'days'}</p>}
        </fieldset>

        <div className="mt-5 grid gap-4">
          <Field id="req-name" label="Your name" error={errors.name}>
            <input id="req-name" className="input" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'req-name-err' : undefined} required />
          </Field>
          <Field id="req-mobile" label="Mobile number" hint="We'll contact you on this number, usually on WhatsApp." error={errors.mobile}>
            <input id="req-mobile" className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxxxxxxx" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? 'req-mobile-err' : 'req-mobile-hint'} required />
          </Field>
          <Field id="req-email" label="Email (optional)" error={errors.email}>
            <input id="req-email" className="input" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'req-email-err' : undefined} />
          </Field>
          <Field id="req-occasion" label="Occasion (optional)">
            <select id="req-occasion" className="input" value={form.occasion} onChange={(e) => set('occasion', e.target.value)}>
              <option value="">Choose…</option>
              {occasions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </Field>
          <fieldset>
            <legend className="mb-2 text-[0.95rem] font-medium">Pick-up or delivery</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[['pickup', 'Pick up from boutique'], ['delivery', 'Delivery (ask us)']].map(([v, l]) => (
                <label key={v} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2 ${form.handover === v ? 'border-berry bg-petal' : 'border-rose-mid bg-white'}`}>
                  <input id={`req-handover-${v}`} type="radio" name="handover" value={v} checked={form.handover === v} onChange={() => set('handover', v)} className="accent-[var(--color-berry-deep)]" />
                  <span className="text-[0.95rem]">{l}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Field id="req-notes" label="Anything else? (optional)">
            <textarea id="req-notes" className="input min-h-24" rows={3} placeholder="Fitting needs, blouse size, timing…" value={form.notes} onChange={(e) => set('notes', e.target.value)} maxLength={600} />
          </Field>
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
              <input id="req-consent" type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-berry-deep)]" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'req-consent-err' : undefined} />
              <span>I agree that {boutique} may contact me by phone, WhatsApp or email about this request.</span>
            </label>
            {errors.consent && <p id="req-consent-err" className="error-text mt-1" role="alert">{errors.consent}</p>}
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-petal p-4 text-[0.95rem]">
          <div className="flex justify-between"><span>Pieces</span><span>{bag.items.length}</span></div>
          <div className="mt-1 flex justify-between gap-4">
            <span>Estimated rent</span>
            <span className="text-right">{priced.length ? `₹${total.toLocaleString('en-IN')}${unpriced ? ' + items priced on request' : ''}` : 'Shared when we confirm'}</span>
          </div>
          <p className="mt-2 text-sm text-muted">Final price and the advance (security deposit) are confirmed by the boutique.</p>
        </div>
        {errors.items && bag.items.length === 0 && <p className="error-text mt-3" role="alert">{errors.items}</p>}

        <button type="submit" className="btn btn-primary mt-5 w-full">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20Z" /></svg>
          Send request on WhatsApp
        </button>
        <p className="mt-3 text-center text-sm text-muted">This opens WhatsApp with your request ready to send.</p>
      </form>
    </div>
  );
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-err`} className="error-text" role="alert">{error}</p>}
    </div>
  );
}
