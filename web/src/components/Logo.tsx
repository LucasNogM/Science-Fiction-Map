// The map's logo as an image (src/logo.ts): the large drawing above 32 px, its own cut at 32 px and less.

import { LOGO_INK, LOGO_LARGE, LOGO_SMALL } from "../logo.ts";

export function Logo({ size, className }: { size: number; className?: string }) {
  const shape = size > 32 ? LOGO_LARGE : LOGO_SMALL;
  const c = shape.box / 2;
  return (
    <svg className={className} width={size} height={size} viewBox={`0 0 ${shape.box} ${shape.box}`} aria-hidden="true">
      {shape.arms.map((d, i) => (
        <path key={i} d={d} fill={LOGO_INK} />
      ))}
      {shape.halo > 0 && <circle cx={c} cy={c} r={shape.halo} fill={LOGO_INK} fillOpacity={0.25} />}
      <circle cx={c} cy={c} r={shape.core} fill={LOGO_INK} />
    </svg>
  );
}
