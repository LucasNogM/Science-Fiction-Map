// The timeline on the desktop (docs/interface.md, "Timeline"), drawn as the approved template draws
// it: the works per year, which choose the range of years shown; the eras in the background; a lane
// per novum group (or region of tradition), every work a dot in a swarm; the novum mix as the floor;
// the axis with its compressed past and the events in a staircase below it. Beside the work panel
// it narrows: no floor, fewer labels.

import { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

import type { AppWork } from "../../data/app-data.ts";
import { authorLine, DATA, displayTitle, ERAS, RELATIONS, GROUP_INK, isOriginalTitle, WORK, WORKS } from "../../data/store.ts";
import { formatNumber, label, localize, t, untranslated, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { filtersActive, LEVELS, type ColourBy, type LevelId } from "../../state/address.ts";
import { FiltersButton, SpoilerSwitch } from "../../components/Controls.tsx";
import { useTipZone, type Tip } from "../../components/Tooltip.tsx";
import { axis, basis, fitTicks, FIRST, LAST, PROVISIONAL_FROM, r1, rangeTicks, swarm, textWidth, wrap, type SwarmItem, type Tick } from "./geometry.ts";
import { bandOf, bands, type Band } from "./bands.ts";
import { cen, mixOf, pct, WHOLE_MIX, wlab, type Mix } from "./mix.ts";
import { DataTable } from "./DataTable.tsx";

/** The events whose labels come first, the turning points most readers know. */
export const EVENT_PRIORITY = [
  "origin-of-species",
  "first-world-war",
  "atomic-bombings-hiroshima-nagasaki",
  "first-artificial-satellite",
  "october-revolution",
  "first-moon-landing",
  "fall-of-the-berlin-wall",
  "world-wide-web",
  "snowden-surveillance-disclosures",
  "chatgpt-release",
  "covid-19-pandemic",
  "nazi-seizure-of-power",
  "eniac-electronic-computer",
];
const priority = (id: string) => (EVENT_PRIORITY.indexOf(id) + 1) || 99;

const LEVEL_ORDER: Record<string, number> = { core: 0, relevant: 1, context: 2 };
/**
 * What leaves the row of controls, in order, as it folds: the count's second part, the Level
 * control, Reset selection, Show, the data table, and the view controls (Colour by, Spoilers,
 * Fold series). Beside the work panel the view controls go before Show and the table.
 */
type FoldItem = "count" | "level" | "reset" | "show" | "table" | "views";
const FOLD_WIDE: FoldItem[] = ["count", "level", "reset", "show", "table", "views"];
const FOLD_NARROW: FoldItem[] = ["count", "level", "reset", "views", "table", "show"];
const LAST_FOLD = FOLD_WIDE.length;
/** The least height of a lane; the lanes share the rest by their number of works. */
const LANE_MIN = 46;
const RADIUS = { wide: { core: 5.2, relevant: 3.5, context: 2.3 }, narrow: { core: 4, relevant: 2.7, context: 1.8 } };

type Item = SwarmItem & { w: AppWork; x: number; y: number };

export function relationTo(selected: AppWork | null) {
  const map = new Map<string, { type: string; evidence: string; strength: number; earlier: boolean }>();
  if (!selected) return map;
  const rel = RELATIONS.get(selected.id);
  for (const r of rel?.earlier ?? []) map.set(r.source, { type: r.type, evidence: r.evidence, strength: r.strength, earlier: true });
  for (const r of rel?.later ?? []) map.set(r.target, { type: r.type, evidence: r.evidence, strength: r.strength, earlier: false });
  return map;
}

/**
 * Series folded within the works shown: the first volume of each series with two or more stands for
 * the others, so a range of years that leaves out the first volume keeps the next one.
 */
function foldSeries(list: AppWork[]) {
  const first = new Map<string, AppWork>();
  const count = new Map<string, number>();
  for (const w of list) {
    if (!w.series) continue;
    count.set(w.series.id, (count.get(w.series.id) ?? 0) + 1);
    const f = first.get(w.series.id);
    if (!f || w.series.position < f.series!.position) first.set(w.series.id, w);
  }
  return { first, count };
}

/** "1 work" or "n works", in the reader's language. */
export const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));

/** The language tag of the title shown, when it is the original title in another script. */
export const shownLang = (w: AppWork, lang: Lang) => (isOriginalTitle(w, displayTitle(w, lang)) ? w.titleLang : undefined);

export function workTip(w: AppWork, lang: Lang, bandName: string, rel: ReturnType<typeof relationTo>, selectedId: string | null, folded: Map<string, number> | null, outside: boolean): Tip {
  const r = rel.get(w.id);
  const lines = [
    `${authorLine(w, lang)} · ${w.year}`,
    [label(lang, "level", w.level), bandName, w.provisional && t(lang, "prov")].filter(Boolean).join(" · "),
  ];
  const volumes = w.series ? (folded?.get(w.series.id) ?? 0) : 0;
  const series = w.series ? DATA.series[w.series.id] : undefined;
  if (volumes > 1 && series) lines.push(`${(lang === "en" ? undefined : series.title[lang]) ?? series.title.en ?? series.title.main}: ${t(lang, "seriesVolumes", volumes)}`);
  if (w.id === selectedId) lines.push(t(lang, "selected"));
  else if (r) lines.push(`${label(lang, "relationType", r.type)} · ${label(lang, "evidence", r.evidence)} · ${t(lang, r.earlier ? "earlierOne" : "laterOne")}`);
  if (outside) lines.push(t(lang, "outside"));
  return { title: displayTitle(w, lang), lines, lang: shownLang(w, lang) };
}

/** The frame of the chart: the label column, the axis ends, and the bands from top to bottom. */
function frame(AW: number, H: number, narrow: boolean, by: ColourBy) {
  const G = narrow ? 150 : 214;
  const NER = narrow ? 3 : 4;
  const ERH = 34;
  const cTop = 136;
  const evTop = H - NER * ERH - 8;
  const axY = evTop - 26;
  // The novum mix is 108 px tall where the lanes leave room for it, never under 36.
  const room = axY - 18 - (cTop + 36) - LANE_MIN * 7;
  const spH = narrow || by === "tradition" ? 0 : Math.min(108, Math.max(36, room));
  const spY = axY - 8 - spH;
  return {
    G,
    xL: G + 12,
    xR: AW - (narrow ? 24 : 40),
    pre: narrow ? 64 : 124,
    ovB: 60,
    ctlY: 94,
    cTop,
    lTop: cTop + 36,
    lBot: spH ? spY - 10 : axY - 10,
    NER,
    ERH,
    evTop,
    axY,
    spH,
    spY,
  };
}

/** A title in another script carries its language, so the page's `:lang()` rules give it its font. */
const titleSpan = (title: string, tag: string | undefined) => (tag ? <tspan lang={tag}>{title}</tspan> : title);

/** The mark of a name still in English on the Portuguese page, as `Untranslated` draws it in HTML; `y` is the text's baseline. */
function enMark(key: string, x: number, y: number, lang: Lang) {
  return (
    <g key={key} data-tip={t(lang, "untr")}>
      <rect x={r1(x)} y={r1(y - 11)} width={21} height={14} fill="none" stroke="#b3bfcb" pointerEvents="all" />
      <text x={r1(x + 10.5)} y={r1(y)} className="t12 n i3" textAnchor="middle">
        EN
      </text>
    </g>
  );
}


export function TimelineDesktop({ width: AW, height: H, narrow }: { width: number; height: number; narrow: boolean }) {
  const { addr, go, href, selected, passing } = useApp();
  const lang = addr.lang;
  const by = addr.by;
  // The address is parsed anew on every change; the range keeps its identity while its years stay.
  const y0 = addr.filters.y?.[0] ?? null;
  const y1 = addr.filters.y?.[1] ?? null;
  const range = useMemo<[number, number] | null>(() => (y0 === null || y1 === null ? null : [y0, y1]), [y0, y1]);
  const [onlyPassing, setOnlyPassing] = useState(false);
  const [fold, setFold] = useState(false);
  const [table, setTable] = useState(false);
  const [brush, setBrush] = useState<[number, number] | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const hover = useRef<SVGCircleElement>(null);

  const { G, xL, xR, pre, ovB, ctlY, cTop, lTop, lBot, axY, spH, spY } = frame(AW, H, narrow, by);

  const ov = useMemo(() => axis(xL, xR, pre), [xL, xR, pre]);
  const allLanes = useMemo(() => bands(by, lang), [by, lang]);
  const rel = useMemo(() => relationTo(selected), [selected]);
  const passingIds = useMemo(() => new Set(passing.map((w) => w.id)), [passing]);

  // The works on the chart: those of the range of years, only those that pass the filters when
  // asked (otherwise the others are dimmed), and one mark per series when the series are folded.
  // The selection changes the list only when the series are folded, so choosing another work does
  // not swarm the chart again.
  const selKey = fold ? (selected?.id ?? null) : null;
  // Only the filtered works shown: the selection stays among them, so that its relations are drawn.
  const keepSel = onlyPassing ? (selected?.id ?? null) : null;
  const inRange = useMemo(() => WORKS.filter((w) => !range || (w.year >= range[0] && w.year <= range[1])), [range]);
  // Whether the filters leave out any work of these years: without that the switch has nothing to do.
  const filtering = useMemo(() => inRange.some((w) => !passingIds.has(w.id)), [inRange, passingIds]);
  // The filters change the works drawn only when only the filtered ones show; otherwise the swarm stays.
  const passingWhenOnly = onlyPassing ? passingIds : null;
  const { visible, folded, span } = useMemo(() => {
    let list = inRange;
    // Only the filtered works: the chart closes on their years, as a range of years does.
    let span: [number, number] | null = null;
    if (onlyPassing) {
      list = list.filter((w) => passingWhenOnly!.has(w.id) || w.id === keepSel);
      if (list.length) span = [Math.min(...list.map((w) => w.year)), Math.max(...list.map((w) => w.year))];
    }
    if (!fold) return { visible: list, folded: null, span };
    const s = foldSeries(list);
    return { visible: list.filter((w) => !w.series || (s.count.get(w.series.id) ?? 0) < 2 || s.first.get(w.series.id) === w || w.id === selKey), folded: s.count, span };
  }, [inRange, selKey, onlyPassing, fold, passingWhenOnly, keepSel]);
  // The years the chart shows: those of the filtered works when only they show, else the range chosen.
  const view = span ?? range;
  const fx = useMemo(() => axis(xL, xR, pre, view), [xL, xR, pre, view]);
  // The lanes: all of them, or only those that hold a filtered work.
  const laneList = useMemo(() => (span ? allLanes.filter((b) => visible.some((w) => bandOf(w, by) === b.id)) : allLanes), [allLanes, span, visible, by]);
  const laneIds = useMemo(() => laneList.map((b) => b.id), [laneList]);
  // Showing only the filtered works ends when no filter leaves a work out.
  useEffect(() => {
    if (!filtering) setOnlyPassing(false);
  }, [filtering]);

  // Lanes, as tall as their share of the works, and the works swarmed in them.
  const layout = useMemo(() => {
    const counts = new Map<string, number>();
    for (const w of visible) counts.set(bandOf(w, by), (counts.get(bandOf(w, by)) ?? 0) + 1);
    const minH = LANE_MIN;
    const extra = Math.max(0, lBot - lTop - minH * laneIds.length);
    const lanes = new Map<string, { y0: number; h: number; c: number }>();
    let yy = lTop;
    for (const id of laneIds) {
      const h = minH + (visible.length ? (extra * (counts.get(id) ?? 0)) / visible.length : extra / laneIds.length);
      lanes.set(id, { y0: yy, h, c: yy + h / 2 });
      yy += h;
    }
    const R = narrow ? RADIUS.narrow : RADIUS.wide;
    const items: Item[] = visible.map((w) => {
      const lane = lanes.get(bandOf(w, by))!;
      return { key: w.id, w, t: fx.x(w.year), c: lane.c, hw: lane.h / 2 - 3, r: R[w.level as LevelId] ?? R.context, x: 0, y: 0 };
    });
    items.sort((a, b) => (LEVEL_ORDER[a.w.level] ?? 3) - (LEVEL_ORDER[b.w.level] ?? 3) || a.w.year - b.w.year || a.key.localeCompare(b.key));
    swarm(items, 1.1);
    for (const it of items) {
      it.x = it.t;
      it.y = it.c + it.o!;
    }
    return { lanes, items, counts, byId: new Map(items.map((it) => [it.w.id, it])) };
  }, [visible, by, laneIds, narrow, lBot, lTop, fx]);

  // Works per year, over the whole span, for the overview and the brush.
  const perYear = useMemo(() => {
    const yc = new Map<number, number>();
    for (const w of WORKS) yc.set(w.year, (yc.get(w.year) ?? 0) + 1);
    return { yc, max: Math.max(...yc.values()) };
  }, []);

  // --- Tooltips and clicks ----------------------------------------------------------------------
  const nearWork = (mx: number, my: number, lim: number) => {
    let best: Item | null = null;
    let bd = Infinity;
    for (const it of layout.items) {
      const d = (it.x - mx) ** 2 + (it.y - my) ** 2;
      if (d < bd) [bd, best] = [d, it];
    }
    return best && bd <= Math.max(lim * lim, (best.r + 4) ** 2) ? best : null;
  };
  const setHover = (it: Item | null) => {
    const c = hover.current;
    if (!c) return;
    c.setAttribute("cx", String(it ? r1(it.x) : 0));
    c.setAttribute("cy", String(it ? r1(it.y) : 0));
    c.setAttribute("r", String(it ? r1(it.r + 3.5) : 0));
  };
  // The novum mix: of the filtered works when only they show, of the whole corpus otherwise.
  const mix = useMemo(() => (span ? mixOf(passing) : WHOLE_MIX), [span, passing]);

  useTipZone(
    svg,
    (mx, my, target) => {
      setHover(null);
      if (my >= ovB - 44 && my <= ovB + 6 && mx >= xL - 4 && mx <= xR + 4) {
        let year: number | null = null;
        let bd = 5;
        for (const [y] of perYear.yc) {
          const d = Math.abs(ov.x(y) - mx);
          if (d < bd) [bd, year] = [d, y];
        }
        return year === null ? null : { title: String(year), lines: [nWorks(perYear.yc.get(year)!, lang) + (year >= PROVISIONAL_FROM ? ` · ${t(lang, "prov")}` : "")] };
      }
      if (my >= cTop && my < lTop && mx >= xL - 6) {
        const year = fx.year(mx);
        const era = [...ERAS].reverse().find((e) => e.start <= year) ?? ERAS[0];
        return era ? { title: localize(era.name, lang), lines: [era.end === undefined ? `${t(lang, "since")} ${era.start}` : `${era.start}–${era.end}`, untranslated(era.name, lang) && t(lang, "untr")].filter((l): l is string => !!l) } : null;
      }
      if (my >= lTop && my <= lBot && mx >= xL - 8) {
        const it = nearWork(mx, my, 7);
        if (!it) return null;
        setHover(it);
        return workTip(it.w, lang, allLanes.find((b) => b.id === bandOf(it.w, by))?.name ?? "", rel, selected?.id ?? null, folded, !passingIds.has(it.w.id));
      }
      if (spH && my >= spY - 2 && my <= spY + spH + 2) {
        const g = target.closest("[data-g]")?.getAttribute("data-g");
        if (!g) return null;
        let i = 0;
        mix.windows.forEach((_, j) => {
          if (Math.abs(fx.x(cen(j)) - mx) < Math.abs(fx.x(cen(i)) - mx)) i = j;
        });
        const m = mix.bands.find((q) => q.g === g)!;
        const v = mix.groups[g]![i]!;
        const wn = mix.windows[i]!;
        const band = allLanes.find((b) => b.id === g);
        return {
          title: band?.name ?? g,
          lines: [
            // A window with no work has no mix.
            wn[2] ? `${wlab(i)}: ${t(lang, "ofMix", pct(m.hi[i]! - m.lo[i]!, lang))}` : `${wlab(i)}: –`,
            ...(wn[2] ? [`${t(lang, "carry", pct(v[0], lang))} (${t(lang, "ciRange", pct(v[1], lang), pct(v[2], lang))})`] : []),
            [nWorks(wn[2], lang), wn[4] && t(lang, "thin"), wn[3] && t(lang, "cut")].filter(Boolean).join(" · "),
            ...(band?.untr ? [t(lang, "untr")] : []),
          ],
        };
      }
      if (my >= axY - 8 && my <= axY + 10) {
        let ev: (typeof DATA.events)[number] | null = null;
        let bd = 5;
        for (const e of DATA.events) {
          const d = Math.abs(fx.x(e.year) - mx);
          if (d < bd && e.year >= (view?.[0] ?? FIRST) && e.year <= (view?.[1] ?? LAST)) [bd, ev] = [d, e];
        }
        return ev ? { title: localize(ev.label, lang), lines: [String(ev.year), untranslated(ev.label, lang) ? t(lang, "untr") : ""].filter(Boolean) } : null;
      }
      return null;
    },
    () => setHover(null),
  );

  // --- The brush on the works per year: drag a range, move it, resize it; double-click to clear --
  const drag = useRef<{ mode: "new" | "move" | "start" | "end"; x0: number; from: number; to: number } | null>(null);
  const local = (e: ReactPointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const shown = brush ?? range;
  // A drag that ends over the lanes is still a drag: the click that follows it selects nothing.
  const dragged = useRef(false);
  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    dragged.current = false;
    if (e.button !== 0) return;
    const [mx, my] = local(e);
    if (!(my >= ovB - 46 && my <= ovB + 12 && mx >= xL - 8 && mx <= xR + 8)) return;
    const [a, b] = range ? [ov.x(range[0]), ov.x(range[1] + 1)] : [xL, xR];
    const mode = Math.abs(mx - a) <= 7 ? "start" : Math.abs(mx - b) <= 7 ? "end" : range && mx > a && mx < b ? "move" : "new";
    drag.current = { mode, x0: mx, from: range?.[0] ?? FIRST, to: range?.[1] ?? LAST };
    svg.current!.setPointerCapture(e.pointerId);
    e.preventDefault();
  };
  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (!d) return;
    const [mx] = local(e);
    const clamp = (y: number) => Math.min(LAST, Math.max(FIRST, y));
    if (d.mode === "new") {
      if (Math.abs(mx - d.x0) < 3) return;
      const [p, q] = [ov.year(Math.min(d.x0, mx)), ov.year(Math.max(d.x0, mx))];
      setBrush([p, Math.max(p, q)]);
    } else if (d.mode === "move") {
      const shift = ov.year(ov.x(d.from) + (mx - d.x0)) - d.from;
      const span = d.to - d.from;
      const from = clamp(Math.min(d.from + shift, LAST - span));
      setBrush([from, from + span]);
    } else if (d.mode === "start") setBrush([Math.min(clamp(ov.year(mx)), d.to), d.to]);
    else setBrush([d.from, Math.max(d.from, clamp(ov.year(mx) - 1))]);
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !brush) return setBrush(null);
    dragged.current = true;
    const y: [number, number] | null = brush[0] <= FIRST && brush[1] >= LAST ? null : brush;
    setBrush(null);
    go({ filters: { ...addr.filters, y } }, { replace: true });
  };
  // A drag the browser takes over (a scroll, a lost capture) leaves the range as it was.
  const onPointerCancel = () => {
    drag.current = null;
    setBrush(null);
  };
  const onDoubleClick = (e: ReactMouseEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const my = e.clientY - r.top;
    if (my >= ovB - 46 && my <= ovB + 12 && range) go({ filters: { ...addr.filters, y: null } }, { replace: true });
  };
  const onClick = (e: ReactMouseEvent<SVGSVGElement>) => {
    if (dragged.current) return;
    const r = svg.current!.getBoundingClientRect();
    const [mx, my] = [e.clientX - r.left, e.clientY - r.top];
    if (my < lTop || my > lBot) return;
    const it = nearWork(mx, my, 7);
    if (it) go({ sel: it.w.id });
  };

  // --- Drawing -------------------------------------------------------------------------------------
  // The works per year redraw while the reader drags a range; the rest of the chart only when what it
  // shows changes.
  const yearLines = useMemo(
    () =>
      [...perYear.yc].map(([y, n]) => {
        const x = r1(ov.x(y));
        return <line key={y} x1={x} x2={x} y1={ovB} y2={r1(ovB - Math.max(2, (n / perYear.max) * 38))} stroke="#e8edf2" strokeWidth={1.2} strokeDasharray={y >= PROVISIONAL_FROM ? "2 1.5" : undefined} />;
      }),
    [ov, perYear],
  );
  const drawing = useMemo(
    () => drawChart({ lang, narrow, AW, H, by, fx, range: view, laneList, layout, mix, filtered: !!span, whole: !span && filtersActive(addr.filters) > 0, rel, selected, passingIds, table }),
    [lang, narrow, AW, H, by, fx, view, laneList, layout, mix, span, addr.filters, rel, selected, passingIds, table],
  );
  const tableWorks = useMemo(() => (table ? visible.filter((w) => passingIds.has(w.id)) : []), [table, visible, passingIds]);
  const bandName = useCallback((w: AppWork) => allLanes.find((b) => b.id === bandOf(w, by))?.name ?? "", [allLanes, by]);
  const selHref = useCallback((id: string) => href({ sel: id }), [href]);
  const allYears = () => go({ filters: { ...addr.filters, y: null } }, { replace: true });

  // The chosen years, at the ends of the range; a range too narrow for both inside its handles has
  // them outside, one on each side. Each is the left edge of its label.
  const rangeLabels = (s: [number, number]): [number, number][] => {
    const w0 = textWidth("0000", 12, "num");
    const x0 = ov.x(s[0]);
    const x1 = ov.x(s[1] + 1);
    if (s[0] === s[1]) return [[s[0], x0]];
    let a = x0;
    let b = x1 - w0;
    if (b < a + w0 + 6) {
      a = Math.max(16, x0 - w0 - 6);
      b = Math.max(a + w0 + 6, Math.min(AW - w0 - 4, x1 + 6));
    }
    return [
      [s[0], a],
      [s[1], b],
    ];
  };

  // Works per year, with the provisional years hatched and the brush.
  const strip = (
    <g>
      <rect x={r1(ov.x(PROVISIONAL_FROM) - 2)} y={ovB - 40} width={r1(xR - ov.x(PROVISIONAL_FROM) + 2)} height={40} fill="url(#hatch)" opacity={0.45} />
      <text x={xR - 8} y={ovB - 45} className="t12 i3" textAnchor="end">
        {t(lang, "prov")}
      </text>
      {yearLines}
      <line x1={xL} x2={xR} y1={ovB + 0.5} y2={ovB + 0.5} stroke="rgba(232,237,242,.3)" />
      {shown && <rect x={r1(ov.x(shown[0]))} y={ovB - 42} width={r1(Math.max(2, ov.x(shown[1] + 1) - ov.x(shown[0])))} height={46} fill="rgba(236,227,208,.1)" stroke="#ece3d0" strokeWidth={1} />}
      {[shown ? ov.x(shown[0]) : ov.x(FIRST), shown ? ov.x(shown[1] + 1) : ov.x(LAST + 1)].map((x, i) => (
        <g key={i}>
          <line x1={r1(x)} x2={r1(x)} y1={ovB - 42} y2={ovB + 4} stroke="#e8edf2" strokeDasharray="2 2" />
          <circle cx={r1(x)} cy={ovB + 7} r={3.5} fill="#121a23" stroke="#e8edf2" />
        </g>
      ))}
      {shown
        ? rangeLabels(shown).map(([y, x]) => (
            <text key={y} x={r1(x)} y={ovB + 21} className="t12 n i1">
              {y}
            </text>
          ))
        : fitTicks([[FIRST, "start"], [1800, "middle"], [1900, "middle"], [2000, "middle"], [LAST, "end"]], ov.x).map(([y, anchor]) => (
            <text key={y} x={r1(ov.x(y))} y={ovB + 21} className={`t12 n ${y === FIRST || y === LAST ? "i1" : "i3"}`} textAnchor={anchor}>
              {y}
            </text>
          ))}
    </g>
  );

  return (
    <>
      <svg
        ref={svg}
        className="tl-svg"
        width={AW}
        height={H}
        role="img"
        aria-label={t(lang, "tlLabel", formatNumber(passing.length, lang), formatNumber(WORKS.length, lang))}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onLostPointerCapture={() => drag.current && onPointerCancel()}
        onDoubleClick={onDoubleClick}
        onClick={onClick}
      >
        <defs>
          <clipPath id="tl-clip">
            <rect x={xL} y={0} width={xR - xL} height={H} />
          </clipPath>
          <clipPath id="tl-clip-works">
            <rect x={xL - 12} y={lTop - 2} width={AW - xL + 12} height={lBot - lTop + 4} />
          </clipPath>
        </defs>
        {strip}
        {drawing.svgParts}
        {drawing.labels}
        {!table && (
          <g clipPath="url(#tl-clip-works)">
            {drawing.marks}
            {drawing.sel_}
          </g>
        )}
        <circle ref={hover} cx={0} cy={0} r={0} fill="none" stroke="#e8edf2" strokeWidth={1.6} pointerEvents="none" />
      </svg>
      <div className="tl-head" style={{ left: 24, top: 14, width: G - 20 }}>
        <div className="sec">{t(lang, "perYear")}</div>
        {!(narrow && range) && <div className="sub">{t(lang, narrow ? "perYearSubShort" : range ? "perYearZoom" : "perYearSub")}</div>}
        {range && (
          <button type="button" className="pill sm" onClick={allYears}>
            {t(lang, "allYears")}
          </button>
        )}
      </div>
      <Controls width={AW} narrow={narrow} top={ctlY} right={AW - xR} onlyPassing={onlyPassing} setOnlyPassing={setOnlyPassing} filtering={filtering} fold={fold} setFold={setFold} table={table} setTable={setTable} />
      {table && (
        <div className="tl-table" style={{ left: xL - 12, top: cTop, width: AW - xL - 12, height: lBot - cTop }}>
          <DataTable works={tableWorks} lang={lang} bandName={bandName} href={selHref} range={view} mix={mix} />
        </div>
      )}
    </>
  );
}

type Layout = { lanes: Map<string, { y0: number; h: number; c: number }>; items: Item[]; counts: Map<string, number>; byId: Map<string, Item> };
type DrawInput = {
  lang: Lang;
  narrow: boolean;
  AW: number;
  H: number;
  by: ColourBy;
  fx: ReturnType<typeof axis>;
  range: [number, number] | null;
  laneList: Band[];
  layout: Layout;
  mix: Mix;
  /** Whether only the filtered works show, and the mix is theirs. */
  filtered: boolean;
  /** Whether a filter is on while all works show: the mix is then the whole corpus's. */
  whole: boolean;
  rel: ReturnType<typeof relationTo>;
  selected: AppWork | null;
  passingIds: Set<string>;
  table: boolean;
};

/** Everything but the works per year: eras, lanes, the mix, the axis, the events, the works and the selection. */
function drawChart({ lang, narrow, AW, H, by, fx, range, laneList, layout, mix, filtered, whole, rel, selected, passingIds, table }: DrawInput) {
  const { G, xL, xR, pre, cTop, lTop, lBot, NER, ERH, evTop, axY, spH, spY } = frame(AW, H, narrow, by);
  const svgParts: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const tick = (key: string, x: number, y1: number, y2: number, stroke = "rgba(232,237,242,.45)") => <line key={key} x1={x} x2={x} y1={y1} y2={y2} stroke={stroke} />;
  const sel = selected ? layout.byId.get(selected.id) : undefined;
  const lit = (w: AppWork) => passingIds.has(w.id) && (!selected || w.id === selected.id || rel.has(w.id));

  // Eras: background columns and their headers.
  const xMin = xL - 6;
  const xMax = xR + (narrow ? 16 : 28);
  ERAS.forEach((e, i) => {
    const next = ERAS[i + 1];
    const x0 = Math.max(xMin, i ? fx.x(e.start) : xMin);
    const x1 = Math.min(xMax, next ? fx.x(next.start) : xMax);
    if (x1 - x0 < 1) return;
    if (i % 2) svgParts.push(<rect key={`era${i}`} x={r1(x0)} y={cTop} width={r1(x1 - x0)} height={axY - cTop} fill="rgba(232,237,242,.035)" />);
    if (i && x0 > xMin) svgParts.push(<line key={`eral${i}`} x1={r1(x0)} x2={r1(x0)} y1={cTop} y2={axY} stroke="rgba(232,237,242,.16)" strokeDasharray="2 3" />);
    const mx = x1 - x0 - 10;
    const nm = localize(e.name, lang);
    const yrs = e.end === undefined ? `${t(lang, "since")} ${e.start}` : `${e.start}–${e.end}`;
    let lines: [string, boolean][] = [];
    if (textWidth(nm, 12, "sans", 700) <= mx) lines = [[nm, true], [yrs, false]];
    else {
      const wl = wrap(nm, mx, 12, "sans", 700);
      if (wl.length <= 2 && wl.every((q) => textWidth(q, 12, "sans", 700) <= mx)) lines = wl.map((q) => [q, true]);
      else if (textWidth(yrs, 12, "num") <= mx) lines = [[yrs, false]];
      else if (textWidth(String(e.start), 12, "num") <= mx) lines = [[String(e.start), false]];
    }
    lines.forEach(([q, bold], k) =>
      svgParts.push(
        <text key={`eran${i}-${k}`} x={r1(x0 + 5)} y={cTop + 14 + k * 15} className={`t12 ${bold ? "i1" : "n i3"}`} fontWeight={bold ? 700 : undefined}>
          {q}
        </text>,
      ),
    );
  });

  // Lanes, one per band, with their names in the column on the left.
  svgParts.push(<line key="lt" x1={16} x2={xR} y1={lTop} y2={lTop} stroke="rgba(232,237,242,.12)" />, <line key="lb" x1={16} x2={xR} y1={lBot} y2={lBot} stroke="rgba(232,237,242,.12)" />);
  laneList.forEach((b, i) => {
    const ln = layout.lanes.get(b.id)!;
    const z = narrow ? 13 : 14;
    const ls = wrap(b.name, G - 50, z, "sans", 700).slice(0, 3);
    if (i) svgParts.push(<line key={`lane${i}`} x1={16} x2={xR} y1={r1(ln.y0)} y2={r1(ln.y0)} stroke="rgba(232,237,242,.12)" />);
    labels.push(<rect key={`lr${i}`} x={24} y={r1(ln.y0 + 10)} width={11} height={11} fill={b.ink} />);
    ls.forEach((q, j) =>
      labels.push(
        <text key={`ll${i}-${j}`} x={44} y={r1(ln.y0 + 20 + j * 16)} className={`${narrow ? "t13" : "t14"} i1`} fontWeight={700}>
          {q}
        </text>,
      ),
    );
    if (b.untr) labels.push(enMark(`lu${i}`, 44 + textWidth(ls.at(-1) ?? "", z, "sans", 700) + 6, ln.y0 + 20 + (ls.length - 1) * 16, lang));
    if (22 + ls.length * 16 < ln.h - 2)
      labels.push(
        <text key={`lc${i}`} x={44} y={r1(ln.y0 + 21 + ls.length * 16)} className="t12 i3">
          {nWorks(layout.counts.get(b.id) ?? 0, lang)}
        </text>,
      );
  });

  // The novum mix as the floor, with its uncertainty marks.
  if (spH) {
    const xs = mix.windows.map((_, i) => fx.x(cen(i)));
    svgParts.push(
      <g key="mix" clipPath="url(#tl-clip)">
        {mix.bands.map((m) => {
          const up = xs.map((x, i): [number, number] => [x, spY + m.lo[i]! * spH]);
          const dn = xs.map((x, i): [number, number] => [x, spY + m.hi[i]! * spH]).reverse();
          return <path key={m.g} data-g={m.g} d={`${basis(up, true)}${basis(dn, false)}Z`} fill={GROUP_INK[m.g]} stroke={GROUP_INK[m.g]} strokeWidth={0.5} />;
        })}
        {mix.windows.map((w, i) => {
          if (!w[4]) return null;
          const a = Math.max(xs[0]!, fx.x(cen(i) - 2.5));
          const b = Math.min(xs[xs.length - 1]!, fx.x(cen(i) + 2.5));
          if (b <= a) return null;
          // A window with no work has no mix: it is covered, not split evenly.
          return (
            <g key={i} pointerEvents="none">
              {!w[2] && <rect x={r1(a)} y={r1(spY)} width={r1(b - a)} height={spH} fill="#121a23" />}
              <rect x={r1(a)} y={r1(spY)} width={r1(b - a)} height={spH} fill="url(#hatch)" />
            </g>
          );
        })}
        {(() => {
          const firstCut = mix.windows.findIndex((w) => w[3]);
          if (firstCut <= 0) return null;
          const xc = fx.x((cen(firstCut - 1) + cen(firstCut)) / 2);
          const xN = xs[xs.length - 1]!;
          return (
            <>
              <rect x={r1(xc)} y={r1(spY)} width={r1(Math.max(0, xN - xc))} height={spH} fill="#121a23" fillOpacity={0.4} pointerEvents="none" />
              <line x1={r1(xc)} x2={r1(xc)} y1={r1(spY - 4)} y2={r1(spY + spH + 4)} stroke="#e8edf2" strokeWidth={1.5} strokeDasharray="1 3" strokeLinecap="round" />
            </>
          );
        })()}
      </g>,
    );
    labels.push(
      <text key="mixl" x={24} y={spY + 9} className="t13 i1" fontWeight={700}>
        {t(lang, "mix")}
      </text>,
      <text key="mixs" x={24} y={spY + 24} className="t12 i3">
        {t(lang, filtered ? "mixSubF" : whole ? "mixSubW" : "mixSub")}
      </text>,
    );
  }

  // The axis, with the break of the compressed past where the axis spans it.
  const compressed = !range || (range[0] < 1800 && range[1] >= 1800);
  const xb = fx.x(1000);
  if (compressed && xb > xL + 8 && xb < xR - 8) {
    svgParts.push(
      <line key="ax1" x1={xL} x2={r1(Math.max(xL, xb - 7))} y1={axY + 0.5} y2={axY + 0.5} stroke="rgba(232,237,242,.45)" />,
      <line key="ax2" x1={r1(Math.min(xR, xb + 7))} x2={xR} y1={axY + 0.5} y2={axY + 0.5} stroke="rgba(232,237,242,.45)" />,
      <path key="axb" d={`M${r1(xb - 6)} ${axY + 5}l5 -9M${r1(xb + 1)} ${axY + 5}l5 -9`} stroke="#8d9aa8" fill="none" />,
    );
  } else svgParts.push(<line key="ax" x1={xL} x2={xR} y1={axY + 0.5} y2={axY + 0.5} stroke="rgba(232,237,242,.45)" />);
  let ticks: Tick[];
  if (range) ticks = rangeTicks(range, xR - xL);
  else {
    ticks = [[FIRST, "start"]];
    if (!narrow) ticks.push([1600, "middle"]);
    for (let y = 1800; y <= LAST; y += narrow ? 50 : 25) ticks.push([y, y === LAST ? "end" : "middle"]);
    if (narrow) ticks.push([LAST, "end"]);
  }
  ticks.forEach(([y]) => svgParts.push(tick(`tk${y}`, r1(fx.x(y)), axY, axY + 4)));
  fitTicks(ticks, fx.x).forEach(([y, anchor]) =>
    svgParts.push(
      <text key={`tl${y}`} x={r1(fx.x(y))} y={axY + 16} className="t12 n i2" textAnchor={anchor}>
        {y}
      </text>,
    ),
  );

  // Events: ticks on the axis, labels in a staircase below it, the turning points first.
  const inRange = (y: number) => y >= (range?.[0] ?? FIRST) && y <= (range?.[1] ?? LAST);
  const events = DATA.events.filter((e) => inRange(e.year));
  events.forEach((e) => svgParts.push(tick(`ev${e.id}`, r1(fx.x(e.year)), axY + 1, axY + 6, "#8d9aa8")));
  const rows: [number, number][][] = Array.from({ length: NER }, () => []);
  const free = (r: number, a: number, b: number) => rows[r]!.every((q) => b + 8 < q[0] || a - 8 > q[1]);
  if (compressed) {
    const cap = wrap(t(lang, "compressed"), Math.max(pre + 4, 92), 12);
    const capW = Math.max(...cap.map((l) => textWidth(l, 12)));
    cap.forEach((l, k) =>
      svgParts.push(
        <text key={`cap${k}`} x={xL} y={evTop + 11 + k * 14} className="t12 i3" fontStyle="italic">
          {l}
        </text>,
      ),
    );
    rows[0]!.push([xL, xL + capW]);
    if (cap.length > 2) rows[1]!.push([xL, xL + capW]);
  }
  labels.push(
    <text key="evl" x={24} y={evTop + 11} className="t13 i1" fontWeight={700}>
      {t(lang, "events")}
    </text>,
  );
  // Over the whole span the turning points are named, as in the template; within a range, every
  // event that finds room. A named event has a dot on the axis; the others only a tick.
  const ordered = events.filter((e) => range || priority(e.id) < 99).sort((a, b) => priority(a.id) - priority(b.id) || a.year - b.year);
  let untrEvents = false;
  for (const e of ordered) {
    const x = Math.round(fx.x(e.year));
    const text = `${e.year} ${localize(e.label, lang)}`;
    let ln = wrap(text, narrow ? 150 : 180, 12);
    if (ln.length > 2) ln = wrap(text, narrow ? 190 : 236, 12);
    if (ln.length > 2) continue;
    const wd = Math.max(...ln.map((l) => textWidth(l, 12))) + 10;
    let placed = false;
    for (let r = NER - 1; r >= 0 && !placed; r--)
      for (const sd of [1, -1]) {
        const a = sd > 0 ? x - 1 : x + 1 - wd;
        const b = sd > 0 ? x - 1 + wd : x + 1;
        if (a < xL - 4 || b > AW - 8 || !free(r, a, b)) continue;
        let ok = true;
        for (let rr = 0; rr < r; rr++) if (!free(rr, x - 1, x + 1)) ok = false;
        if (!ok) continue;
        rows[r]!.push([a, b]);
        for (let rr = 0; rr < r; rr++) rows[rr]!.push([x - 2, x + 2]);
        const ry = evTop + r * ERH;
        const tx = sd > 0 ? x + 5 : x - 5;
        svgParts.push(
          <g key={`evt${e.id}`}>
            <line x1={x} x2={x} y1={axY + 21} y2={ry + ln.length * 14 + 1} stroke="#8d9aa8" strokeDasharray="1.5 2" />
            <text className="t12 i2" textAnchor={sd > 0 ? "start" : "end"}>
              {ln.map((l, k) => (
                <tspan key={k} x={tx} y={ry + 11 + k * 14}>
                  {k ? (
                    l
                  ) : (
                    <>
                      <tspan className="n" fill="#e8edf2" fontWeight={700}>
                        {l.slice(0, String(e.year).length)}
                      </tspan>
                      {l.slice(String(e.year).length)}
                    </>
                  )}
                </tspan>
              ))}
            </text>
          </g>,
          <circle key={`evd${e.id}`} cx={x} cy={axY + 0.5} r={priority(e.id) < 99 ? 3 : 2.4} fill="#121a23" stroke="#e8edf2" />,
        );
        untrEvents ||= untranslated(e.label, lang);
        placed = true;
        break;
      }
  }
  if (untrEvents) labels.push(enMark("evu", 24 + textWidth(t(lang, "events"), 13, "sans", 700) + 6, evTop + 11, lang));

  // The works, then the selection: arcs, rings and labels placed without collisions.
  const inks = new Map(laneList.map((b) => [b.id, b.ink]));
  // Hidden behind the data table, the works are not drawn.
  const marks = table ? [] : [...layout.items].reverse().map((o) => {
    const w = o.w;
    const ink = inks.get(bandOf(w, by)) ?? "#b3bfcb";
    const on = lit(w);
    if (w.provisional) return <circle key={w.id} data-w={w.id} cx={r1(o.x)} cy={r1(o.y)} r={o.r} fill="#121a23" stroke={ink} strokeWidth={1.1} strokeDasharray="1.6 1.2" strokeOpacity={on ? 1 : 0.3} className="fade" />;
    return <circle key={w.id} data-w={w.id} cx={r1(o.x)} cy={r1(o.y)} r={o.r} fill={ink} fillOpacity={on ? 1 : 0.22} stroke={w.level === "core" ? "#e8edf2" : undefined} strokeWidth={w.level === "core" ? 0.9 : undefined} strokeOpacity={on ? 1 : 0.25} className="fade" />;
  });
  const sel_: ReactNode[] = [];
  if (sel && selected) {
    const relItems = [...rel.entries()].map(([id, r]) => ({ r, o: layout.byId.get(id), w: WORK.get(id)! })).filter((q): q is { r: typeof q.r; o: Item; w: AppWork } => !!q.o);
    relItems.forEach(({ r, o }) => {
      const cx = (sel.x + o.x) / 2;
      const cy = Math.max(cTop + 30, Math.min(sel.y, o.y) - Math.max(42, Math.abs(o.x - sel.x) * 0.42));
      const d = `M${r1(sel.x)} ${r1(sel.y)}Q${r1(cx)} ${r1(cy)} ${r1(o.x)} ${r1(o.y)}`;
      sel_.push(
        <g key={`arc${o.key}`}>
          <path d={d} fill="none" stroke="#121a23" strokeOpacity={0.75} strokeWidth={3.5} />
          <path d={d} fill="none" stroke="#ece3d0" strokeWidth={(0.7 + r.strength * 0.55).toFixed(2)} strokeDasharray={r.evidence === "contested" ? "6 3" : r.evidence === "inferred" ? "1 3" : undefined} strokeLinecap={r.evidence === "inferred" ? "round" : undefined} />
        </g>,
      );
    });
    relItems.forEach(({ o }) => sel_.push(<circle key={`ring${o.key}`} cx={r1(o.x)} cy={r1(o.y)} r={r1(o.r + 2.8)} fill="none" stroke="#ece3d0" strokeWidth={1.3} />));
    sel_.push(
      <circle key="selh" cx={r1(sel.x)} cy={r1(sel.y)} r={r1(sel.r + 5)} fill="none" stroke="#121a23" strokeWidth={5} />,
      <circle key="sel" cx={r1(sel.x)} cy={r1(sel.y)} r={r1(sel.r + 5)} fill="none" stroke="#ece3d0" strokeWidth={2.2} />,
    );
    type Box = { x: number; y: number; w: number; h: number };
    const boxes: Box[] = [];
    const X1 = AW - 8;
    const fits = (b: Box) => b.x >= xL - 4 && b.x + b.w <= X1 && b.y >= lTop + 2 && b.y + b.h <= lBot - 2 && boxes.every((o) => b.x > o.x + o.w + 4 || b.x + b.w < o.x - 4 || b.y > o.y + o.h + 2 || b.y + b.h < o.y - 2);
    boxes.push({ x: sel.x - sel.r - 7, y: sel.y - sel.r - 7, w: 2 * sel.r + 14, h: 2 * sel.r + 14 });
    relItems.forEach(({ o }) => boxes.push({ x: o.x - o.r - 3, y: o.y - o.r - 3, w: 2 * o.r + 6, h: 2 * o.r + 6 }));
    const z1 = narrow ? 16 : 19;
    const t1 = displayTitle(selected, lang);
    const t2 = `${authorLine(selected, lang)}, ${selected.year}`;
    const sw1 = Math.max(textWidth(t1, z1, "display", 600), textWidth(t2, 13));
    const sh1 = narrow ? 34 : 40;
    let sb: Box | null = null;
    for (const [x, y] of [
      [sel.x + 14, sel.y - sh1 - 14],
      [sel.x - 14 - sw1, sel.y - sh1 - 14],
      [sel.x + 14, sel.y + 14],
      [sel.x - 14 - sw1, sel.y + 14],
    ] as const) {
      const b = { x, y, w: sw1, h: sh1 };
      if (fits(b)) {
        sb = b;
        break;
      }
    }
    // Where nothing fits, the label still stays inside the chart, above the selection.
    sb ??= { x: Math.max(xL - 4, Math.min(X1 - sw1, sel.x - sw1 / 2)), y: Math.max(lTop + 2, sel.y - sh1 - 14), w: sw1, h: sh1 };
    boxes.push(sb);
    const lx = sb.x > sel.x ? sb.x - 2 : sb.x + sb.w + 2;
    const ly = sb.y > sel.y ? sb.y + 2 : sb.y + sh1 - 2;
    const dl = Math.hypot(lx - sel.x, ly - sel.y) || 1;
    const k0 = (sel.r + 5) / dl;
    sel_.push(<line key="sell" x1={r1(sel.x + (lx - sel.x) * k0)} y1={r1(sel.y + (ly - sel.y) * k0)} x2={r1(lx)} y2={r1(ly)} stroke="#ece3d0" strokeWidth={0.8} />);
    sel_.push(
      <g key="selt">
        <text x={r1(sb.x)} y={r1(sb.y + (narrow ? 14 : 17))} className="halo" fontFamily="Literata, Georgia, serif" fontSize={z1} fontWeight={600} fill="#ece3d0">
          {titleSpan(t1, shownLang(selected, lang))}
        </text>
        <text x={r1(sb.x)} y={r1(sb.y + sh1 - 3)} className="t13 i2 halo">
          {t2}
        </text>
      </g>,
    );
    [...relItems]
      .sort((a, b) => b.o.r - a.o.r || a.w.year - b.w.year)
      .forEach(({ r, o, w }) => {
        const a = displayTitle(w, lang);
        const b2 = ` · ${label(lang, "relationType", r.type)}`;
        const wd = textWidth(a, 13, "sans", 700) + textWidth(b2, 12);
        let pk: { bb: Box; dy: number; sd: number } | null = null;
        for (const dy of [0, -15, 15, -30, 30, -46, 46, -62, 62, -80, 80]) {
          for (const sd of [1, -1]) {
            const x = sd > 0 ? o.x + o.r + 8 : o.x - o.r - 8 - wd;
            const bb = { x, y: o.y + dy - 10, w: wd, h: 16 };
            if (fits(bb)) {
              pk = { bb, dy, sd };
              break;
            }
          }
          if (pk) break;
        }
        if (!pk) return;
        boxes.push(pk.bb);
        if (pk.dy) sel_.push(<line key={`rll${o.key}`} x1={r1(o.x + pk.sd * (o.r + 3))} y1={r1(o.y)} x2={r1(pk.sd > 0 ? pk.bb.x - 1 : pk.bb.x + wd + 1)} y2={r1(o.y + pk.dy - 2)} stroke="#ece3d0" strokeWidth={0.8} />);
        sel_.push(
          <text key={`rlt${o.key}`} x={r1(pk.bb.x)} y={r1(o.y + pk.dy + 4)} className="t13 halo" fontWeight={700} fill="#e8edf2">
            {titleSpan(a, shownLang(w, lang))}
            <tspan className="t12" fontWeight={400} fill="#b3bfcb">
              {b2}
            </tspan>
          </text>,
        );
      });
  }

  return { svgParts, labels, marks, sel_ };
}

/** The row of controls; on a narrower window the count drops its second part, then the controls fold. */
const Controls = memo(function Controls({ width, narrow, top, right, onlyPassing, setOnlyPassing, filtering, fold, setFold, table, setTable }: {
  width: number;
  narrow: boolean;
  top: number;
  right: number;
  onlyPassing: boolean;
  setOnlyPassing: (v: boolean) => void;
  /** Whether the filters leave out any work of the years shown. */
  filtering: boolean;
  fold: boolean;
  setFold: (v: boolean) => void;
  table: boolean;
  setTable: (v: boolean) => void;
}) {
  const { addr, go, selected, passing } = useApp();
  const lang = addr.lang;
  const uid = useId();
  const row = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLDivElement>(null);
  const [level, setLevel] = useState(0);
  // The row starts full when its room changes and folds one step at a time while it runs into the
  // count. One effect does both, so a reset and a fold never meet in one commit; nothing is
  // remounted, so the focus and an open Filters panel stay where they are.
  const room = `${width}|${narrow}|${lang}|${String(passing.length).length}|${filtersActive(addr.filters) > 0}|${table}`;
  const measured = useRef(room);
  useLayoutEffect(() => {
    if (measured.current !== room) {
      measured.current = room;
      if (level !== 0) {
        setLevel(0);
        return;
      }
    }
    const a = row.current?.getBoundingClientRect();
    const b = count.current?.getBoundingClientRect();
    if (a && b && a.right + 16 > b.left && level < LAST_FOLD) setLevel(level + 1);
  });
  const f = addr.filters;
  // The same filter as the Level chips of the Filters panel: a level is pressed when it is chosen,
  // and none chosen shows them all.
  const toggleLevel = (l: LevelId) => {
    const next = f.lv.includes(l) ? f.lv.filter((x) => x !== l) : [...f.lv, l];
    go({ filters: { ...f, lv: next.length === LEVELS.length ? [] : LEVELS.filter((x) => next.includes(x)) } }, { replace: true });
  };
  // A button that waits for something stays in reach and says what it waits for when pressed.
  const seg = (id: string, name: string, items: [string, boolean, () => void, boolean?][], hint?: ReactNode) => (
    <div className="ctl" role="group" aria-labelledby={`${uid}-${id}`}>
      <span className="ctl-l" id={`${uid}-${id}`}>
        {name}
      </span>
      <div className="seg">
        {items.map(([text, on, act, waiting], i) => (
          <button key={i} type="button" aria-pressed={on} onClick={act} aria-disabled={waiting || undefined}>
            {text}
          </button>
        ))}
      </div>
      {hint}
    </div>
  );
  const only = onlyPassing && filtering;
  // With no filter leaving a work out there is nothing to hide: the button says so for a few seconds.
  const [needFilter, setNeedFilter] = useState(false);
  useEffect(() => {
    if (filtering) setNeedFilter(false);
  }, [filtering]);
  useEffect(() => {
    if (!needFilter) return;
    const id = setTimeout(() => setNeedFilter(false), 4000);
    return () => clearTimeout(id);
  }, [needFilter]);
  const show = seg(
    "show",
    t(lang, "show"),
    [
      [t(lang, "allWorks"), !only, () => setOnlyPassing(false)],
      [t(lang, "filteredWorks"), only, () => (filtering ? setOnlyPassing(true) : setNeedFilter(true)), !filtering],
    ],
    <span className={`ctl-hint${needFilter ? " on" : ""}`} aria-live="polite">
      {needFilter ? t(lang, "filteredNeedsFilter") : ""}
    </span>,
  );
  // Folding, one step at a time; nothing is lost, since what leaves the row waits in the Filters
  // panel. The count drops its second part, and the Level control goes (the Filters panel has the
  // same chips), then Reset selection. On the full chart Show and the data table go next, and
  // Colour by, Spoilers and Fold series last; beside the work panel, where those three never fit,
  // they go first and Show stays longest.
  const order = narrow ? FOLD_NARROW : FOLD_WIDE;
  const inRow = (item: FoldItem) => order.indexOf(item) >= level;
  const colourBy = seg("by", t(lang, "colourBy"), [
    [t(lang, "byGroup"), addr.by === "group", () => go({ by: "group" }, { replace: true })],
    [t(lang, "byTrad"), addr.by === "tradition", () => go({ by: "tradition" }, { replace: true })],
  ]);
  const foldButton = (
    <button type="button" className="pill" aria-pressed={fold} onClick={() => setFold(!fold)}>
      {t(lang, "foldSeries")}
    </button>
  );
  // The button names where it leads: the table, or back to the chart.
  const tableButton = (
    <button type="button" className="pill" onClick={() => setTable(!table)}>
      {t(lang, table ? "chartView" : "dataTable")}
    </button>
  );
  const resetButton = (
    <button type="button" className="pill" disabled={!selected} onClick={() => go({ sel: null })}>
      {t(lang, "resetSel")}
    </button>
  );
  const total = formatNumber(WORKS.length, lang);
  return (
    <>
      <div className="ctls" ref={row} style={{ left: 24, top }}>
        {inRow("show") && show}
        {inRow("views") && colourBy}
        {inRow("level") && seg("lv", t(lang, "level"), LEVELS.map((l) => [label(lang, "level", l), f.lv.includes(l), () => toggleLevel(l)] as [string, boolean, () => void]))}
        {inRow("views") && <SpoilerSwitch />}
        <FiltersButton
          extra={
            inRow("reset") ? undefined : (
              <>
                {!inRow("show") && show}
                {!inRow("views") && colourBy}
                {!inRow("views") && <SpoilerSwitch />}
                {!inRow("views") && foldButton}
                {!inRow("table") && tableButton}
                {resetButton}
              </>
            )
          }
        />
        {inRow("views") && foldButton}
        {inRow("table") && tableButton}
        {inRow("reset") && resetButton}
      </div>
      <div className="cnt tl-cnt" ref={count} style={{ right, top: top + 4 }} aria-live="polite">
        <b className="n">{formatNumber(passing.length, lang)}</b>{" "}
        {!narrow && inRow("count") ? t(lang, "countFull", total, formatNumber(DATA.relations.length, lang), Object.keys(DATA.traditions).length) : t(lang, "countRest", total)}
      </div>
    </>
  );
});

