// Gaps (docs/interface.md, "Gaps"): which ideas meet and which seldom do. A matrix of code by code,
// the lower triangle, the codes in the codebook's order by group: a cell's shade is how much more
// often than chance the two codes share a work (the lift, from pairs in 3 works or more), and a
// cross marks a gap, a pair expected in 3 works or more that meets in a third of that or fewer. Each
// code's name sits right after its cell on the diagonal, so one label names both its row and its
// column. Beside the matrix, as ranked lists that are also its data table: the strongest pairs, the
// gaps, and the stance gaps (a code that seldom takes a sign on an axis). Metrics over the whole
// corpus; a cell or a row lists the works with both codes that pass the filters. On the phone and
// on a narrow screen, the lists only.

import { memo, useCallback, useMemo, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactElement } from "react";

import { ControlBar, Legend } from "../../components/Controls.tsx";
import { tipText, useTipZone } from "../../components/Tooltip.tsx";
import { WorkList, type WorkListOpen } from "../../components/WorkList.tsx";
import type { AppWork } from "../../data/app-data.ts";
import type { Axis } from "../../data/app-metrics.ts";
import { pairKey, pairsOf, stanceGapsOf, themesOf, type Gap, type Pair, type StanceGap } from "../../data/live.ts";
import { chanceInk, chanceOpacity, DATA, GROUP_INK, METRICS } from "../../data/store.ts";
import { Loc, StanceValue, Untranslated } from "../../components/ui.tsx";
import { formatNumber, label, localize, t, untranslated, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { filtersActive } from "../../state/address.ts";
import { useScreenWidth } from "../river/River.tsx";
import { SCREEN_INFO } from "../screens.ts";
import { StanceSigns } from "./StanceSigns.tsx";
import { r1, textWidth, wrap } from "../timeline/geometry.ts";

/** The codes in the codebook's order, group by group: the novum groups, then the questions. */
const ORDER = DATA.groups.flatMap((g) => Object.keys(DATA.codes).filter((c) => DATA.codes[c]!.group === g.id));
const key = pairKey;
/** Whether a pair's association held in the robustness check, made over the whole corpus. */
const HELD = new Map(METRICS.robustness.findings.filter((f) => f.kind === "association").map((f) => [f.id.replace(/^association:/, ""), f.robust]));

/** The pairs over the works that pass the filters, by key; the robustness marks only over the whole corpus. */
type Live = { assoc: Map<string, Pair>; gap: Map<string, Gap>; below: Map<string, Gap>; pairs: Pair[]; gaps: Gap[]; held: Map<string, boolean>; works: AppWork[]; count: Map<string, number> };

const name = (c: string, lang: Lang) => localize(DATA.codes[c]?.label ?? { en: c }, lang);
/** A code with its group, novum or question: "Space travel (Space and contact)". */
const GROUP_LABEL = new Map(DATA.groups.map((g) => [g.id, g.label]));
const withGroup = (c: string, lang: Lang) => {
  const g = GROUP_LABEL.get(DATA.codes[c]?.group ?? "");
  return g ? `${name(c, lang)} (${localize(g, lang)})` : name(c, lang);
};
const untr = (c: string, lang: Lang) => untranslated(DATA.codes[c]?.label ?? { en: c }, lang);
const num = (v: number, lang: Lang, d = 1) => formatNumber(v, lang, d);
const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
/**
 * A pair's ratio against chance, or null when there are too few works to say: the lift of a pair in 3
 * works or more (by weights, as the metrics give it); for one in fewer that chance would put in 3 or
 * more, its works over chance's (by works, the gaps' measure).
 */
const ratioOf = (live: Live, k: string) => {
  const as = live.assoc.get(k);
  if (as) return as.lift;
  const lo = live.below.get(k);
  return lo ? lo.together / lo.expected : null;
};

/** The steps of the scale the key and the legend show: a third or less, chance, 10 times or more. */
const STEPS = [1 / 3, 1 / 2, 2 / 3, 1, 1.5, 3, 10];

/** How each cell is classified: one scale against chance, and the cells with too few works to say. */
function CellKey({ lang }: { lang: Lang }) {
  const marks: [string, string, ReactElement][] = [
    ["gpNameScale", "gpRuleScale", (
      <svg width={STEPS.length * 12} height="12" aria-hidden="true">
        {STEPS.map((r, i) => (
          <rect key={r} x={i * 12} y="0" width="12" height="12" fill={chanceInk(r)} fillOpacity={chanceOpacity(r)} />
        ))}
      </svg>
    )],
    ["gpNameNone", "gpRuleNone", (
      <svg width="12" height="12" aria-hidden="true">
        <rect x=".5" y=".5" width="11" height="11" fill="none" stroke="rgba(141,154,168,.85)" strokeDasharray="2 2" />
      </svg>
    )],
  ];
  return (
    <section className="gp-key" aria-labelledby="gp-key-h">
      <h2 className="gp-key-h" id="gp-key-h">
        {t(lang, "gpKeyT")}
      </h2>
      <dl>
        {/* Each mark as wide as it is drawn, so that it stands beside its own text. */}
        {marks.map(([nameKey, ruleKey, mark]) => (
          <div key={nameKey} style={{ "--m": `${(mark.props as { width: string }).width}px` } as CSSProperties}>
            <dt>
              <span className="gp-key-m">{mark}</span>
              {t(lang, nameKey as Parameters<typeof t>[1])}
            </dt>
            <dd>{t(lang, ruleKey as Parameters<typeof t>[1])}</dd>
          </div>
        ))}
      </dl>
      <p className="sub">{t(lang, "gpFamilies")}</p>
    </section>
  );
}
/** The works among these with both codes, by the metrics' rule. */
const both = (works: AppWork[], a: string, b: string) => works.filter((w) => themesOf(w).has(a) && themesOf(w).has(b));

/** `axis`: a stance gap's works, shown with their stance on it. */
type OpenList = (l: WorkListOpen & { axis?: Axis }) => void;

function pairTip(live: Live, a: string, b: string, lang: Lang): string {
  const k = key(a, b);
  const as = live.assoc.get(k);
  const lo = live.below.get(k);
  const gp = live.gap.get(k);
  const held = live.held.get(k);
  const ratio = ratioOf(live, k);
  // Every pair gives its works together and chance's, so that an empty cell says why it is empty.
  const together = (as ?? lo)?.together ?? both(live.works, a, b).length;
  const expected = (as ?? lo)?.expected ?? (live.works.length ? ((live.count.get(a) ?? 0) * (live.count.get(b) ?? 0)) / live.works.length : 0);
  return tipText(
    `${withGroup(a, lang)} + ${withGroup(b, lang)}`,
    t(lang, "gpTogether", nWorks(together, lang), num(expected, lang)),
    ratio !== null && t(lang, "gpLift", num(ratio, lang, ratio < 1 ? 2 : 1)),
    held === false && t(lang, "notRobust"),
    gp && t(lang, "gpGapLine", nWorks(gp.together, lang), num(gp.expected, lang)),
    ratio === null && t(lang, "gpFew"),
    (untr(a, lang) || untr(b, lang)) && t(lang, "untr"),
    t(lang, "gpClick"),
  );
}

/** A pair's names, each with its mark while it is in English on the Portuguese page. */
function PairName({ a, b, lang }: { a: string; b: string; lang: Lang }) {
  return (
    <>
      <Loc text={DATA.codes[a]?.label ?? { en: a }} lang={lang} /> + <Loc text={DATA.codes[b]?.label ?? { en: b }} lang={lang} />
    </>
  );
}

/**
 * A cell is 13 px, the least that keeps the names of 12 px apart on the diagonal; on the left, the
 * braces of the two families take 34 px and the group names 150 px, and the names on the right only
 * what the last rows need.
 */
const S = 13;
const BRACE = 34;

/** The rows of each family, the novum codes first, then the questions. */
const FAMILIES = (["novum", "question"] as const)
  .map((f) => {
    const rows = ORDER.map((c, i) => (DATA.codes[c]!.family === f ? i : -1)).filter((i) => i >= 0);
    return { f, a: rows[0]!, b: rows.at(-1)! };
  })
  .filter((x) => x.a !== undefined);

/** A curly brace down the rows from y0 to y1, its point to the left at x. */
const brace = (x: number, y0: number, y1: number) => {
  const m = (y0 + y1) / 2;
  const r = 6;
  return `M${x + 2 * r} ${y0}C${x + r} ${y0} ${x + r} ${y0} ${x + r} ${y0 + r}V${m - r}C${x + r} ${m} ${x + r} ${m} ${x} ${m}C${x + r} ${m} ${x + r} ${m} ${x + r} ${m + r}V${y1 - r}C${x + r} ${y1} ${x + r} ${y1} ${x + 2 * r} ${y1}`;
};

const Matrix = memo(function Matrix({ live, lang, onPick }: { live: Live; lang: Lang; onPick: (a: string, b: string, x: number, y: number) => void }) {
  const n = ORDER.length;
  const s = S;
  const gx = BRACE + 150;
  const labW = useMemo(() => Math.max(...ORDER.map((c, i) => textWidth(name(c, lang), 12) + 10 - (n - 1 - i) * s)), [lang, n, s]);
  const W = gx + n * s + labW;
  const H = n * s + 4;
  const svg = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<[number, number] | null>(null);
  const at = (mx: number, my: number): [number, number] | null => {
    const i = Math.floor(my / s);
    const j = Math.floor((mx - gx) / s);
    return i >= 0 && i < n && j >= 0 && j < i ? [i, j] : null;
  };
  useTipZone(
    svg,
    (mx, my) => {
      const c = at(mx, my);
      // Drawn again only when the pointer reaches another cell.
      setHover((h) => (h?.[0] === c?.[0] && h?.[1] === c?.[1] ? h : c));
      if (!c) return null;
      const tip = pairTip(live, ORDER[c[0]]!, ORDER[c[1]]!, lang).split("|");
      return { title: tip[0]!, lines: tip.slice(1) };
    },
    () => setHover(null),
  );
  const cells = useMemo(() => {
    const out: ReactElement[] = [];
    for (let i = 1; i < n; i++)
      for (let j = 0; j < i; j++) {
        const k = key(ORDER[i]!, ORDER[j]!);
        const r = ratioOf(live, k);
        const x = gx + j * s;
        const y = i * s;
        // One scale against chance: green above it, magenta below, faint near it; empty with too few works.
        if (r !== null) out.push(<rect key={k} x={x + 0.5} y={y + 0.5} width={s - 1} height={s - 1} fill={chanceInk(r)} fillOpacity={r1(chanceOpacity(r) * 100) / 100} />);
      }
    return out;
  }, [n, s, live]);
  // The groups: a band in the group's ink (the questions in grey) and its name, left of its rows.
  const groups = useMemo(
    () =>
      DATA.groups
        .map((g) => {
          const rows = ORDER.map((c, i) => (DATA.codes[c]!.group === g.id ? i : -1)).filter((i) => i >= 0);
          return { g, a: rows[0]!, b: rows.at(-1)! };
        })
        .filter((x) => x.a !== undefined),
    [],
  );
  const pick = (e: ReactMouseEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const c = at(e.clientX - r.left, e.clientY - r.top);
    if (c) onPick(ORDER[c[0]]!, ORDER[c[1]]!, e.clientX, e.clientY);
  };
  return (
    <svg ref={svg} width={W} height={H} className="gp-matrix" role="img" aria-label={t(lang, "gpMatrixL")} onClick={pick}>
      {/* The two families, braced on the left: the novum codes, then the questions. Where they meet,
          a firmer line sets off the block of the pairs of a novum code with a question. */}
      {FAMILIES.map(({ f, a, b }) => {
        // A space between the braces, so that each ends where its family does.
        const y0 = a * s + 5;
        const y1 = (b + 1) * s - 5;
        const m = r1((y0 + y1) / 2);
        return (
          <g key={f}>
            {/* The questions' names on a faint ground of their own. */}
            {f === "question" && <rect x={0} y={a * s} width={gx - 10} height={(b - a + 1) * s} fill="rgba(232,237,242,.04)" />}
            <path d={brace(20, y0, y1)} fill="none" stroke="rgba(232,237,242,.8)" strokeWidth={1.6} />
            <text x={12} y={m} transform={`rotate(-90 12 ${m})`} textAnchor="middle" className="t12 i1 gp-fam">
              {t(lang, f === "novum" ? "gpFamNovum" : "gpFamQuestion")}
            </text>
          </g>
        );
      })}
      {groups.map(({ g, a, b }) => (
        <g key={g.id}>
          <rect x={gx - 8} y={a * s + 1} width={4} height={(b - a + 1) * s - 2} fill={g.family === "novum" ? GROUP_INK[g.id] : "#8d9aa8"} />
          {wrap(localize(g.label, lang), gx - BRACE - 20, 12).map((line, k, all) => (
            <text key={k} x={gx - 14} y={r1(((a + b + 1) / 2) * s + 4 + (k - (all.length - 1) / 2) * 15)} className="t12 i2" textAnchor="end">
              {line}
            </text>
          ))}
        </g>
      ))}
      {cells}
      {/* The dividers over the cells, each in a gutter of the ground, so that they show where the
          cells are full: between the groups, and firmer between the families, across the names too. */}
      {groups
        .filter(({ a }) => a > 0)
        .map(({ g, a }) => {
          const fam = FAMILIES.some((x) => x.a === a);
          const d = `M${fam ? 0 : gx} ${a * s}H${gx + a * s}V${n * s}`;
          return (
            <g key={`d${g.id}`} pointerEvents="none" fill="none">
              <path d={d} stroke="#121a23" strokeWidth={fam ? 5 : 3} />
              <path d={d} stroke={fam ? "rgba(232,237,242,.8)" : "rgba(232,237,242,.45)"} strokeWidth={fam ? 1.6 : 1} />
            </g>
          );
        })}
      {ORDER.map((c, i) => (
        <g key={c}>
          <rect x={gx + i * s + 0.5} y={i * s + 0.5} width={s - 1} height={s - 1} fill={DATA.codes[c]!.family === "novum" ? GROUP_INK[DATA.codes[c]!.group] : "#8d9aa8"} />
          <text x={gx + (i + 1) * s + 6} y={r1(i * s + s / 2 + 4)} className={`t12${hover && (hover[0] === i || hover[1] === i) ? " gp-on" : " i2"}`}>
            {name(c, lang)}
          </text>
        </g>
      ))}
      {hover && (
        <g pointerEvents="none">
          <rect x={gx} y={hover[0] * s} width={(hover[0] + 1) * s} height={s} fill="none" stroke="rgba(236,227,208,.55)" />
          <rect x={gx + hover[1] * s} y={hover[1] * s} width={s} height={(hover[0] - hover[1] + 1) * s} fill="none" stroke="rgba(236,227,208,.55)" />
          <rect x={gx + hover[1] * s} y={hover[0] * s} width={s} height={s} fill="none" stroke="#ece3d0" strokeWidth={1.6} />
        </g>
      )}
    </svg>
  );
});

type View = "matrix" | "pairs" | "gaps" | "stance";

function ViewSwitch({ view, setView, column, lang }: { view: View; setView: (v: View) => void; column: boolean; lang: Lang }) {
  const views: View[] = column ? ["gaps", "pairs", "stance"] : ["matrix", "gaps", "pairs", "stance"];
  return (
    <div className="ctl" role="group" aria-label={t(lang, "gpView")}>
      <span className="ctl-l" aria-hidden="true">
        {t(lang, "gpView")}
      </span>
      <div className="seg">
        {views.map((v) => (
          <button key={v} type="button" aria-pressed={view === v} aria-label={column ? t(lang, v === "pairs" ? "gpPairs" : v === "gaps" ? "gpGaps" : "gpStance") : undefined} onClick={() => setView(v)}>
            {t(lang, v === "matrix" ? "gpMatrix" : v === "pairs" ? (column ? "gpPairsS" : "gpPairs") : v === "gaps" ? "gpGaps" : column ? "gpStanceS" : "gpStance")}
          </button>
        ))}
      </div>
    </div>
  );
}

/** A count that lists the works with both codes, named with its pair for a screen reader. */
function PairButton({ a, b, n, onPick, lang }: { a: string; b: string; n: number; onPick: OpenList; lang: Lang }) {
  const { passing } = useApp();
  return (
    <button
      type="button"
      className="lnk n"
      disabled={!n}
      aria-label={`${name(a, lang)} + ${name(b, lang)}: ${nWorks(n, lang)}`}
      onClick={(e) => {
        const works = both(passing, a, b);
        const r = e.currentTarget.getBoundingClientRect();
        onPick({ title: `${name(a, lang)} + ${name(b, lang)}`, sub: nWorks(works.length, lang), works, x: r.right, y: r.top });
      }}
    >
      {nWorks(n, lang)}
    </button>
  );
}

/** "≈" where the robustness check did not hold, said in words for a screen reader. */
const NotRobust = ({ lang }: { lang: Lang }) => (
  <b className="nr">
    <span aria-hidden="true">≈ </span>
    <span className="vh">{t(lang, "notRobust")}, </span>
  </b>
);

/**
 * The strongest pairs, or, with a code chosen, every pair of that code: the way to any cell of
 * the matrix by keyboard, and on the phone the matrix's whole table.
 */
function Pairs({ live, onPick, lang }: { live: Live; onPick: OpenList; lang: Lang }) {
  const [code, setCode] = useState("");
  // With a code, every pair the matrix colours: those in 3 works or more, by their lift, and those in
  // fewer that chance would put in 3 or more, by their works over chance's. A gap is one of them, marked.
  const rows = useMemo(() => {
    const mark = (p: Pair) => ({ ...p, gap: live.gap.has(key(p.a, p.b)), low: false });
    if (!code) return live.pairs.slice(0, 60).map(mark);
    const low = [...live.below.values()]
      .filter((g) => g.a === code || g.b === code)
      .sort((x, y) => y.expected - x.expected)
      .map((g) => ({ a: g.a, b: g.b, together: g.together, expected: g.expected, lift: g.expected ? g.together / g.expected : 0, gap: live.gap.has(key(g.a, g.b)), low: true }));
    return [...live.pairs.filter((p) => p.a === code || p.b === code).map(mark), ...low];
  }, [code, live]);
  return (
    <>
      <label className="st-pick gp-pick">
        <span className="ctl-l">{t(lang, "gpPairsOf")}</span>
        <select className="fselect" value={code} onChange={(e) => setCode(e.target.value)}>
          <option value="">{t(lang, "gpTop60")}</option>
          {DATA.groups.map((g) => (
            <optgroup key={g.id} label={localize(g.label, lang)}>
              {ORDER.filter((c) => DATA.codes[c]!.group === g.id).map((c) => (
                <option key={c} value={c}>
                  {name(c, lang)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <table className="dtab gp-table">
        <caption className="vh">{code ? `${t(lang, "gpPairsOf")} ${name(code, lang)}` : t(lang, "gpPairs")}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "gpPairCol")}</th>
            <th scope="col">{t(lang, "gpTogetherCol")}</th>
            <th scope="col">{t(lang, "gpExpectedCol")}</th>
            <th scope="col">{t(lang, "gpLiftCol")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ a, b, together, expected, lift, gap, low }) => (
            <tr key={key(a, b)}>
              <th scope="row">
                <PairName a={a} b={b} lang={lang} />
                {gap && <> · {t(lang, "gpKeyGap")}</>}
              </th>
              <td>
                <PairButton a={a} b={b} n={together} onPick={onPick} lang={lang} />
              </td>
              <td className="n">{num(expected, lang)}</td>
              <td className="n">
                {!low && live.held.get(key(a, b)) === false && <NotRobust lang={lang} />}
                {t(lang, "gpTimes", num(lift, lang, lift < 1 ? 2 : 1))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function GapList({ live, onPick, lang }: { live: Live; onPick: OpenList; lang: Lang }) {
  const rows = useMemo(() => [...live.gaps].sort((x, y) => y.expected - x.expected || x.together - y.together), [live]);
  return (
    <table className="dtab gp-table">
      <caption className="vh">{t(lang, "gpGaps")}</caption>
      <thead>
        <tr>
          <th scope="col">{t(lang, "gpPairCol")}</th>
          <th scope="col">{t(lang, "gpExpectedCol")}</th>
          <th scope="col">{t(lang, "gpFoundCol")}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ a, b, together, expected }) => (
          <tr key={key(a, b)}>
            <th scope="row">
              <PairName a={a} b={b} lang={lang} />
            </th>
            <td className="n">{num(expected, lang)}</td>
            <td>
              <PairButton a={a} b={b} n={together} onPick={onPick} lang={lang} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const AXIS_NAME = { society: "societyAx", novum: "novumAx", horizon: "horizonAx" } as const;

/** What the robustness check made of the pairs: how many it tested, and how many held. */
const CHECKED = [...HELD.values()];

export function Gaps() {
  const { addr, phone, passing, spoilers } = useApp();
  const lang = addr.lang;
  const w = useScreenWidth();
  const column = phone || w < 1100;
  const [view, setView] = useState<View>("matrix");
  const shown: View = column && view === "matrix" ? "pairs" : view;
  const [list, setList] = useState<(WorkListOpen & { axis?: Axis }) | null>(null);
  const close = useCallback(() => setList(null), []);
  // The pairs and the stance gaps over the works that pass the filters, as the metrics compute them.
  const filtered = filtersActive(addr.filters) > 0;
  const live = useMemo<Live>(() => {
    const { pairs, gaps, below } = pairsOf(passing);
    const count = new Map<string, number>();
    for (const w of passing) for (const c of themesOf(w)) count.set(c, (count.get(c) ?? 0) + 1);
    return { works: passing, count, pairs, gaps, assoc: new Map(pairs.map((p) => [key(p.a, p.b), p])), gap: new Map(gaps.map((g) => [key(g.a, g.b), g])), below: new Map(below.map((g) => [key(g.a, g.b), g])), held: filtered ? new Map() : HELD };
  }, [passing, filtered]);
  const stanceGaps = useMemo(() => (shown === "stance" ? stanceGapsOf(passing) : []), [passing, shown]);
  const pickCell = useCallback(
    (a: string, b: string, x: number, y: number) => {
      const works = both(passing, a, b);
      setList({ title: `${name(a, lang)} + ${name(b, lang)}`, sub: nWorks(works.length, lang), works, x, y });
    },
    [passing, lang],
  );
  // A stance gap's works show their stance on its axis, the horizon hidden while the spoilers are.
  const ax = list?.axis;
  const hide = ax === "horizon" && !spoilers;
  const after = ax ? (wk: AppWork) => <StanceValue v={wk.stance[ax]} hidden={hide} unknown={ax === "horizon" && wk.stance.horizonUnknown} lang={lang} /> : undefined;
  const example = live.assoc.get(key("reality-illusion", "simulated-reality")) ?? live.pairs[0];
  const info = SCREEN_INFO.gaps;
  const sub = shown === "stance" ? "gpSubStance" : shown === "gaps" ? "gpSubGaps" : shown === "pairs" ? "gpSubPairs" : "gpSub";
  const codesInEnglish = untranslated(DATA.codes[ORDER[0]!]!.label, lang);
  return (
    <>
      {/* The stance gaps show the horizon, which tells endings: there the spoilers have their switch. */}
      <ControlBar spoilers={shown === "stance"}>
        <ViewSwitch view={shown} setView={setView} column={column} lang={lang} />
      </ControlBar>
      <main id="main" className={`screen gp${column ? " col" : ""}`} tabIndex={-1} data-screen="gaps">
        <div className="scr-head">
          <h1 className="sec">{info.name[lang]}</h1>
          <p className="sub">{t(lang, sub)}</p>
          {/* How to read a pair, with one of the data's own: "against chance" is all the matrix shows. */}
          {(shown === "matrix" || shown === "pairs") && example && (
            <p className="sub">{t(lang, "gpExample", name(example.a, lang), name(example.b, lang), nWorks(example.together, lang), num(example.expected, lang), num(example.lift, lang))}</p>
          )}
          {shown === "matrix" && <CellKey lang={lang} />}
          {(shown === "matrix" || shown === "pairs") && !filtered && <p className="sub">{t(lang, "gpChecked", formatNumber(CHECKED.length, lang), formatNumber(CHECKED.filter(Boolean).length, lang))}</p>}
          {shown === "stance" && <p className="sub">{t(lang, "horizonOut", passing.filter((x) => x.stance.horizonUnknown).length)}</p>}
          {filtered && <p className="sub">{t(lang, "gpFiltered")}</p>}
          {codesInEnglish && shown === "matrix" && (
            <p className="sub">
              {t(lang, "gpNamesEn")}
              <Untranslated lang={lang} />
            </p>
          )}
        </div>
        {/* The stance gaps fit their width and scroll with the page; their table has its own region. */}
        {shown === "stance" ? (
          <StanceSigns gaps={stanceGaps} onPick={setList} column={column} lang={lang} />
        ) : (
          <div className="gp-wrap" role="region" tabIndex={0} aria-label={t(lang, shown === "matrix" ? "gpMatrix" : shown === "pairs" ? "gpPairs" : "gpGaps")}>
            {shown === "matrix" && <Matrix live={live} lang={lang} onPick={pickCell} />}
            {shown === "pairs" && <Pairs live={live} onPick={setList} lang={lang} />}
            {shown === "gaps" && <GapList live={live} onPick={setList} lang={lang} />}
          </div>
        )}
      </main>
      <Legend kind={shown === "matrix" || shown === "pairs" ? "gaps" : shown === "stance" ? "stanceGaps" : "plain"} map={shown === "matrix"} />
      {list && <WorkList list={list} onClose={close} after={after} note={hide ? t(lang, "spoilerNote") : undefined} />}
    </>
  );
}
