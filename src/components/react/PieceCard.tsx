import type { CardData } from '../../data/catalog';
import PiecePlaceholder from './PiecePlaceholder';
import SaveButton from './SaveButton';

const priceText = (p: number | null, sale: boolean) => (p == null ? 'Price on request' : `₹${p.toLocaleString('en-IN')}${sale ? '' : ' rent'}`);

export default function PieceCard({ piece, onQuickView, interactive = false }: { piece: CardData; onQuickView?: (p: CardData) => void; interactive?: boolean }) {
  const href = `/${piece.forSale ? 'buy' : 'rent'}/${piece.slug}`;
  return (
    <article className="group relative">
      <a href={href} className="zoom-on-hover block overflow-hidden rounded-t-[999px] rounded-b-2xl bg-petal" aria-label={piece.name}>
        <div className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.02]">
          <PiecePlaceholder kind={piece.kind} colour={piece.colour} label={`${piece.name} , photo coming soon`} />
        </div>
      </a>
      <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-between px-3">
        <span className="flex flex-wrap gap-1">
          {piece.forSale && <span className="rounded-full bg-berry-deep px-2.5 py-0.5 text-[0.75rem] font-medium text-white">For sale</span>}
          {piece.isNew && <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[0.75rem] font-medium text-berry-deep">New</span>}
        </span>
        {interactive && (
          <span className="pointer-events-auto">
            <SaveButton id={piece.id} name={piece.name} />
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.85rem] text-muted">{piece.sectionName}</p>
          <h3 className="font-display text-[1.35rem] font-semibold leading-tight">
            <a href={href} className="hover:text-berry-deep">{piece.name}</a>
          </h3>
          <p className="mt-0.5 text-[0.95rem] text-ink">{priceText(piece.price, piece.forSale)}</p>
          {piece.sample && <span className="tag-sample mt-1.5">Sample listing</span>}
        </div>
        {interactive && onQuickView && (
          <button type="button" onClick={() => onQuickView(piece)} className="btn btn-soft !min-h-11 shrink-0 !px-3.5 text-sm" aria-label={`Quick look at ${piece.name}`}>
            Quick look
          </button>
        )}
      </div>
    </article>
  );
}
