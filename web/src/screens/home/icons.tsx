// The home page's icons (docs/visual-system.md, "Home"): each screen drawn as the form of its chart,
// in line, in the ink of the text with one mark in paper. 48 units square, drawn at 48 px (40 in one column).

import type { ReactElement } from "react";

import type { MENU } from "../screens.ts";

const PAPER = "var(--paper)";

const ICONS: Record<(typeof MENU)[number], ReactElement> = {
  // An open book: lines of text on one page, a chart on the other.
  essay: (
    <>
      <path d="M24 12C19 8 11 8 5 10v28c6-2 14-2 19 2" />
      <path d="M24 12c5-4 13-4 19-2v28c-6-2-14-2-19 2" />
      <path d="M24 12v28" />
      <path d="M9 17h10M9 22h10M9 27h7" />
      <path d="M28 29l4-5 4 2 4-7" stroke={PAPER} />
    </>
  ),
  // Works on their years, two of them linked by an arc.
  timeline: (
    <>
      <path d="M4 40h40" />
      {[[10, 31], [14, 24], [19, 33], [24, 21], [29, 29], [34, 17], [39, 27]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={2.2} fill="currentColor" stroke="none" />
      ))}
      <path d="M14 24Q22 4 34 17" stroke={PAPER} />
    </>
  ),
  // A record: its cover and its lines.
  work: (
    <>
      <rect x={9} y={5} width={30} height={38} rx={2} />
      <rect x={13} y={9} width={10} height={14} fill={PAPER} stroke="none" />
      <path d="M27 11h8M27 16h8M27 21h5M13 29h22M13 34h22M13 39h14" />
    </>
  ),
  // A table: its header and its rows.
  catalog: (
    <>
      <rect x={5} y={8} width={38} height={32} rx={2} />
      <path d="M5 16h38" stroke={PAPER} strokeWidth={2.4} />
      <path d="M5 24h38M5 32h38M18 8v32" />
    </>
  ),
  // The mix of ideas, stacked, through time.
  river: (
    <>
      <path d="M4 8C14 4 28 18 44 8L44 20C28 30 16 14 4 20Z" fill="currentColor" fillOpacity={0.28} stroke="none" />
      <path d="M4 20C16 14 28 30 44 20L44 30C30 40 16 28 4 32Z" fill={PAPER} fillOpacity={0.6} stroke="none" />
      <path d="M4 32C16 28 30 40 44 30L44 40C30 44 16 40 4 42Z" fill="currentColor" fillOpacity={0.5} stroke="none" />
      <path d="M4 8C14 4 28 18 44 8M4 20C16 14 28 30 44 20M4 32C16 28 30 40 44 30M4 42C16 40 30 44 44 40" />
    </>
  ),
  // Bars to either side of zero: fear and hope.
  stance: (
    <>
      <path d="M24 5v38" />
      <path d="M24 12h13" stroke={PAPER} strokeWidth={5} strokeLinecap="butt" />
      <path d="M14 20h10M24 28h8M9 36h15" strokeWidth={5} strokeLinecap="butt" />
    </>
  ),
  // A chain of works, the last one reached.
  lineages: (
    <>
      <path d="M8 37C12 29 14 27 18 27S26 31 30 29S36 15 40 12" />
      <circle cx={8} cy={37} r={3.5} fill="var(--card)" />
      <circle cx={18} cy={27} r={3.5} fill="var(--card)" />
      <circle cx={30} cy={29} r={3.5} fill="var(--card)" />
      <circle cx={40} cy={12} r={3.5} fill={PAPER} stroke={PAPER} />
    </>
  ),
  // An event, the works before it and after it, the earliest ringed.
  events: (
    <>
      <path d="M24 5v38" stroke={PAPER} />
      {[[8, 30], [13, 22], [18, 34], [30, 26], [34, 17], [38, 31], [42, 22]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={2.2} fill="currentColor" stroke="none" />
      ))}
      <circle cx={8} cy={30} r={5} />
    </>
  ),
  // A triangle of pairs, one of them a gap.
  gaps: (
    <>
      {[0, 1, 2, 3].flatMap((i) =>
        Array.from({ length: i + 1 }, (_, j) =>
          i === 3 && j === 1 ? null : <rect key={`${i}-${j}`} x={6 + j * 10} y={6 + i * 10} width={9} height={9} fill="currentColor" fillOpacity={[0.3, 0.65, 0.2, 0.5][(i + j) % 4]} stroke="none" />,
        ),
      )}
      <rect x={16.5} y={36.5} width={8} height={8} stroke={PAPER} />
      <path d="M18.5 38.5l4 4M22.5 38.5l-4 4" stroke={PAPER} />
    </>
  ),
  // Small multiples: an idea rising, peaking, settling and falling.
  tropes: (
    <>
      <rect x={5} y={5} width={17} height={17} rx={1.5} />
      <rect x={26} y={5} width={17} height={17} rx={1.5} />
      <rect x={5} y={26} width={17} height={17} rx={1.5} />
      <rect x={26} y={26} width={17} height={17} rx={1.5} />
      <path d="M8 19L13 15L19 9" />
      <path d="M29 19Q34 4 40 19" stroke={PAPER} />
      <path d="M8 36Q12 31 19 32" />
      <path d="M29 30L34 35L40 40" />
    </>
  ),
  // The world, with the places the works come from.
  traditions: (
    <>
      <circle cx={24} cy={24} r={18} />
      <ellipse cx={24} cy={24} rx={8} ry={18} />
      <path d="M6 24h36M9 15Q24 19 39 15M9 33Q24 29 39 33" />
      <circle cx={31} cy={19} r={2.8} fill={PAPER} stroke="none" />
      <circle cx={17} cy={29} r={1.8} fill={PAPER} stroke="none" />
    </>
  ),
  // A document under the lens.
  method: (
    <>
      <rect x={7} y={5} width={25} height={33} rx={2} />
      <path d="M12 12h15M12 18h15M12 24h9" />
      <circle cx={31} cy={31} r={7.5} stroke={PAPER} fill="var(--card)" />
      <path d="M36.5 36.5L43 43" stroke={PAPER} strokeWidth={2.4} />
    </>
  ),
};

export function ScreenIcon({ name }: { name: (typeof MENU)[number] }) {
  return (
    <svg className="hm-icon" width={48} height={48} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
