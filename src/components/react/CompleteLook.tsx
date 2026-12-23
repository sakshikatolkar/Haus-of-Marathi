import { useEffect, useState } from 'react';
import PiecePlaceholder from './PiecePlaceholder';
import PiecePhoto from './PiecePhoto';
import type { CardPhoto } from '../../data/catalog';
import { addToBag, readBag, onBagChange } from '../../lib/bag';

interface Item { id: string; slug: string; sku: string; name: string; categoryName: string; kind: string; colour: string; price: number | null; sizes: string[]; photo?: CardPhoto }

/** Matching pieces for an outfit, with one tap to add the whole look. */
export default function CompleteLook({ items }: { items: Item[] }) {
  const [inBag, setInBag] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setInBag(readBag().items.map((i) => i.id));
    sync();
    return onBagChange(sync);
  }, []);
  const missing = items.filter((i) => !inBag.includes(i.id));
  const add = (list: Item[]) =>
    list.forEach((i) => addToBag({ id: i.id, slug: i.slug, sku: i.sku, name: i.name, categoryName: i.categoryName, price: i.price, size: i.sizes.length === 1 ? i.sizes[0] : '' }));

  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((i) => {
          const has = inBag.includes(i.id);
          return (
            <li key={i.id} className="text-center">
              <a href={`/rent/${i.slug}`} className="mx-auto block aspect-square w-full max-w-[12rem] overflow-hidden rounded-full border-4 border-white shadow-[0_20px_40px_-30px_rgb(124_43_72/.6)]">
                {i.photo ? <PiecePhoto photo={i.photo} sizes="12rem" /> : <PiecePlaceholder kind={i.kind} colour={i.colour} label={i.name} />}
              </a>
              <p className="mt-3 text-sm text-muted">{i.categoryName}</p>
              <a href={`/rent/${i.slug}`} className="font-display text-xl font-semibold leading-tight hover:text-berry-deep">{i.name}</a>
              <div className="mt-2">
                <button type="button" className="btn btn-ghost !min-h-10 text-sm" onClick={() => add([i])} disabled={has} aria-label={has ? `${i.name} is in your bag` : `Add ${i.name} to bag`}>
                  {has ? 'In your bag ✓' : '+ Add'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 text-center">
        <button type="button" className="btn btn-primary" onClick={() => add(missing)} disabled={!missing.length}>
          {missing.length ? `Add all ${missing.length} matching ${missing.length === 1 ? 'piece' : 'pieces'}` : 'All matching pieces are in your bag ✓'}
        </button>
      </div>
    </div>
  );
}
