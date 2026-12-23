import type { CardPhoto } from '../../data/catalog';

/** A real product photo that fills its frame, sharp on every screen. */
export default function PiecePhoto({ photo, sizes, eager = false, className = '' }: { photo: CardPhoto; sizes: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-full w-full object-cover object-top ${className}`}
    />
  );
}
