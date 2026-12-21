import { useEffect, useState } from 'react';
import { readBag, onBagChange, toggleSaved } from '../../lib/bag';

/** Heart button to save a piece for later (kept in this browser only). */
export default function SaveButton({ id, name }: { id: string; name: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const sync = () => setSaved(readBag().saved.includes(id));
    sync();
    return onBagChange(sync);
  }, [id]);
  return (
    <button
      type="button"
      onClick={() => toggleSaved(id)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved` : `Save ${name}`}
      className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-berry-deep shadow-sm backdrop-blur transition hover:scale-105"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      </svg>
    </button>
  );
}
