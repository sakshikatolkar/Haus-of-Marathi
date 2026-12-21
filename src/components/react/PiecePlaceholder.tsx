/**
 * Elegant drawn placeholder shown until a real photograph is added.
 * The drawing depends on the kind of piece; the background picks up its colour.
 */

const colourTints: Record<string, [string, string]> = {
  Pink: ['#fbe3ea', '#e9a9bb'],
  Green: ['#e5f0ea', '#8fbfa6'],
  Red: ['#fbe2e2', '#e39a9a'],
  Purple: ['#efe5f3', '#b79ac6'],
  Yellow: ['#fcf1d8', '#e2c178'],
  Gold: ['#f8eedb', '#d1b06c'],
  Pearl: ['#f7f1ee', '#cdbfb6'],
  Silver: ['#eef0f3', '#aab3bf'],
};

type Kind = 'dress' | 'saree' | 'necklace' | 'earring' | 'bangle' | 'nath';

export function kindFor(category: string): Kind {
  if (category === 'nath') return 'nath';
  if (/saree/.test(category)) return 'saree';
  if (/lehenga|indo|festive/.test(category)) return 'dress';
  if (/earring|tikka|hair/.test(category)) return 'earring';
  if (/bangle|kamarbandh/.test(category)) return 'bangle';
  return 'necklace';
}

const drawings: Record<Kind, string> = {
  saree:
    'M100 52c9 0 15 7 15 16s-6 15-15 15-15-6-15-15 6-16 15-16Zm-22 40c8-5 16-7 22-7s14 2 22 7l10 40-14 4 6 74H76l8-74-14-4 8-40Zm8 0 44 90M114 120c10 6 16 20 16 36',
  dress:
    'M100 54c8 0 13 6 13 14s-5 13-13 13-13-5-13-13 5-14 13-14Zm-18 36h36l6 34H76l6-34Zm-6 34h48l30 86H46l30-86Zm-14 60c25 6 51 6 76 0',
  necklace:
    'M58 70c4 44 22 70 42 70s38-26 42-70M66 72c4 34 18 56 34 56s30-22 34-56M100 140v14m-8 4a8 8 0 1 0 16 0 8 8 0 1 0-16 0M74 118l-4 10m60-10 4 10M86 132l-2 10m32-10 2 10',
  earring:
    'M84 64a6 6 0 1 0 12 0 6 6 0 1 0-12 0Zm6 6v10m-14 0h28l-6 22H82l-6-22Zm-4 22c0 16 8 26 18 26s18-10 18-26m-30 26 0 8m12-2v10m12-16v8M118 72a5 5 0 1 0 10 0 5 5 0 1 0-10 0m5 5v14',
  bangle:
    'M100 74c26 0 44 14 44 32s-18 32-44 32-44-14-44-32 18-32 44-32Zm0 10c20 0 34 10 34 22s-14 22-34 22-34-10-34-22 14-22 34-22Zm-30 2 6 6m48-6-6 6m-48 40 6-6m48 6-6-6',
  nath:
    'M78 110a30 30 0 1 0 44-26M122 84l8-6m-10 22a5 5 0 1 0 10 0 5 5 0 1 0-10 0m-4 16a5 5 0 1 0 10 0 5 5 0 1 0-10 0m-10 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0m-14 4a5 5 0 1 0 10 0 5 5 0 1 0-10 0m-14-4a5 5 0 1 0 10 0 5 5 0 1 0-10 0m30-26a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
};

export default function PiecePlaceholder({ category, colour, label }: { category: string; colour: string; label?: string }) {
  const [bg, line] = colourTints[colour] ?? ['#faeaee', '#e8b3c1'];
  const kind = kindFor(category);
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" role="img" aria-label={label ?? 'Photograph coming soon'} preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="260" fill={bg} />
      <path
        d="M30 260V96c0-10 6-16 13-17-1-10 6-17 15-17 0-10 9-17 17-14 3-10 9-16 25-26 16 10 22 16 25 26 8-3 17 4 17 14 9 0 16 7 15 17 7 1 13 7 13 17v164"
        fill="#fff"
        opacity=".55"
      />
      <path d={drawings[kind]} fill="none" stroke={line} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="100" y="232" textAnchor="middle" fontFamily="Jost Variable, Jost, sans-serif" fontSize="10" letterSpacing=".5" fill="#8a6f78">
        Photo coming soon
      </text>
    </svg>
  );
}
