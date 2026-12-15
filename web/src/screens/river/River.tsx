// The theme river (docs/interface.md, "Theme river"), drawn as the approved direction draws it
// (review/interface/directions/direction-4-merged.html): the works per window over the mix of the
// novum groups, and below them one group at a time with its 95% interval and its codes. Under a
// filter the counts, the mix and the shares are those of the works that pass it, by the metrics'
// rule; the trends and peaks, found over the whole corpus, are shown only without one. Beside the
// work panel and on the phone the screen is one column.

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";

import { ControlBar, Count, FiltersButton, Legend } from "../../components/Controls.tsx";
import { useTipZone, type Tip } from "../../components/Tooltip.tsx";
import { Loc, Untranslated } from "../../components/ui.tsx";
import { WorkList, type WorkListOpen } from "../../components/WorkList.tsx";
import type { AppWork } from "../../data/app-data.ts";
import { CODE_GROUP, DATA, ERAS, GROUP_INK, NOVUM_GROUPS } from "../../data/store.ts";
import { formatNumber, localize, t, untranslated, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { filtersActive } from "../../state/address.ts";
import { SCREEN_INFO } from "../screens.ts";
import { basis, mono, r1, spread, textWidth } from "../timeline/geometry.ts";
import { moveByArrows } from "../timeline/DataTable.tsx";
import { cen, codeShares, codeSharesOf, FINDINGS, FIRST_CUT, GROUP_CODES, inWindow, LAST_FULL, mixOf, pct, WHOLE_MIX, WINDOWS, wlab, type Mix } from "../timeline/mix.ts";

/** The theme river keeps 966 px with the header and the footer; a shorter window scrolls. */
const MIN_HEIGHT = 966 - 48 - 36;
const NW = WINDOWS.length;
/** A group's codes: neutral inks told apart by dash and by label, so the group keeps its colour. */
const CODE_INK = ["#f2f4f6", "#c9d1d9", "#e8edf2", "#a3adb8", "#dfe5ea", "#b7c0c9", "#f2f4f6"];
const CODE_DASH = ["", "6 3", "2 3", "8 3 2 3", "1 2", "4 2", "10 2 2 2 2 2"];
const DEFAULT_GROUP = "minds-machines";

type Series = { key: string; code?: string; name: string; untr: boolean; v: number[]; lo: number[]; hi: number[]; ink: string; wd: number; dash: string };

/** What the river is over: the mix and the works that pass the filters, or the whole corpus (works null). */
type View = { mix: Mix; works: AppWork[] | null };
const WHOLE: View = { mix: WHOLE_MIX, works: null };

function useView(): View {
  const { addr, passing } = useApp();
  const on = filtersActive(addr.filters) > 0;
  return useMemo(() => (on ? { mix: mixOf(passing), works: passing } : WHOLE), [on, passing]);
}

/** The group first, drawn thick in its colour, then each of its codes. */
function seriesOf(gid: string, lang: Lang, view: View): Series[] {
  const g = NOVUM_GROUPS.find((x) => x.id === gid)!;
  const arr = view.mix.groups[gid] ?? [];
  return [
    { key: gid, name: localize(g.label, lang), untr: untranslated(g.label, lang), v: arr.map((a) => a[0]), lo: arr.map((a) => a[1]), hi: arr.map((a) => a[2]), ink: GROUP_INK[gid] ?? "#c9d1d9", wd: 3, dash: "" },
    ...(GROUP_CODES.get(gid) ?? []).map((c, k) => {
      const s = view.works ? codeSharesOf(view.works, c) : codeShares(c);
      const label = DATA.codes[c]!.label;
      return { key: c, code: c, name: localize(label, lang), untr: untranslated(label, lang), v: s.map((x) => x[0]), lo: s.map((x) => x[1]), hi: s.map((x) => x[2]), ink: CODE_INK[k % CODE_INK.length]!, wd: 1.8, dash: CODE_DASH[k % CODE_DASH.length]! };
    }),
  ];
}

/** The works behind a series in a window, of those that pass the filters. */
const worksOf = (passing: AppWork[], s: Series, gid: string, i: number) =>
  passing.filter((w) => inWindow(w, i) && w.novum.some((n) => (s.code ? n.code === s.code : CODE_GROUP.get(n.code) === gid)));

/** What a reader sees of a code's trend and peak, with ≈ where the robustness check did not hold; nothing under a filter. */
function findingText(code: string | undefined, lang: Lang, view: View): { short: string; long: string[] } {
  if (!code || view.works) return { short: "", long: [] };
  const tr = FINDINGS.trend.get(code);
  const pk = FINDINGS.peak.get(code);
  const mark = (robust: boolean) => (robust ? t(lang, "robustL") : t(lang, "notRobust"));
  // In words and signs the embedded fonts carry: "+1.0 points a decade", "≈ −1.4 …" where it did not hold.
  const short = tr ? `${tr.robust ? "" : "≈ "}${t(lang, "trendShort", `${tr.sign > 0 ? "+" : "−"}${formatNumber(tr.perDecade, lang, 1)}`)}` : "";
  const long: string[] = [];
  if (tr) long.push(`${t(lang, tr.sign > 0 ? "trendUp" : "trendDown", formatNumber(tr.perDecade, lang, 1))} (${mark(tr.robust)})`);
  if (pk) long.push(`${t(lang, "peakIn", `${pk.start}–${pk.end}`)} (${mark(pk.robust)})`);
  return { short, long };
}

const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
const flags = (i: number, lang: Lang, mix: Mix) => [mix.windows[i]![4] && t(lang, "thin"), mix.windows[i]![3] && t(lang, "cut")].filter(Boolean).join(" · ");
const windowLine = (i: number, lang: Lang, mix: Mix) => [nWorks(mix.windows[i]![2], lang), flags(i, lang, mix)].filter(Boolean).join(" · ");

/** A band of the mix in a window, as its tooltip tells it: its share of the mix and of the works, and the window's marks; a window with no work has no mix. */
function mixLines(g: string, i: number, lang: Lang, mix: Mix): string[] {
  const m = mix.bands.find((q) => q.g === g)!;
  const v = mix.groups[g]![i]!;
  const grp = NOVUM_GROUPS.find((q) => q.id === g)!;
  const any = mix.windows[i]![2] > 0;
  return [
    any ? `${wlab(i)}: ${t(lang, "ofMix", pct(m.hi[i]! - m.lo[i]!, lang))}` : `${wlab(i)}: –`,
    ...(any ? [`${t(lang, "carriesIt", pct(v[0], lang))} (${t(lang, "ciRange", pct(v[1], lang), pct(v[2], lang))})`] : []),
    windowLine(i, lang, mix),
    ...(untranslated(grp.label, lang) ? [t(lang, "untr")] : []),
    t(lang, "clickBand"),
  ];
}

/** The window nearest to a pixel. */
const nearWin = (X: (y: number) => number, mx: number) => {
  let i = 0;
  for (let j = 1; j < NW; j++) if (Math.abs(X(cen(j)) - mx) < Math.abs(X(cen(i)) - mx)) i = j;
  return i;
};

// --- Shared marks -------------------------------------------------------------------------------

/** The mix, stacked to 100%, as bands in the groups' colours. */
function Spectrum({ X, y0, h, mix }: { X: (y: number) => number; y0: number; h: number; mix: Mix }) {
  const xs = WINDOWS.map((_, i) => X(cen(i)));
  return (
    <>
      {mix.bands.map((m) => {
        const up = xs.map((x, i): [number, number] => [x, y0 + m.lo[i]! * h]);
        const dn = xs.map((x, i): [number, number] => [x, y0 + m.hi[i]! * h]).reverse();
        return <path key={m.g} data-g={m.g} d={`${basis(up, true)}${basis(dn, false)}Z`} fill={GROUP_INK[m.g]} stroke={GROUP_INK[m.g]} strokeWidth={0.5} />;
      })}
    </>
  );
}

/**
 * Hatched windows of fewer than 3 works; on the mix (fade), a window with no work is covered rather
 * than split evenly. The dotted line before the windows cut at the present.
 */
function Uncertain({ X, y0, h, fade, mix }: { X: (y: number) => number; y0: number; h: number; fade: boolean; mix: Mix }) {
  const x0 = X(cen(0));
  const xN = X(cen(NW - 1));
  const xc = FIRST_CUT > 0 ? X((cen(FIRST_CUT - 1) + cen(FIRST_CUT)) / 2) : null;
  return (
    <g pointerEvents="none">
      {mix.windows.map((w, i) => {
        if (!w[4]) return null;
        const a = Math.max(x0, X(cen(i) - 2.5));
        const b = Math.min(xN, X(cen(i) + 2.5));
        if (b <= a) return null;
        return (
          <g key={i}>
            {fade && !w[2] && <rect x={r1(a)} y={r1(y0)} width={r1(b - a)} height={r1(h)} fill="#121a23" />}
            <rect x={r1(a)} y={r1(y0)} width={r1(b - a)} height={r1(h)} fill="url(#hatch)" />
          </g>
        );
      })}
      {xc !== null && (
        <>
          {fade && <rect x={r1(xc)} y={r1(y0)} width={r1(xN - xc)} height={r1(h)} fill="#121a23" fillOpacity={0.4} />}
          <line x1={r1(xc)} x2={r1(xc)} y1={r1(y0 - 4)} y2={r1(y0 + h + 4)} stroke="#e8edf2" strokeWidth={1.5} strokeDasharray="1 3" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

/** Over the detail's lines, the windows with no work, under a filter: covered and hatched, as on the mix. */
function Empty({ X, y0, h, mix }: { X: (y: number) => number; y0: number; h: number; mix: Mix }) {
  const x0 = X(cen(0));
  const xN = X(cen(NW - 1));
  return (
    <g pointerEvents="none">
      {mix.windows.map((w, i) => {
        if (w[2]) return null;
        const a = Math.max(x0, X(cen(i) - 2.5));
        const b = Math.min(xN, X(cen(i) + 2.5));
        if (b <= a) return null;
        return (
          <g key={i}>
            <rect x={r1(a)} y={r1(y0)} width={r1(b - a)} height={r1(h)} fill="#121a23" />
            <rect x={r1(a)} y={r1(y0)} width={r1(b - a)} height={r1(h)} fill="url(#hatch)" />
          </g>
        );
      })}
    </g>
  );
}

/** Each group's name inside its band, at its thickest full window where it touches no other name; otherwise outside, on the right. */
function streamLabels(X: (y: number) => number, y0: number, h: number, z: number, lang: Lang, mix: Mix) {
  const inside: ReactNode[] = [];
  const outside: { g: string; name: string; y0: number; y: number }[] = [];
  const boxes: { a: number; b: number; t: number; u: number }[] = [];
  const x0 = X(cen(0));
  const xN = X(cen(NW - 1));
  for (const m of mix.bands) {
    const g = NOVUM_GROUPS.find((q) => q.id === m.g)!;
    const name = localize(g.label, lang);
    const wd = textWidth(name, z, "sans", 700);
    const cand = mix.windows.map((w, i) => ({ i, th: m.hi[i]! - m.lo[i]!, ok: !w[3] && !w[4] }))
      .filter((c) => c.ok && c.th * h >= z + 7)
      .sort((a, b) => b.th - a.th);
    let placed = false;
    for (const c of cand) {
      const x = Math.min(xN - wd / 2 - 6, Math.max(x0 + wd / 2 + 6, X(cen(c.i))));
      const yc = y0 + ((m.lo[c.i]! + m.hi[c.i]!) / 2) * h;
      const b = { a: x - wd / 2 - 6, b: x + wd / 2 + 6, t: yc - z, u: yc + z };
      if (wd < xN - x0 - 12 && boxes.every((q) => b.b < q.a || b.a > q.b || b.u < q.t || b.t > q.u)) {
        boxes.push(b);
        inside.push(
          <text key={m.g} x={r1(x)} y={r1(yc + z / 3)} textAnchor="middle" className={`t${z}`} fontWeight={700} fill="#0d1218" pointerEvents="none">
            {name}
          </text>,
        );
        placed = true;
        break;
      }
    }
    if (!placed) {
      const yy = y0 + ((m.lo[NW - 1]! + m.hi[NW - 1]!) / 2) * h;
      outside.push({ g: m.g, name, y0: yy, y: yy });
    }
  }
  return { inside, outside };
}

/** Works per window: a bar each, its number on top where it does not touch the next. */
function Bars({ X, bottom, height, bw, numbers, mix }: { X: (y: number) => number; bottom: number; height: number; bw: number; numbers: "all" | "ends"; mix: Mix }) {
  const wm = Math.max(1, ...mix.windows.map((w) => w[2]));
  let lastR = -1e9;
  return (
    <>
      {mix.windows.map((w, i) => {
        const x = r1(X(cen(i)) - bw / 2);
        const hh = Math.max(1, (w[2] / wm) * height);
        const cx = X(cen(i));
        const lw = textWidth(String(w[2]), 12, "num");
        let label = false;
        if (numbers === "all" ? cx - lw / 2 > lastR + 4 : w[2] === wm || i === LAST_FULL) {
          label = true;
          lastR = cx + lw / 2;
        }
        return (
          <g key={i}>
            {w[4] ? <rect x={x} y={bottom - height} width={bw} height={height} fill="url(#hatch)" opacity={0.45} /> : null}
            {w[3] ? <rect x={x} y={bottom - height} width={bw} height={height} fill="none" stroke="#e8edf2" strokeOpacity={0.7} strokeDasharray="1.5 2" /> : null}
            <rect x={x} y={r1(bottom - hh)} width={bw} height={r1(hh)} fill="rgba(232,237,242,.62)" />
            {label && (
              <text x={r1(cx)} y={r1(bottom - hh - 4)} className="t12 n i2 rv-n" textAnchor="middle">
                {w[2]}
              </text>
            )}
          </g>
        );
      })}
    </>
  );
}

// --- The group in detail --------------------------------------------------------------------------

function Detail({ gid, X, xL, xR, width, height, desk, ticks, iv, view, onPick }: {
  gid: string;
  X: (y: number) => number;
  xL: number;
  xR: number;
  width: number;
  height: number;
  desk: boolean;
  ticks: number[];
  iv: boolean;
  view: View;
  onPick: (s: Series, i: number, x: number, y: number) => void;
}) {
  const { addr } = useApp();
  const lang = addr.lang;
  const svg = useRef<SVGSVGElement>(null);
  const ser = useMemo(() => seriesOf(gid, lang, view), [gid, lang, view]);
  const top = 16;
  const bot = height - 24;
  // The scale follows the full windows of 3 works or more; wider intervals of thin or cut windows run
  // off the top. Under a filter that leaves no such window, it follows the shares of them all.
  const full = view.mix.windows.map((w) => !w[3] && !w[4]);
  const ok = full.some(Boolean) ? full : full.map(() => true);
  const okv = (a: number[]) => a.filter((_, i) => ok[i]);
  const mx = Math.max(0, ...(full.some(Boolean) ? okv(ser[0]!.hi) : okv(ser[0]!.v)), ...ser.slice(1).flatMap((s) => okv(s.v)));
  const stp = mx > 0.45 ? 0.1 : mx > 0.2 ? 0.05 : 0.02;
  const nT = Math.max(1, Math.ceil(mx / stp));
  const ymax = nT * stp;
  const Yv = (v: number) => bot - (Math.min(v, ymax) / ymax) * (bot - top);
  const xs = WINDOWS.map((_, i) => X(cen(i)));

  // The line nearest the pointer is named with its value in that window; it is drawn thicker, the others recede.
  const mark = (k: number | null) =>
    svg.current?.querySelectorAll<SVGGElement>(".dl").forEach((g) => {
      const on = k === null || Number(g.dataset.k) === k;
      g.style.opacity = on ? "" : "0.15";
      g.querySelectorAll("path").forEach((p) => (p.style.strokeWidth = k !== null && on ? String(Number(p.getAttribute("stroke-width")) + 1.4) : ""));
    });
  const near = (mxp: number, myp: number) => {
    if (mxp < xL - 4 || mxp > xR + 6 || myp < top - 8 || myp > bot + 8) return null;
    const i = nearWin(X, mxp);
    let k = 0;
    let best = Infinity;
    ser.forEach((q, j) => {
      const d = Math.abs(Yv(q.v[i]!) - myp);
      if (d < best) [best, k] = [d, j];
    });
    return { i, k };
  };
  useTipZone(
    svg,
    (mxp, myp, target) => {
      const lbl = target.closest<SVGGElement>(".lbl");
      if (lbl) {
        mark(Number(lbl.dataset.k));
        return null;
      }
      const hit = near(mxp, myp);
      if (!hit) {
        mark(null);
        return null;
      }
      const q = ser[hit.k]!;
      mark(hit.k);
      const any = view.mix.windows[hit.i]![2] > 0;
      const lines = [any ? `${wlab(hit.i)}: ${pct(q.v[hit.i]!, lang)} · ${t(lang, "interval").toLowerCase()} ${pct(q.lo[hit.i]!, lang)}–${pct(q.hi[hit.i]!, lang)}` : `${wlab(hit.i)}: –`, windowLine(hit.i, lang, view.mix), ...findingText(q.code, lang, view).long];
      if (q.untr) lines.push(t(lang, "untr"));
      return { title: q.name, lines } satisfies Tip;
    },
    () => mark(null),
  );

  const lines = (q: Series, k: number) => {
    const pts = xs.map((x, i): [number, number] => [x, Yv(q.v[i]!)]);
    return (
      <g className="dl" data-k={k} key={q.key}>
        <path d={mono(pts.slice(0, LAST_FULL + 1), true)} fill="none" stroke={q.ink} strokeWidth={q.wd} strokeDasharray={q.dash || undefined} />
        <path d={mono(pts.slice(LAST_FULL), true)} fill="none" stroke={q.ink} strokeWidth={q.wd} strokeOpacity={0.55} strokeDasharray={q.dash || "4 3"} />
        {(() => {
          // A peak the robustness check found: a diamond, filled where it held.
          const pk = q.code && !view.works ? FINDINGS.peak.get(q.code) : undefined;
          const i = pk ? WINDOWS.findIndex((w) => w[0] === pk.start) : -1;
          if (!pk || i < 0) return null;
          const x = xs[i]!;
          const y = Yv(q.v[i]!);
          return <path d={`M${r1(x)} ${r1(y - 5)}l5 5-5 5-5-5Z`} fill={pk.robust ? q.ink : "#121a23"} stroke={q.ink} strokeWidth={1.2} />;
        })()}
      </g>
    );
  };

  const labels = desk
    ? spread(
        ser.map((q, k) => ({ k, q, y: Yv(q.v[LAST_FULL]!) })),
        31,
        top + 28,
        bot - 10,
      )
    : [];
  return (
    <svg
      ref={svg}
      className="rv-det"
      width={width}
      height={height}
      role="img"
      aria-label={`${t(lang, "detT")}: ${ser[0]!.name}`}
      onClick={(e) => {
        const r = svg.current!.getBoundingClientRect();
        const hit = near(e.clientX - r.left, e.clientY - r.top);
        if (hit) onPick(ser[hit.k]!, hit.i, e.clientX, e.clientY);
      }}
    >
      {Array.from({ length: nT + 1 }, (_, k) => {
        const y = r1(Yv(k * stp));
        return (
          <g key={k}>
            <line x1={xL} x2={xR} y1={y} y2={y} stroke={`rgba(232,237,242,${k ? 0.08 : 0.35})`} />
            <text x={xL - 8} y={r1(y + 4)} className="t12 n i3" textAnchor="end">
              {pct(k * stp, lang)}
            </text>
          </g>
        );
      })}
      <Uncertain X={X} y0={top} h={bot - top} fade={false} mix={view.mix} />
      {iv && <path d={`${mono(xs.map((x, i) => [x, Yv(ser[0]!.hi[i]!)]), true)}${mono(xs.map((x, i): [number, number] => [x, Yv(ser[0]!.lo[i]!)]).reverse(), false)}Z`} fill={ser[0]!.ink} fillOpacity={0.26} />}
      {[...ser].reverse().map((q) => lines(q, ser.indexOf(q)))}
      <Empty X={X} y0={top - 4} h={bot - top + 4} mix={view.mix} />
      {ticks.map((y) => {
        const x = r1(X(y));
        return (
          <g key={y}>
            <line x1={x} x2={x} y1={bot} y2={bot + 4} stroke="rgba(232,237,242,.45)" />
            <text x={x} y={bot + 18} className="t12 n i2" textAnchor="middle">
              {y}
            </text>
          </g>
        );
      })}
      {desk && (
        <>
          <text x={xR + 14} y={top + 4} className="t12 n i2" fontWeight={700}>
            {t(lang, "lastFull", wlab(LAST_FULL))}
          </text>
          {labels.map(({ k, q, y }) => {
            const f = findingText(q.code, lang, view).short;
            return (
              <g className="lbl" data-k={k} key={q.key}>
                <rect x={xR + 10} y={r1(y - 16)} width={width - xR - 14} height={32} fill="transparent" />
                <line x1={xR + 14} x2={xR + 34} y1={r1(y - 4)} y2={r1(y - 4)} stroke={q.ink} strokeWidth={q.wd} strokeDasharray={q.dash || undefined} />
                <text x={xR + 40} y={r1(y)} className="t13 i1" fontWeight={k ? undefined : 700}>
                  {q.name}
                </text>
                <text x={xR + 40} y={r1(y + 15)} className="t12 n i2">
                  {pct(q.v[LAST_FULL]!, lang)}
                  {k === 0 ? ` · ${t(lang, "interval").toLowerCase()} ${pct(q.lo[LAST_FULL]!, lang)}–${pct(q.hi[LAST_FULL]!, lang)}` : f ? ` · ${f}` : ""}
                </text>
              </g>
            );
          })}
        </>
      )}
      <rect x={xL} y={top - 8} width={xR - xL + 6} height={bot - top + 16} fill="transparent" />
    </svg>
  );
}

// --- The data table -----------------------------------------------------------------------------

type OpenList = (list: WorkListOpen) => void;

/** A series' works in a window as a list for WorkList. */
const listOf = (passing: AppWork[], s: Series, gid: string, i: number, x: number, y: number, lang: Lang): WorkListOpen => {
  const works = worksOf(passing, s, gid, i);
  return { title: s.name, sub: `${wlab(i)} · ${nWorks(works.length, lang)}`, works, x, y };
};

/**
 * The numbers behind the charts, for checking and for a screen reader: every window for the groups
 * or for the open group's codes, and a button per row that lists its works, which is the keyboard's
 * way to the works behind a band.
 */
const RiverTable = memo(function RiverTable({ gid, lang, passing, view, onList }: { gid: string; lang: Lang; passing: AppWork[]; view: View; onList: OpenList }) {
  const [part, setPart] = useState<"groups" | "codes">("groups");
  const rows = useMemo(() => {
    const series: { s: Series; gid: string; band?: Mix["bands"][number] }[] =
      part === "groups" ? NOVUM_GROUPS.map((g) => ({ s: seriesOf(g.id, lang, view)[0]!, gid: g.id, band: view.mix.bands.find((m) => m.g === g.id) })) : seriesOf(gid, lang, view).map((s) => ({ s, gid }));
    return view.mix.windows.flatMap((wn, i) =>
      series.map(({ s, gid: g, band }) => {
        const pk = s.code && !view.works ? FINDINGS.peak.get(s.code) : undefined;
        const tr = s.code && !view.works ? FINDINGS.trend.get(s.code) : undefined;
        const marks = [
          flags(i, lang, view.mix),
          pk && pk.start === wn[0] ? `${t(lang, "peakIn", `${pk.start}–${pk.end}`)}${pk.robust ? "" : ` (${t(lang, "notRobust")})`}` : "",
          tr && i === LAST_FULL ? findingText(s.code, lang, view).short : "",
        ].filter(Boolean);
        return { key: `${i}-${s.key}`, i, s, g, any: wn[2] > 0, mix: band ? band.hi[i]! - band.lo[i]! : null, n: worksOf(passing, s, g, i).length, marks: marks.join(" · ") };
      }),
    );
  }, [part, gid, lang, passing, view]);
  const groupName = localize(NOVUM_GROUPS.find((g) => g.id === gid)!.label, lang);
  return (
    <div className="rv-table">
      <div className="dtab-parts rv-tparts">
        <div className="ctl" role="group" aria-label={t(lang, "dataTable")}>
          <div className="seg">
            <button type="button" aria-pressed={part === "groups"} onClick={() => setPart("groups")}>
              {t(lang, "groupsTab")}
            </button>
            <button type="button" aria-pressed={part === "codes"} onClick={() => setPart("codes")}>
              {t(lang, "codesTab")}
            </button>
          </div>
        </div>
        {part === "codes" && <GroupChips gid={gid} />}
      </div>
      <table className="dtab" onKeyDown={moveByArrows}>
        <caption className="vh">{part === "groups" ? t(lang, "detT") : `${t(lang, "codesTab")}: ${groupName}`}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "windowCol")}</th>
            <th scope="col">{part === "groups" ? t(lang, "group") : t(lang, "themeCol")}</th>
            <th scope="col">{t(lang, "carriesCol")}</th>
            <th scope="col">{t(lang, "interval")}</th>
            {part === "groups" && <th scope="col">{t(lang, "shareCol")}</th>}
            <th scope="col">{t(lang, "worksTab")}</th>
            <th scope="col">{t(lang, "marksCol")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key}>
              <td className="n">{wlab(r.i)}</td>
              <th scope="row">
                {r.s.name}
                {r.s.untr && <Untranslated lang={lang} />}
              </th>
              <td className="n">{r.any ? pct(r.s.v[r.i]!, lang) : "–"}</td>
              <td className="n">{r.any ? `${pct(r.s.lo[r.i]!, lang)}–${pct(r.s.hi[r.i]!, lang)}` : "–"}</td>
              {part === "groups" && <td className="n">{r.mix === null ? "" : r.any ? pct(r.mix, lang) : "–"}</td>}
              <td>
                <button
                  type="button"
                  className="lnk n"
                  aria-label={`${r.s.name}, ${wlab(r.i)}: ${nWorks(r.n, lang)}`}
                  onClick={(e) => {
                    const b = (e.currentTarget as HTMLElement).getBoundingClientRect();
                    onList(listOf(passing, r.s, r.g, r.i, b.right, b.top, lang));
                  }}
                >
                  {nWorks(r.n, lang)}
                </button>
              </td>
              <td>{r.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

// --- The screen ---------------------------------------------------------------------------------

function useOpenGroup() {
  const { addr } = useApp();
  if (addr.sub && NOVUM_GROUPS.some((g) => g.id === addr.sub)) return addr.sub;
  return addr.filters.g.find((g) => NOVUM_GROUPS.some((x) => x.id === g)) ?? DEFAULT_GROUP;
}

function GroupChips({ gid }: { gid: string }) {
  const { addr, go } = useApp();
  return (
    <div className="chips" role="group" aria-label={t(addr.lang, "detT")}>
      {NOVUM_GROUPS.map((g) => (
        <button key={g.id} type="button" className="chip" aria-pressed={g.id === gid} onClick={() => go({ sub: g.id }, { replace: true })}>
          <i style={{ background: GROUP_INK[g.id] }} />
          <Loc text={g.label} lang={addr.lang} />
        </button>
      ))}
    </div>
  );
}

function IntervalSwitch({ iv, setIv, lang }: { iv: boolean; setIv: (v: boolean) => void; lang: Lang }) {
  return (
    <div className="ctl" role="group" aria-label={t(lang, "interval")}>
      <span className="ctl-l" aria-hidden="true">
        {t(lang, "interval")}
      </span>
      <div className="seg">
        <button type="button" aria-pressed={iv} onClick={() => setIv(true)}>
          {t(lang, "ivOn")}
        </button>
        <button type="button" aria-pressed={!iv} onClick={() => setIv(false)}>
          {t(lang, "ivOff")}
        </button>
      </div>
    </div>
  );
}

function Desktop({ width, setList }: { width: number; setList: OpenList }) {
  const { addr, passing } = useApp();
  const lang = addr.lang;
  const gid = useOpenGroup();
  const view = useView();
  const [iv, setIv] = useState(true);
  const [table, setTable] = useState(false);
  const [vh, setVh] = useState(window.innerHeight);
  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  const main = useRef<HTMLElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  // Below the bars: the mix (60%, at least 280 px) and the group in detail (at least 260 px, room for its labels).
  const W = width;
  const H = Math.max(MIN_HEIGHT, vh - 84);
  const spY = 188;
  const R = H - spY;
  const spH = Math.max(280, Math.min(Math.round((R - 154) * 0.6), R - 154 - 260));
  const xL = 170;
  const xR = W - 250;
  const ya = cen(0) - 2.5;
  const yb = cen(NW - 1) + 2.5;
  const X = useCallback((y: number) => xL + ((y - ya) / (yb - ya)) * (xR - xL), [xL, xR, ya, yb]);
  const bw = r1(Math.max(3, (X(5) - X(0)) * 0.7));
  const barB = 150;
  const barH = 46;
  const eraY = barB + 10;
  const axY = spY + spH;
  const dTop = axY + 38;
  const cT = dTop + 82;
  const cB = H - 34;
  const ticks = useMemo(() => Array.from({ length: 11 }, (_, k) => 1820 + k * 20), []);
  // On a narrower window the group buttons wrap; the detail chart moves down below them.
  const [shift, setShift] = useState(0);
  useLayoutEffect(() => {
    const c = chips.current?.getBoundingClientRect();
    const m = main.current?.getBoundingClientRect();
    if (c && m) setShift(Math.max(0, Math.ceil(c.bottom - m.top + 8 - cT)));
  }, [W, cT, lang]);

  useTipZone(svg, (mx, my, target) => {
    if (my >= barB - barH - 22 && my <= barB + 2 && mx >= xL - 6 && mx <= xR + 6) {
      const i = nearWin(X, mx);
      return { title: wlab(i), lines: [windowLine(i, lang, view.mix)] };
    }
    if (my >= eraY && my < spY && mx >= xL && mx <= xR) {
      const year = ya + ((mx - xL) / (xR - xL)) * (yb - ya);
      const e = [...ERAS].reverse().find((q) => q.start <= year) ?? ERAS[0];
      return e ? { title: localize(e.name, lang), lines: [e.end === undefined ? `${t(lang, "since")} ${e.start}` : `${e.start}–${e.end}`, untranslated(e.name, lang) && t(lang, "untr")].filter((l): l is string => !!l) } : null;
    }
    if (my >= spY && my <= axY) {
      const g = target.closest("[data-g]")?.getAttribute("data-g");
      if (!g) return null;
      return { title: localize(NOVUM_GROUPS.find((q) => q.id === g)!.label, lang), lines: mixLines(g, nearWin(X, mx), lang, view.mix) };
    }
    return null;
  });

  const pick = (s: Series, i: number, x: number, y: number) => setList(listOf(passing, s, gid, i, x, y, lang));
  const pickBand = (e: ReactMouseEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const [mx, my] = [e.clientX - r.left, e.clientY - r.top];
    const g = (e.target as Element).closest("[data-g]")?.getAttribute("data-g");
    if (!g || my < spY || my > axY) return;
    setList(listOf(passing, seriesOf(g, lang, view)[0]!, g, nearWin(X, mx), e.clientX, e.clientY, lang));
  };

  const sl = useMemo(() => streamLabels(X, spY, spH, 13, lang, view.mix), [X, spH, lang, view]);
  const outside = useMemo(() => spread(sl.outside.map((q) => ({ ...q, y: q.y0 })), 18, spY + 8, axY - 4), [sl, axY]);
  const info = SCREEN_INFO.river;

  return (
    <>
      <main id="main" className="screen rv" ref={main} tabIndex={-1} data-screen="river" style={{ minHeight: H + shift }}>
        <h1 className="vh">{info.name[lang]}</h1>
        <div className="rv-chart" inert={table || undefined}>
        <svg ref={svg} className="rv-svg" width={W} height={axY + 24} role="img" aria-label={`${info.name[lang]}: ${t(lang, "mixT2")}`} onClick={pickBand}>
          <Bars X={X} bottom={barB} height={barH} bw={bw} numbers="all" mix={view.mix} />
          {FIRST_CUT > 0 && (
            <g>
              <path d={`M${r1(X(cen(FIRST_CUT)) - bw / 2)} ${barB - barH - 15}v-5H${r1(X(cen(NW - 1)) + bw / 2)}v5`} fill="none" stroke="#e8edf2" strokeDasharray="1.5 2" />
              <text x={r1(X(cen(NW - 1)) + bw / 2 + 10)} y={barB - barH - 14} className="t12 i2">
                {t(lang, "cut")}
              </text>
            </g>
          )}
          {ERAS.map((e, i) => {
            const nx = ERAS[i + 1]?.start ?? null;
            if (nx !== null && nx <= ya) return null;
            const inR = e.start > ya;
            const x0 = inR ? X(e.start) : xL;
            const x1 = nx !== null ? Math.min(xR, X(nx)) : xR;
            const room = x1 - x0 - 12;
            const nm = localize(e.name, lang);
            const c = [nm, `${e.start}–${e.end ?? ""}`, String(e.start)].find((q) => textWidth(q, 12, "sans", 700) <= room);
            return (
              <g key={e.start}>
                {inR && <line x1={r1(x0)} x2={r1(x0)} y1={eraY} y2={spY} stroke="rgba(232,237,242,.3)" />}
                {c && (
                  <text x={r1(x0 + 6)} y={eraY + 15} className="t12 i1" fontWeight={700}>
                    {c}
                  </text>
                )}
              </g>
            );
          })}
          <Spectrum X={X} y0={spY} h={spH} mix={view.mix} />
          <Uncertain X={X} y0={spY} h={spH} fade mix={view.mix} />
          {ERAS.map((e) => (e.start > ya && e.start < yb ? <line key={`b${e.start}`} x1={r1(X(e.start))} x2={r1(X(e.start))} y1={spY} y2={axY} stroke="#121a23" strokeOpacity={0.5} strokeDasharray="3 3" pointerEvents="none" /> : null))}
          {sl.inside}
          {outside.map((q) => (
            <g key={q.g} pointerEvents="none">
              <line x1={r1(X(cen(NW - 1)) + 2)} y1={r1(q.y0)} x2={xR + 10} y2={r1(q.y - 4)} stroke="#8d9aa8" />
              <rect x={xR + 14} y={r1(q.y - 13)} width={10} height={10} fill={GROUP_INK[q.g]} />
              <text x={xR + 30} y={r1(q.y - 4)} className="t13 i1" fontWeight={700}>
                {q.name}
              </text>
            </g>
          ))}
          {(
            [
              [0, "0%"],
              [0.5, "50%"],
              [1, "100%"],
            ] as const
          ).map(([a, s]) => {
            const y = r1(spY + a * spH);
            return (
              <g key={s}>
                <line x1={xL - 5} x2={xL} y1={y} y2={y} stroke="rgba(232,237,242,.45)" />
                <text x={xL - 8} y={r1(y + (a === 0 ? 9 : a === 1 ? 0 : 4))} className="t12 n i3" textAnchor="end">
                  {s}
                </text>
              </g>
            );
          })}
          <line x1={xL} x2={xR} y1={axY + 0.5} y2={axY + 0.5} stroke="rgba(232,237,242,.45)" />
          {ticks.map((y) => {
            const x = r1(X(y));
            return (
              <g key={y}>
                <line x1={x} x2={x} y1={axY} y2={axY + 4} stroke="rgba(232,237,242,.45)" />
                <text x={x} y={axY + 17} className="t12 n i2" textAnchor="middle">
                  {y}
                </text>
              </g>
            );
          })}
        </svg>
        </div>
        <div className="rv-head" style={{ left: 24, top: 14, width: W - 600 }}>
          <div className="sec">{info.name[lang]}</div>
          <div className="sub">{t(lang, "riverSub")}</div>
          {view.works && <div className="sub">{t(lang, "rvFiltered")}</div>}
        </div>
        <div className="ctls rv-ctls" style={{ right: 24, top: 14 }}>
          <Count />
          <FiltersButton />
          <button type="button" className="pill" onClick={() => setTable(!table)}>
            {t(lang, table ? "chartView" : "dataTable")}
          </button>
        </div>
        <div className="rv-lbl" inert={table || undefined} style={{ left: 24, top: barB - barH, width: xL - 36 }}>
          <div className="sec">{t(lang, "perWindow")}</div>
          <div className="sub">{t(lang, "perWindowSub")}</div>
        </div>
        <div className="rv-lbl" inert={table || undefined} style={{ left: 24, top: spY, width: xL - 60 }}>
          <div className="sec">{t(lang, "mixT")}</div>
          <div className="sub">{t(lang, "mixT2")}</div>
        </div>
        <div className="rv-dhead" inert={table || undefined} style={{ left: 24, right: 24, top: dTop }}>
          <div className="drow">
            <span className="sec">{t(lang, "detT")}</span>
            <span className="sub">{t(lang, "detSub")}</span>
            <span className="sp" />
            <IntervalSwitch iv={iv} setIv={setIv} lang={lang} />
          </div>
          <div ref={chips} style={{ marginTop: 12 }}>
            <GroupChips gid={gid} />
          </div>
        </div>
        <div className="rv-detbox" inert={table || undefined} style={{ left: 0, top: cT - 16 + shift }}>
          <Detail gid={gid} X={X} xL={xL} xR={xR} width={W} height={cB - cT + 40} desk ticks={ticks} iv={iv} view={view} onPick={pick} />
        </div>
        {table && (
          <div className="tl-table" style={{ left: 24, top: barB - barH - 30, right: 24, bottom: 16 }}>
            <RiverTable gid={gid} lang={lang} passing={passing} view={view} onList={setList} />
          </div>
        )}
      </main>
      <Legend kind="river" />
    </>
  );
}

/** One column: beside the work panel, and on the phone. */
function Column({ width, setList }: { width: number; setList: OpenList }) {
  const { addr, passing, phone } = useApp();
  const lang = addr.lang;
  const gid = useOpenGroup();
  const view = useView();
  const [iv, setIv] = useState(true);
  const [table, setTable] = useState(false);
  const bars = useRef<SVGSVGElement>(null);
  const mixSvg = useRef<SVGSVGElement>(null);
  const W = width;
  const xL = 44;
  const xR = W - 12;
  const ya = cen(0) - 2.5;
  const yb = cen(NW - 1) + 2.5;
  const X = useCallback((y: number) => xL + ((y - ya) / (yb - ya)) * (xR - xL), [xL, xR, ya, yb]);
  const bw = r1(Math.max(2, (X(5) - X(0)) * 0.72));
  const tk = [1850, 1900, 1950, 2000];
  const spY = 8;
  const spH = 250;
  const sl = useMemo(() => streamLabels(X, spY, spH, 12, lang, view.mix), [X, lang, view]);
  const ser = useMemo(() => seriesOf(gid, lang, view), [gid, lang, view]);
  useTipZone(bars, (mx) => {
    if (mx < xL - 6 || mx > xR + 6) return null;
    const i = nearWin(X, mx);
    return { title: wlab(i), lines: [windowLine(i, lang, view.mix)] };
  });
  useTipZone(mixSvg, (mx, my, target) => {
    if (my > spY + spH) return null;
    const g = target.closest("[data-g]")?.getAttribute("data-g");
    if (!g) return null;
    return { title: localize(NOVUM_GROUPS.find((q) => q.id === g)!.label, lang), lines: mixLines(g, nearWin(X, mx), lang, view.mix) };
  });
  const pick = (s: Series, i: number, x: number, y: number) => setList(listOf(passing, s, gid, i, x, y, lang));
  const axis = (yy: number) =>
    tk.map((y) => (
      <text key={y} x={r1(X(y))} y={yy} className="t12 n i3" textAnchor="middle">
        {y}
      </text>
    ));
  const info = SCREEN_INFO.river;
  const sample = (ink: string, wd: number, dash: string) => (
    <svg width="22" height="10" aria-hidden="true">
      <line x1="0" x2="22" y1="5" y2="5" stroke={ink} strokeWidth={wd} strokeDasharray={dash || undefined} />
    </svg>
  );
  return (
    <>
      <ControlBar spoilers={false}>
        <button type="button" className="pill" onClick={() => setTable(!table)}>
          {t(lang, table ? "chartView" : "dataTable")}
        </button>
      </ControlBar>
      <main id="main" className={`screen rv-col${phone ? " ph" : ""}`} tabIndex={-1} data-screen="river">
        <div className="ph-intro">
          <h1 className="sec">{info.name[lang]}</h1>
          <div className="sub">{t(lang, "riverSub")}</div>
          {view.works && <div className="sub">{t(lang, "rvFiltered")}</div>}
        </div>
        {table ? (
          <div className="tl-table ph">
            <RiverTable gid={gid} lang={lang} passing={passing} view={view} onList={setList} />
          </div>
        ) : (
          <>
            <div className="pr">
              <div className="pr-l">
                <span className="sec">{t(lang, "perWindow")}</span>
                <span>{t(lang, "perWindowSub")}</span>
              </div>
              <svg ref={bars} width={W} height={62} role="img" aria-label={t(lang, "perWindow")}>
                <Bars X={X} bottom={56} height={38} bw={bw} numbers="ends" mix={view.mix} />
              </svg>
            </div>
            <div className="pr">
              <div className="pr-l">
                <span className="sec">{t(lang, "mixT")}</span>
                <span>{t(lang, "mixT2")}</span>
              </div>
              <svg
                ref={mixSvg}
                width={W}
                height={spY + spH + 24}
                role="img"
                aria-label={`${info.name[lang]}: ${t(lang, "mixT2")}`}
                onClick={(e) => {
                  const g = (e.target as Element).closest("[data-g]")?.getAttribute("data-g");
                  if (!g) return;
                  const r = mixSvg.current!.getBoundingClientRect();
                  setList(listOf(passing, seriesOf(g, lang, view)[0]!, g, nearWin(X, e.clientX - r.left), e.clientX, e.clientY, lang));
                }}
              >
                <Spectrum X={X} y0={spY} h={spH} mix={view.mix} />
                <Uncertain X={X} y0={spY} h={spH} fade mix={view.mix} />
                {sl.inside}
                {(
                  [
                    [0, "0%"],
                    [0.5, "50%"],
                    [1, "100%"],
                  ] as const
                ).map(([a, s]) => (
                  <text key={s} x={xL - 6} y={r1(spY + a * spH + (a === 0 ? 9 : a === 1 ? 0 : 4))} className="t12 n i3" textAnchor="end">
                    {s}
                  </text>
                ))}
                {axis(spY + spH + 18)}
              </svg>
            </div>
            <ul className="glist">
              {NOVUM_GROUPS.map((g) => (
                <li key={g.id}>
                  <i style={{ background: GROUP_INK[g.id] }} />
                  <Loc text={g.label} lang={lang} />
                </li>
              ))}
            </ul>
            <div className="pr">
              <div className="sec">{t(lang, "detT")}</div>
              <div className="sub">{t(lang, "detSub")}</div>
              <div style={{ marginTop: 10 }}>
                <IntervalSwitch iv={iv} setIv={setIv} lang={lang} />
              </div>
            </div>
            <div className="pr">
              <GroupChips gid={gid} />
            </div>
            <Detail gid={gid} X={X} xL={xL} xR={xR} width={W} height={230} desk={false} ticks={tk} iv={iv} view={view} onPick={pick} />
            <ul className="clist">
              <li>
                <span className="n">{t(lang, "lastFull", wlab(LAST_FULL))}</span>
              </li>
              {ser.map((q, k) => (
                <li key={q.key}>
                  {sample(q.ink, q.wd, q.dash)}
                  {k ? q.name : <b>{q.name}</b>}
                  {q.untr && <Untranslated lang={lang} />}
                  <span className="n">
                    {pct(q.v[LAST_FULL]!, lang)}
                    {k === 0 ? ` (${pct(q.lo[LAST_FULL]!, lang)}–${pct(q.hi[LAST_FULL]!, lang)})` : findingText(q.code, lang, view).short ? ` · ${findingText(q.code, lang, view).short}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
      <Legend kind="river" />
    </>
  );
}

/**
 * The room the screen has: the page's width without its scrollbar, less the work panel beside it,
 * as the stylesheet sets it (docs/visual-system.md, "Layout").
 */
export function useScreenWidth() {
  const { addr, phone, covered } = useApp();
  const [vw, setVw] = useState(() => document.documentElement.clientWidth);
  useEffect(() => {
    const measure = () => setVw(document.documentElement.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  const panel = addr.sel && !covered && !phone ? Math.min(1140, Math.max(760, window.innerWidth - 400)) : 0;
  return vw - panel;
}

export function River() {
  const { phone } = useApp();
  const w = useScreenWidth();
  // The list lives here, so a change of layout (the work panel opening) keeps it.
  const [list, setList] = useState<WorkListOpen | null>(null);
  const close = useCallback(() => setList(null), []);
  return (
    <>
      {phone || w < 900 ? <Column width={w} setList={setList} /> : <Desktop width={w} setList={setList} />}
      {list && <WorkList list={list} onClose={close} />}
    </>
  );
}
