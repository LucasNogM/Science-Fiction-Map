// Traditions (docs/interface.md, "Traditions"): how different traditions treated the same ideas.
// Three comparisons, switched in the row of controls (`#/<lang>/traditions[/women|/movements]`): the
// literary traditions, a woman among the authors or editors or not, and the movements. Each gives
// the groups' stance on the three axes, with intervals, against all the works, and the themes more
// frequent in each group than in all the works (groups of 10 works or more). The women's comparison
// also has their share of the works over time, window by window. The traditions also have
// the map: the works by the country of their first publication, each country at its capital, in a
// chosen period, with the traditions beside it to pick one out, and its table of countries.
// Everything follows the filters: the groups, their stance and their themes are computed over the
// works that pass, by the rules of the metrics (data/live.ts). On the phone and on a narrow screen
// the map gives way to its table, and a tradition lists its works.

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { ControlBar, Legend } from "../../components/Controls.tsx";
import { tipText } from "../../components/Tooltip.tsx";
import { WorkList, type WorkListOpen } from "../../components/WorkList.tsx";
import { Loc, StanceValue } from "../../components/ui.tsx";
import type { AppWork } from "../../data/app-data.ts";
import type { Axis, MetricMean } from "../../data/app-metrics.ts";
import { groupsOf, share, sharesByWindow, themesOf, type Group } from "../../data/live.ts";
import { DATA, METRICS, MOVEMENT } from "../../data/store.ts";
import world from "../../geo/world-110m.json";
import { toFrame, type Frame } from "../../geo/projection.ts";
import { displayName, formatNumber, label, localize, t, untranslated, type Lang, type LocalizedText } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { AXES, filtersActive } from "../../state/address.ts";
import { useScreenWidth } from "../river/River.tsx";
import { SCREEN_INFO } from "../screens.ts";
import { inkOf } from "../stance/Stance.tsx";
import { ALL_PERIODS, FEW, inPeriod, splitRows, stat, weightOf, type Period, type SplitRow } from "../stance/table.ts";
import { mono, r1 } from "../timeline/geometry.ts";
import { cen, FIRST_CUT, LAST_FULL, WINDOWS, wlab } from "../timeline/mix.ts";
import { CAPITAL } from "./places.ts";

const WORLD = world as unknown as { source: string; frame: Frame; countries: { iso: string | null; a3: string; name: string; d: string }[] };

/** The groups compared live; "canon" is the fourth view, the canon against the finalists outside it. */
type Kind = "traditions" | "women" | "movements";
type View = Kind | "canon";
const VIEWS: View[] = ["traditions", "women", "movements", "canon"];
const AXIS_NAME = { society: "societyAx", novum: "novumAx", horizon: "horizonAx" } as const;

const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
const pct = (v: number, lang: Lang) => `${formatNumber(Math.round(v * 100), lang)}%`;
/** A mean with its sign, the sign dropped when it rounds to zero. */
const mean1 = (v: number, lang: Lang) => {
  const r = Math.round(v * 10) / 10;
  return `${r > 0 ? "+" : r < 0 ? "−" : ""}${formatNumber(Math.abs(r), lang, 1)}`;
};

/** The groups' works, by the rule of the metrics (scripts/export-metrics.ts, groupTable). */
export function inGroup(kind: Kind, id: string, w: AppWork): boolean {
  if (kind === "traditions") return w.traditions[0] === id;
  if (kind === "women") return id === "woman" ? !!w.woman : !w.woman;
  return !!w.movements?.includes(id);
}

/** A group's name as text, and as content that carries its mark while it is in English. */
function groupText(kind: Kind, id: string): LocalizedText | null {
  if (kind === "traditions") return DATA.traditions[id]?.name ?? { en: id };
  if (kind === "movements") return MOVEMENT.get(id)?.name ?? { en: id };
  return null;
}
function groupName(kind: Kind, id: string, lang: Lang): string {
  const text = groupText(kind, id);
  return text ? localize(text, lang) : t(lang, id === "woman" ? "tdWoman" : "tdNoWoman");
}
function GroupName({ kind, id, lang }: { kind: Kind; id: string; lang: Lang }) {
  const text = groupText(kind, id);
  return text ? <Loc text={text} lang={lang} /> : <>{t(lang, id === "woman" ? "tdWoman" : "tdNoWoman")}</>;
}

/** All the works given on each axis, weighted as the metrics weigh them; the unknown endings left out. */
const wholeOf = (works: AppWork[]) => Object.fromEntries(AXES.map((a) => [a, stat(works.filter((w) => a !== "horizon" || !w.stance.horizonUnknown).map((w) => [w.stance[a], weightOf(w)]))])) as Record<Axis, MetricMean | null>;
/** The themes the metrics compare the groups on: the novum codes and the questions. */
const THEMES = Object.keys(METRICS.groups.traditions.shares);

/** A theme's share, to a tenth below 10%, so that a small share and twice it do not read the same. */
const sharePct = (v: number, lang: Lang) => {
  const r = v < 0.1 ? Math.round(v * 1000) / 10 : Math.round(v * 100);
  return `${formatNumber(r, lang, v < 0.1 && r % 1 ? 1 : 0)}%`;
};

/** A theme more frequent in a group than in all the works: its share in each, weighted, and its works in the group. */
type Marked = { c: string; k: number; share: number; base: number };
/**
 * Each group's themes that come at least half as often again as in all the works given, in 3 of
 * its works or more; the five most marked, the most first.
 */
function markedOf(groups: Group[], works: AppWork[]): Map<string, Marked[]> {
  const base = new Map(THEMES.map((c) => [c, share(works, (w) => themesOf(w).has(c)).share]));
  return new Map(
    groups.map((g) => [
      g.id,
      THEMES.map((c) => {
        const s = share(g.works, (w) => themesOf(w).has(c));
        return { c, k: s.k, share: s.share, base: base.get(c) ?? 0 };
      })
        .filter((x) => x.k >= 3 && x.base > 0 && x.share / x.base >= 1.5)
        .sort((a, b) => b.share / b.base - a.share / a.base || a.c.localeCompare(b.c))
        .slice(0, 5),
    ]),
  );
}

type OpenList = (l: WorkListOpen) => void;

// --- The map ------------------------------------------------------------------------------------

const plab = (p: Period | null, lang: Lang) => (!p ? t(lang, "wholeL") : p.early ? t(lang, "beforeY", p.to) : wlab(p.i));

function PeriodChips({ period, setPeriod, lang }: { period: Period | null; setPeriod: (p: Period | null) => void; lang: Lang }) {
  return (
    <div className="chips td-periods" role="group" aria-label={t(lang, "periodCol")}>
      {[null, ...ALL_PERIODS].map((p) => (
        <button key={p?.start ?? "all"} type="button" className="chip" aria-pressed={p?.start === period?.start} onClick={() => setPeriod(p)}>
          {plab(p, lang)}
        </button>
      ))}
    </div>
  );
}

type Place = { c: string; ws: AppWork[]; mine: AppWork[]; traditions: [string, number][] };

/** The works by country of first publication, with the traditions they belong to, most first. */
function placesOf(works: AppWork[], hl: string | null): Place[] {
  const m = new Map<string, AppWork[]>();
  for (const w of works) {
    if (!m.has(w.country)) m.set(w.country, []);
    m.get(w.country)!.push(w);
  }
  return [...m]
    .filter(([c]) => CAPITAL[c])
    .map(([c, ws]) => {
      const tr = new Map<string, number>();
      for (const w of ws) tr.set(w.traditions[0]!, (tr.get(w.traditions[0]!) ?? 0) + 1);
      return { c, ws, mine: hl ? ws.filter((w) => w.traditions[0] === hl) : ws, traditions: [...tr].sort((a, b) => b[1] - a[1]) };
    })
    .sort((a, b) => b.ws.length - a.ws.length || a.c.localeCompare(b.c));
}

const placeTip = (p: Place, lang: Lang) =>
  tipText(displayName(lang, "region", p.c), t(lang, "tdHere", nWorks(p.ws.length, lang)), p.traditions.slice(0, 4).map(([id, n]) => `${groupName("traditions", id, lang)} ${formatNumber(n, lang)}`).join(" · "), t(lang, "tdClick"));

const WorldMap = memo(function WorldMap({ places, hl, width, open, lang }: { places: Place[]; hl: string | null; width: number; open: OpenList; lang: Lang }) {
  const { frame, countries } = WORLD;
  const lit = useMemo(() => new Set(places.filter((p) => hl && p.mine.length).map((p) => p.c)), [places, hl]);
  const k = 1.6;
  const height = Math.round((width * frame.height) / frame.width);
  return (
    <svg className="td-map" width={width} height={height} viewBox={`0 0 ${frame.width} ${frame.height}`} role="img" aria-label={t(lang, "tdMapL")}>
      {countries.map((c) => (
        <path key={c.a3} d={c.d} fill={c.iso && lit.has(c.iso) ? "#3d5570" : "#1f2a36"} stroke="#121a23" strokeWidth={0.6} vectorEffect="non-scaling-stroke" />
      ))}
      {places.map((p) => {
        const [x, y] = toFrame(frame, ...CAPITAL[p.c]!);
        const list = hl ? p.mine : p.ws;
        return (
          <g
            key={p.c}
            data-tip={placeTip(p, lang)}
            style={{ cursor: "pointer" }}
            onClick={(e) => list.length && open({ title: displayName(lang, "region", p.c), sub: `${hl ? `${groupName("traditions", hl, lang)} · ` : ""}${nWorks(list.length, lang)}`, works: list, x: e.clientX, y: e.clientY })}
          >
            {hl && <circle cx={r1(x)} cy={r1(y)} r={r1(k * Math.sqrt(p.ws.length))} fill="none" stroke="rgba(232,237,242,.45)" vectorEffect="non-scaling-stroke" />}
            {p.mine.length > 0 && <circle cx={r1(x)} cy={r1(y)} r={r1(Math.max(1.8, k * Math.sqrt(p.mine.length)))} fill={hl ? "#ece3d0" : "#e8edf2"} fillOpacity={hl ? 0.85 : 0.55} stroke="#121a23" strokeWidth={0.8} vectorEffect="non-scaling-stroke" />}
            <circle cx={r1(x)} cy={r1(y)} r={r1(Math.max(5, k * Math.sqrt(p.ws.length)))} fill="transparent" />
          </g>
        );
      })}
    </svg>
  );
});

/** The map's table: each country, its works in the period, its traditions; a count lists its works. */
function PlaceTable({ places, hl, open, lang }: { places: Place[]; hl: string | null; open: OpenList; lang: Lang }) {
  return (
    <div className="gp-wrap" role="region" tabIndex={0} aria-label={t(lang, "tdPlaces")}>
      <table className="dtab td-places">
        <caption className="vh">{t(lang, "tdPlaces")}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "tdCountryCol")}</th>
            <th scope="col">{t(lang, "worksTab")}</th>
            <th scope="col">{t(lang, "tdTraditions")}</th>
          </tr>
        </thead>
        <tbody>
          {places
            .filter((p) => p.mine.length)
            .map((p) => {
              const list = hl ? p.mine : p.ws;
              const country = displayName(lang, "region", p.c);
              return (
                <tr key={p.c}>
                  <th scope="row">{country}</th>
                  <td>
                    <button
                      type="button"
                      className="lnk n"
                      aria-label={`${country}: ${nWorks(list.length, lang)}`}
                      onClick={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        open({ title: country, sub: `${hl ? `${groupName("traditions", hl, lang)} · ` : ""}${nWorks(list.length, lang)}`, works: list, x: r.right, y: r.top });
                      }}
                    >
                      {formatNumber(list.length, lang)}
                    </button>
                  </td>
                  <td>
                    {p.traditions.map(([id, n], i) => (
                      <span key={id}>
                        {i > 0 && " · "}
                        <GroupName kind="traditions" id={id} lang={lang} /> {formatNumber(n, lang)}
                      </span>
                    ))}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

/** The traditions of the period by their works: on the map they pick one out; without it, they list their works. */
function TraditionList({ works, hl, setHl, open, lists, lang }: { works: AppWork[]; hl: string | null; setHl: (id: string | null) => void; open: OpenList; lists: boolean; lang: Lang }) {
  const counts = useMemo(() => [...works.reduce((m, w) => m.set(w.traditions[0]!, (m.get(w.traditions[0]!) ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1]), [works]);
  const max = counts[0]?.[1] ?? 1;
  return (
    <ul className="td-list" aria-label={t(lang, lists ? "tdListL" : "tdPick")}>
      {counts.map(([id, n]) => (
        <li key={id}>
          <button
            type="button"
            aria-pressed={lists ? undefined : hl === id}
            onClick={(e) => {
              if (!lists) return setHl(hl === id ? null : id);
              const r = e.currentTarget.getBoundingClientRect();
              open({ title: groupName("traditions", id, lang), sub: nWorks(n, lang), works: works.filter((w) => w.traditions[0] === id), x: r.right, y: r.top });
            }}
          >
            <span className="td-name">
              <GroupName kind="traditions" id={id} lang={lang} />
            </span>
            <span className="n">{formatNumber(n, lang)}</span>
            <i style={{ width: `${Math.max(2, (n / max) * 100)}%` }} />
          </button>
        </li>
      ))}
    </ul>
  );
}

// --- A woman among the authors, over time ---------------------------------------------------------

/**
 * The share of the works given with a woman among the authors or editors in each window of the
 * metrics, with its 95% interval, against all the years: hatched where a window has fewer than 3
 * works, dashed past the last full window. A window lists its works by a woman; the table is the
 * keyboard's way to them.
 */
function WomenTime({ works, open, column, lang }: { works: AppWork[]; open: OpenList; column: boolean; lang: Lang }) {
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const [table, setTable] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setRoom(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const rows = useMemo(() => sharesByWindow(works, (w) => !!w.woman), [works]);
  const all = useMemo(() => share(works, (w) => !!w.woman), [works]);
  const list = (i: number, x: number, y: number) => {
    const ws = works.filter((w) => w.woman && w.year >= WINDOWS[i]![0] && w.year < WINDOWS[i]![1]);
    if (ws.length) open({ title: t(lang, "tdWoman"), sub: `${wlab(i)} · ${nWorks(ws.length, lang)}`, works: ws, x, y });
  };
  const marks = (i: number) => [rows[i]!.n < FEW && t(lang, "thin"), !!WINDOWS[i]![3] && t(lang, "cut")].filter(Boolean).join(" · ");
  const value = (i: number) => (rows[i]!.n ? sharePct(rows[i]!.share, lang) : "–");
  const range = (i: number) => (rows[i]!.n ? `${sharePct(rows[i]!.ci[0], lang)}–${sharePct(rows[i]!.ci[1], lang)}` : "–");

  const W = Math.max(300, room || 900);
  const H = column ? 220 : 300;
  const xL = 46;
  const xR = W - (column ? 10 : 160);
  const top = 12;
  const bot = H - 26;
  const NW = WINDOWS.length;
  const ya = cen(0) - 2.5;
  const yb = cen(NW - 1) + 2.5;
  const X = (y: number) => xL + ((y - ya) / (yb - ya)) * (xR - xL);
  // The scale follows the windows of 3 works or more that are not cut; wider intervals run off the top.
  const full = rows.map((r, i) => r.n >= FEW && !WINDOWS[i]![3]);
  const mx = Math.max(all.share, ...rows.filter((_, i) => full[i]).map((r) => r.ci[1]));
  const stp = mx > 0.45 ? 0.1 : mx > 0.2 ? 0.05 : 0.02;
  const nT = Math.max(1, Math.ceil(mx / stp));
  const ymax = nT * stp;
  const Y = (v: number) => bot - (Math.min(v, ymax) / ymax) * (bot - top);
  const every = (bot - top) / nT >= 18 ? 1 : 2;
  const xs = rows.map((_, i) => X(cen(i)));
  const line = rows.map((r, i): [number, number] => [xs[i]!, Y(r.share)]);
  const band = `${mono(rows.map((r, i): [number, number] => [xs[i]!, Y(r.ci[1])]), true)}${mono(rows.map((r, i): [number, number] => [xs[i]!, Y(r.ci[0])]).reverse(), false)}Z`;
  const ticks = column ? [1850, 1900, 1950, 2000] : Array.from({ length: 11 }, (_, k) => 1820 + k * 20);
  const xc = FIRST_CUT > 0 ? X((cen(FIRST_CUT - 1) + cen(FIRST_CUT)) / 2) : null;

  return (
    <section className="td-sec">
      <h2 className="sec">{t(lang, "tdTimeT")}</h2>
      <p className="sub">{t(lang, "tdTimeSub")}</p>
      <div className="td-tools">
        <p className="sub td-all">{t(lang, "tdTimeAll", sharePct(all.share, lang), formatNumber(all.k, lang), nWorks(all.n, lang))}</p>
        <button type="button" className="pill" onClick={() => setTable(!table)}>
          {t(lang, table ? "chartView" : "dataTable")}
        </button>
      </div>
      <div ref={box} className="td-time">
        {table ? (
          <div className="gp-wrap" role="region" tabIndex={0} aria-label={t(lang, "tdTimeT")}>
            <table className="dtab">
              <caption className="vh">{t(lang, "tdTimeT")}</caption>
              <thead>
                <tr>
                  <th scope="col">{t(lang, "windowCol")}</th>
                  <th scope="col">{t(lang, "worksTab")}</th>
                  <th scope="col">{t(lang, "tdTimeCol")}</th>
                  <th scope="col">{t(lang, "tdShareCol")}</th>
                  <th scope="col">{t(lang, "interval")}</th>
                  <th scope="col">{t(lang, "marksCol")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <th scope="row" className="n">
                      {wlab(i)}
                    </th>
                    <td className="n">{formatNumber(r.n, lang)}</td>
                    <td>
                      {r.k ? (
                        <button
                          type="button"
                          className="lnk n"
                          aria-label={`${wlab(i)}: ${t(lang, "tdTimeK", formatNumber(r.k, lang), nWorks(r.n, lang))}`}
                          onClick={(e) => {
                            const b = e.currentTarget.getBoundingClientRect();
                            list(i, b.right, b.top);
                          }}
                        >
                          {formatNumber(r.k, lang)}
                        </button>
                      ) : (
                        <span className="n">0</span>
                      )}
                    </td>
                    <td className="n">{value(i)}</td>
                    <td className="n">{range(i)}</td>
                    <td>{marks(i)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <svg width={W} height={H} role="img" aria-label={`${t(lang, "tdTimeT")}: ${t(lang, "tdTimeAll", sharePct(all.share, lang), formatNumber(all.k, lang), nWorks(all.n, lang))}`}>
            {Array.from({ length: nT + 1 }, (_, k) => {
              const y = r1(Y(k * stp));
              return (
                <g key={k}>
                  <line x1={xL} x2={xR} y1={y} y2={y} stroke={`rgba(232,237,242,${k ? 0.08 : 0.35})`} />
                  {k % every === 0 && (
                    <text x={xL - 8} y={r1(y + 4)} className="t12 n i3" textAnchor="end">
                      {formatNumber(Math.round(k * stp * 100), lang)}%
                    </text>
                  )}
                </g>
              );
            })}
            {rows.map((r, i) => {
              if (r.n >= FEW) return null;
              const a = Math.max(xs[0]!, X(cen(i) - 2.5));
              const b = Math.min(xs[NW - 1]!, X(cen(i) + 2.5));
              return b > a ? <rect key={i} x={r1(a)} y={top} width={r1(b - a)} height={r1(bot - top)} fill="url(#hatch)" pointerEvents="none" /> : null;
            })}
            {xc !== null && <line x1={r1(xc)} x2={r1(xc)} y1={top - 4} y2={bot + 4} stroke="#e8edf2" strokeWidth={1.5} strokeDasharray="1 3" strokeLinecap="round" />}
            <path d={band} fill="#e8edf2" fillOpacity={0.16} />
            <line x1={xL} x2={xR} y1={r1(Y(all.share))} y2={r1(Y(all.share))} stroke="#ece3d0" strokeWidth={1.2} strokeDasharray="5 4" />
            {!column && (
              <text x={xR + 10} y={r1(Y(all.share) + 4)} className="t12 i2">
                {t(lang, "tdTimeAllS", sharePct(all.share, lang))}
              </text>
            )}
            <path d={mono(line.slice(0, LAST_FULL + 1), true)} fill="none" stroke="#e8edf2" strokeWidth={2.4} />
            <path d={mono(line.slice(LAST_FULL), true)} fill="none" stroke="#e8edf2" strokeWidth={2.4} strokeOpacity={0.55} strokeDasharray="4 3" />
            {ticks.map((y) => (
              <g key={y}>
                <line x1={r1(X(y))} x2={r1(X(y))} y1={bot} y2={bot + 4} stroke="rgba(232,237,242,.45)" />
                <text x={r1(X(y))} y={bot + 18} className="t12 n i2" textAnchor="middle">
                  {y}
                </text>
              </g>
            ))}
            {rows.map((r, i) => {
              const a = i ? (xs[i - 1]! + xs[i]!) / 2 : xL;
              const b = i < NW - 1 ? (xs[i]! + xs[i + 1]!) / 2 : xR;
              return (
                <rect
                  key={`h${i}`}
                  x={r1(a)}
                  y={top - 6}
                  width={r1(b - a)}
                  height={r1(bot - top + 12)}
                  fill="transparent"
                  style={{ cursor: r.k ? "pointer" : undefined }}
                  data-tip={tipText(wlab(i), r.n ? `${value(i)} · ${t(lang, "ciRange", sharePct(r.ci[0], lang), sharePct(r.ci[1], lang))}` : "–", t(lang, "tdTimeK", formatNumber(r.k, lang), nWorks(r.n, lang)), marks(i), r.k > 0 && t(lang, "tdClick"))}
                  onClick={(e) => list(i, e.clientX, e.clientY)}
                />
              );
            })}
          </svg>
        )}
      </div>
    </section>
  );
}

// --- Stance and codes ---------------------------------------------------------------------------

/** The height of a row of the stance's bars, so that the zero lines of the rows meet. */
const BAR_ROW = 30;

/**
 * A group's mean on one axis, as a bar from zero in the stance palette, its value beside its end
 * (to the right of a positive bar, to the left of a negative one), on a scale of −2 to +2 with the
 * zero line across the row. The interval is in the tooltip.
 */
function Axis1({ m, w, lang }: { m: MetricMean | null; w: number; lang: Lang }) {
  const X = (v: number) => 8 + ((v + 2) / 4) * (w - 16);
  const neg = !!m && Math.round(m.mean * 10) < 0;
  return (
    <svg width={w} height={BAR_ROW} aria-hidden="true">
      {m && <rect x={r1(Math.min(X(0), X(m.mean)))} y={BAR_ROW / 2 - 7} width={r1(Math.max(1, Math.abs(X(m.mean) - X(0))))} height={14} fill={inkOf(m.mean)} />}
      <line x1={X(0)} x2={X(0)} y1={0} y2={BAR_ROW} stroke="rgba(232,237,242,.55)" />
      {m && (
        <text x={r1(X(m.mean) + (neg ? -5 : 5))} y={BAR_ROW / 2 + 4} textAnchor={neg ? "end" : "start"} className="t12 n i2">
          {mean1(m.mean, lang)}
        </text>
      )}
      {!m && (
        <text x={r1(X(0) + 5)} y={BAR_ROW / 2 + 4} className="t12 n i3">
          —
        </text>
      )}
    </svg>
  );
}

/** A mean as a screen reader hears it: its value, its interval and its works. */
const meanWords = (m: MetricMean, lang: Lang) => `${t(lang, "meanOf", mean1(m.mean, lang))} ± ${formatNumber(2 * m.se, lang, 2)}, ${nWorks(m.n, lang)}`;

function StanceDots({ kind, groups, whole, unknown, column, narrow, lang }: { kind: Kind; groups: Group[]; whole: Record<Axis, MetricMean | null>; unknown: number; column: boolean; narrow: boolean; lang: Lang }) {
  const w = column ? 180 : narrow ? 150 : 210;
  const head = t(lang, kind === "traditions" ? "tdTraditions" : kind === "women" ? "tdWomen" : "tdMovements");
  return (
    <section className="td-sec">
      <h2 className="sec">{t(lang, "tdStanceT")}</h2>
      <p className="sub">{t(lang, "tdStanceSub")}</p>
      {unknown > 0 && <p className="sub">{t(lang, "horizonOut", unknown)}</p>}
      <table className={`td-dots${column ? " col" : ""}`}>
        <caption className="vh">{`${t(lang, "tdStanceT")}: ${head}`}</caption>
        <thead>
          <tr>
            <th scope="col">{head}</th>
            {AXES.map((a) => (
              <th key={a} scope="col">
                <b>{t(lang, AXIS_NAME[a])}</b>
                <span>
                  {label(lang, "stanceEnd", `${a}0`)} −2 … +2 {label(lang, "stanceEnd", `${a}1`)}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="td-whole">
            <th scope="row">{t(lang, "tdWhole")}</th>
            {AXES.map((a) => (
              <td key={a}>
                {column && <span className="td-axl">{t(lang, AXIS_NAME[a])}</span>}
                <Axis1 m={whole[a]} w={w} lang={lang} />
                {whole[a] && <span className="vh">{meanWords(whole[a]!, lang)}</span>}
              </td>
            ))}
          </tr>
          {groups.map((g) => (
            <tr key={g.id}>
              <th scope="row">
                <GroupName kind={kind} id={g.id} lang={lang} /> <span className="n">{formatNumber(g.works.length, lang)}</span>
              </th>
              {AXES.map((a) => {
                const m = g.stance[a];
                return (
                  <td key={a} data-tip={m ? tipText(`${groupName(kind, g.id, lang)} · ${t(lang, AXIS_NAME[a])}`, `${t(lang, "meanOf", mean1(m.mean, lang))} ± ${formatNumber(2 * m.se, lang, 2)}`, nWorks(m.n, lang)) : undefined}>
                    {column && <span className="td-axl">{t(lang, AXIS_NAME[a])}</span>}
                    <Axis1 m={m} w={w} lang={lang} />
                    <span className="vh">{m ? meanWords(m, lang) : t(lang, "tdNoMean")}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** The two bars of a theme: its share in the group (or the canon), and in what it is compared with. */
const BAR_A = "#5ec4c0";
const BAR_B = "#8d9aa8";

// --- Over time ----------------------------------------------------------------------------------

const isAnglo = (w: AppWork) => w.traditions[0] === "anglophone";
/** The anglophone works in the grey of what a group is compared with, the other traditions in the group's teal. */
const SPLIT_INK = [BAR_B, BAR_A] as const;
type OpenSplit = (p: Period, g: 0 | 1, axis: Axis, x: number, y: number) => void;

/**
 * One axis: the mean of the anglophone works and of the other traditions, period by period, as two
 * lines on −2 to +2; each mean a dot that lists its works, hatched below 3 of them; the period cut at
 * the present after a dotted line.
 */
function SplitChart({ rows, axis, width, open, lang }: { rows: SplitRow[]; axis: Axis; width: number; open: OpenSplit; lang: Lang }) {
  const W = width;
  const xL = 30;
  const xR = W - 8;
  const top = 10;
  const bot = 170;
  const X = (k: number) => xL + ((k + 0.5) / rows.length) * (xR - xL);
  const Y = (v: number) => top + ((2 - v) / 4) * (bot - top);
  const colW = (xR - xL) / rows.length;
  const every = colW < 40 ? 2 : 1;
  const cut = rows.findIndex((r) => WINDOWS[r.p.i]![3]);
  const name = t(lang, AXIS_NAME[axis]);
  const group = (g: 0 | 1) => (g === 0 ? groupName("traditions", "anglophone", lang) : t(lang, "tdOthers"));
  return (
    <figure className="td-split">
      <figcaption className="tb-h">
        {name}{" "}
        <span className="td-ends">
          {label(lang, "stanceEnd", `${axis}0`)} −2 … +2 {label(lang, "stanceEnd", `${axis}1`)}
        </span>
      </figcaption>
      {/* A group, not an image: its dots are buttons, each listing its works. */}
      <svg width={W} height={bot + 26} role="group" aria-label={`${name}: ${t(lang, "tdOverT")}`}>
        {[-2, -1, 0, 1, 2].map((v) => (
          <g key={v} aria-hidden="true">
            <line x1={xL} x2={xR} y1={r1(Y(v))} y2={r1(Y(v))} stroke={`rgba(232,237,242,${v ? 0.08 : 0.35})`} />
            <text x={xL - 6} y={r1(Y(v) + 4)} className="t12 n i3" textAnchor="end">
              {v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0"}
            </text>
          </g>
        ))}
        {cut > 0 && <line x1={r1(X(cut) - colW / 2)} x2={r1(X(cut) - colW / 2)} y1={top - 4} y2={bot + 4} stroke="#e8edf2" strokeWidth={1.5} strokeDasharray="1 3" strokeLinecap="round" pointerEvents="none" />}
        {([0, 1] as const).map((g) => {
          let d = "";
          rows.forEach((r, k) => {
            const m = r.m[axis][g];
            if (!m) return;
            d += `${k && rows[k - 1]!.m[axis][g] ? "L" : "M"}${r1(X(k))},${r1(Y(m.mean))}`;
          });
          return <path key={g} d={d} fill="none" stroke={SPLIT_INK[g]} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />;
        })}
        {rows.map((r, k) =>
          ([0, 1] as const).map((g) => {
            const m = r.m[axis][g];
            if (!m) return null;
            const x = r1(X(k));
            const y = r1(Y(m.mean));
            return (
              <g
                key={`${k}${g}`}
                className="st-pt"
                data-group={g ? "other" : "anglophone"}
                tabIndex={0}
                role="button"
                aria-label={`${group(g)} · ${plab(r.p, lang)}: ${t(lang, "meanOf", mean1(m.mean, lang))}, ${nWorks(m.n, lang)}`}
                data-tip={tipText(`${group(g)} · ${plab(r.p, lang)}`, `${t(lang, "meanOf", mean1(m.mean, lang))} ± ${formatNumber(m.se, lang, 2)}`, nWorks(m.n, lang), t(lang, "clickCell"))}
                onClick={(e) => open(r.p, g, axis, e.clientX, e.clientY)}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  const b = e.currentTarget.getBoundingClientRect();
                  open(r.p, g, axis, b.right, b.top);
                }}
              >
                <circle cx={x} cy={y} r={4.5} fill={SPLIT_INK[g]} stroke="#121a23" strokeWidth={1.4} />
                {m.n < FEW && <circle cx={x} cy={y} r={3.8} fill="url(#hatchDark)" />}
              </g>
            );
          }),
        )}
        {rows.map((r, k) =>
          k % every ? null : (
            <text key={r.p.start} x={r1(X(k))} y={bot + 18} className="t12 n i2" textAnchor="middle" aria-hidden="true">
              {r.p.early ? `<${r.p.to}` : r.p.start}
            </text>
          ),
        )}
      </svg>
      {/* The chart's numbers for a screen reader, in a hidden block (a table grows to its content). */}
      <div className="vh">
        <table>
          <caption>{`${name}: ${t(lang, "tdOverT")}`}</caption>
          <thead>
            <tr>
              <th scope="col">{t(lang, "periodCol")}</th>
              <th scope="col">{group(0)}</th>
              <th scope="col">{group(1)}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.p.start}>
                <th scope="row">{plab(r.p, lang)}</th>
                {([0, 1] as const).map((g) => {
                  const m = r.m[axis][g];
                  return <td key={g}>{m ? `${mean1(m.mean, lang)}, ${nWorks(m.n, lang)}` : "—"}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/**
 * The anglophone works against every other tradition together, period by period, on the three axes:
 * the traditions one by one are too small to follow through the periods. Over the works that pass
 * the filters; under a filter the horizon waits for the spoilers, as on the Stance screen.
 */
function OverTime({ works, column, open, lang }: { works: AppWork[]; column: boolean; open: OpenList; lang: Lang }) {
  const { addr, spoilers, setSpoilers } = useApp();
  const box = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState(0);
  // The charts take the width the grid gives them; the grid's width does not depend on them.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setBoxW(el.clientWidth);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const rows = useMemo(() => splitRows(works, isAnglo), [works]);
  const hideHorizon = filtersActive(addr.filters) > 0 && !spoilers;
  const GAP = 28;
  const w = Math.floor(column ? boxW : (boxW - 2 * GAP) / 3);
  const pick = useCallback<OpenSplit>(
    (p, g, a, x, y) => {
      const list = works.filter((wk) => inPeriod(wk, p) && isAnglo(wk) === (g === 0) && !(a === "horizon" && wk.stance.horizonUnknown));
      const hidden = a === "horizon" && !spoilers;
      open({
        title: `${g === 0 ? groupName("traditions", "anglophone", lang) : t(lang, "tdOthers")} · ${plab(p, lang)}`,
        sub: `${t(lang, AXIS_NAME[a])} · ${nWorks(list.length, lang)}`,
        works: list,
        x,
        y,
        after: (wk) => <StanceValue v={wk.stance[a]} hidden={hidden} unknown={a === "horizon" && wk.stance.horizonUnknown} lang={lang} />,
        note: hidden ? t(lang, "spoilerNote") : undefined,
      });
    },
    [works, spoilers, open, lang],
  );
  return (
    <section className="td-sec td-wide">
      <h2 className="sec">{t(lang, "tdOverT")}</h2>
      <p className="sub">{t(lang, "tdOverSub")}</p>
      <BarKey a={t(lang, "tdOthers")} b={groupName("traditions", "anglophone", lang)} />
      <div className={`td-split3${column ? " col" : ""}`} ref={box}>
        {w > 0 &&
          AXES.map((a) =>
            a === "horizon" && hideHorizon ? (
              <div key={a} className="st-hidden">
                <p>{t(lang, "stAllHidden")}</p>
                <button type="button" className="pill sm" onClick={() => setSpoilers(true)}>
                  {t(lang, "showSpoilers")}
                </button>
              </div>
            ) : (
              <SplitChart key={a} rows={rows} axis={a} width={w} open={pick} lang={lang} />
            ),
          )}
      </div>
    </section>
  );
}
type ThemeRow = { c: string; a: number; b: number; pick: (x: number, y: number) => void; words: string };

/** The key of the two bars, above a section's charts. */
function BarKey({ a, b }: { a: string; b: string }) {
  return (
    <p className="tb-key">
      <span>
        <i style={{ background: BAR_A }} />
        {a}
      </span>
      <span>
        <i style={{ background: BAR_B }} />
        {b}
      </span>
    </p>
  );
}

/**
 * A group's themes as bars, two to a theme, each with its share beside its end; all the charts of a
 * section share one scale (`max`), so that a bar reads against the bars of the other groups. A
 * theme is a button that lists its works.
 */
function ThemeBars({ title, n, rows, max, width, lang }: { title: ReactNode; n?: number; rows: ThemeRow[]; max: number; width: number; lang: Lang }) {
  const room = width - 44;
  const len = (v: number) => Math.max(1, (v / max) * room);
  return (
    <div className="tb">
      <h3 className="tb-h">
        {title} {n !== undefined && <span className="n">{formatNumber(n, lang)}</span>}
      </h3>
      {rows.length ? (
        <ul>
          {rows.map((x) => {
            const code = DATA.codes[x.c]!;
            return (
              <li key={x.c}>
                <button
                  type="button"
                  className="tb-row td-code"
                  aria-label={`${localize(code.label, lang)}: ${x.words}`}
                  data-tip={tipText(localize(code.label, lang), x.words, untranslated(code.label, lang) && t(lang, "untr"), t(lang, "tdClick"))}
                  onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    x.pick(r.right, r.top);
                  }}
                >
                  <span className="tb-l">
                    <Loc text={code.label} lang={lang} />
                  </span>
                  <svg width={width} height={28} aria-hidden="true">
                    <rect x={0} y={2} width={r1(len(x.a))} height={11} fill={BAR_A} />
                    <text x={r1(len(x.a) + 5)} y={11.5} className="t12 n i2">
                      {sharePct(x.a, lang)}
                    </text>
                    <rect x={0} y={15} width={r1(len(x.b))} height={11} fill={BAR_B} />
                    <text x={r1(len(x.b) + 5)} y={24.5} className="t12 n i3">
                      {sharePct(x.b, lang)}
                    </text>
                    <line x1={0.5} x2={0.5} y1={0} y2={28} stroke="rgba(232,237,242,.55)" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="td-none">{t(lang, "tdNone")}</p>
      )}
    </div>
  );
}

function Distinct({ kind, groups, open, column, lang }: { kind: Kind; groups: Group[]; open: OpenList; column: boolean; lang: Lang }) {
  const { passing } = useApp();
  const marked = useMemo(() => markedOf(groups, passing), [groups, passing]);
  // The text reads its example off the most marked theme shown, so that it says what a chip says.
  const ex = groups
    .map((g) => ({ g, x: marked.get(g.id)?.[0] }))
    .filter((e) => e.x)
    .sort((a, b) => b.x!.share / b.x!.base - a.x!.share / a.x!.base)[0];
  const pct = sharePct;
  // One scale for every group's chart: the largest share shown, in a group or in all the works.
  const max = Math.max(0.01, ...[...marked.values()].flat().flatMap((x) => [x.share, x.base]));
  return (
    <section className="td-sec td-wide">
      <h2 className="sec">{t(lang, "tdCodesT")}</h2>
      <p className="sub">{t(lang, "tdCodesSub")}</p>
      {ex?.x && <p className="sub">{t(lang, "tdExample", localize(DATA.codes[ex.x.c]!.label, lang), pct(ex.x.share, lang), groupName(kind, ex.g.id, lang), pct(ex.x.base, lang), formatNumber(ex.x.share / ex.x.base, lang, 1))}</p>}
      <BarKey a={t(lang, "tdBarGroup")} b={t(lang, "tdKeyWhole")} />
      <div className="tb-grid">
        {groups.map((g) => (
          <ThemeBars
            key={g.id}
            title={<GroupName kind={kind} id={g.id} lang={lang} />}
            n={g.works.length}
            max={max}
            width={150}
            lang={lang}
            rows={(marked.get(g.id) ?? []).map((x) => ({
              c: x.c,
              a: x.share,
              b: x.base,
              words: `${t(lang, "tdShareVs", pct(x.share, lang), pct(x.base, lang))}; ${t(lang, "tdTimes", formatNumber(x.share / x.base, lang, 1))} · ${nWorks(x.k, lang)}`,
              pick: (px: number, py: number) => {
                const works = g.works.filter((w) => themesOf(w).has(x.c));
                open({ title: `${groupName(kind, g.id, lang)} · ${localize(DATA.codes[x.c]!.label, lang)}`, sub: nWorks(works.length, lang), works, x: px, y: py });
              },
            }))}
          />
        ))}
      </div>
    </section>
  );
}

/** In one column the comparisons go by their short names, which their accessible names begin with. */
function KindSwitch({ kind, short, lang }: { kind: View; short: boolean; lang: Lang }) {
  const { go } = useApp();
  const name = (k: View) => t(lang, k === "traditions" ? "tdTraditions" : k === "women" ? (short ? "tdWomenS" : "tdWomen") : k === "movements" ? "tdMovements" : short ? "tdCanonS" : "tdCanon");
  return (
    <div className="ctl" role="group" aria-label={t(lang, "tdCompare")}>
      {/* In one column the four comparisons take the row: the label stays only as the group's name. */}
      {!short && (
        <span className="ctl-l" aria-hidden="true">
          {t(lang, "tdCompare")}
        </span>
      )}
      <div className={`seg${short ? " tight" : ""}`}>
        {VIEWS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            aria-label={short && k === "women" ? t(lang, "tdWomen") : short && k === "canon" ? t(lang, "tdCanon") : undefined}
            onClick={() => go({ sub: k === "traditions" ? null : k }, { replace: true })}
          >
            {name(k)}
          </button>
        ))}
      </div>
    </div>
  );
}

// --- Canon and finalists ------------------------------------------------------------------------

const SET_NAME = { canon: "tdSetCanon", canonFinalists: "tdSetCanonFin", canonNever: "tdSetCanonNever", outside: "tdSetOutside" } as const;
/** The canon's works, as the metrics take them: the anglophone novels and fix-ups since 1953. */
const CANON_WORKS = DATA.works.filter((w) => w.year >= 1953 && w.traditions[0] === "anglophone" && (w.format === "novel" || w.format === "fix-up"));

/**
 * The anglophone canon against the Hugo and Nebula finalists outside the map (findings, question 7):
 * the sets' stance, and the themes whose share differs most. Fixed sets, read from the metrics: the
 * finalists outside have no records in the map, so the view does not follow the filters. In the
 * essay it is a figure, under a part's heading: its own headings go a level down.
 */
export function CanonView({ column, narrow, open, lang, level = 2 }: { column: boolean; narrow: boolean; open: OpenList; lang: Lang; level?: 2 | 3 }) {
  const H = level === 3 ? "h3" : "h2";
  const sets = METRICS.canon.sets;
  const canon = sets.find((s) => s.id === "canon")!;
  const outside = sets.find((s) => s.id === "outside")!;
  const w = column ? 180 : narrow ? 150 : 210;
  const diffs = METRICS.canon.themes.map(([c, a, b]) => ({ c, a, b, d: a - b }));
  const lists = [
    { key: "tdMoreCanon" as const, items: [...diffs].filter((x) => x.d > 0).sort((p, q) => q.d - p.d).slice(0, 6) },
    { key: "tdMoreOutside" as const, items: [...diffs].filter((x) => x.d < 0).sort((p, q) => p.d - q.d).slice(0, 6) },
  ];
  // One scale for both charts, so that their bars read against each other.
  const max = Math.max(0.01, ...lists.flatMap((l) => l.items.flatMap((x) => [x.a, x.b])));
  return (
    <>
      <section className="td-sec">
        <H className="sec">{t(lang, "tdStanceT")}</H>
        <p className="sub">{t(lang, "tdCanonStanceSub", formatNumber(outside.horizonUnknown, lang), formatNumber(outside.n, lang), formatNumber(canon.horizonUnknown, lang), formatNumber(canon.n, lang))}</p>
        <table className={`td-dots${column ? " col" : ""}`}>
          <caption className="vh">{`${t(lang, "tdStanceT")}: ${t(lang, "tdCanon")}`}</caption>
          <thead>
            <tr>
              <th scope="col">{t(lang, "tdSets")}</th>
              {AXES.map((a) => (
                <th key={a} scope="col">
                  <b>{t(lang, AXIS_NAME[a])}</b>
                  <span>
                    {label(lang, "stanceEnd", `${a}0`)} −2 … +2 {label(lang, "stanceEnd", `${a}1`)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sets.map((s) => (
              <tr key={s.id} className={s.id === "canon" ? "td-whole" : undefined}>
                <th scope="row">
                  {t(lang, SET_NAME[s.id])} <span className="n">{formatNumber(s.n, lang)}</span>
                </th>
                {AXES.map((a) => {
                  const m = s.stance[a];
                  return (
                    <td key={a} data-tip={m ? tipText(`${t(lang, SET_NAME[s.id])} · ${t(lang, AXIS_NAME[a])}`, `${t(lang, "meanOf", mean1(m.mean, lang))} ± ${formatNumber(2 * m.se, lang, 2)}`, nWorks(m.n, lang)) : undefined}>
                      {column && <span className="td-axl">{t(lang, AXIS_NAME[a])}</span>}
                      <Axis1 m={m} w={w} lang={lang} />
                      <span className="vh">{m ? meanWords(m, lang) : t(lang, "tdNoMean")}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="td-sec td-wide">
        <H className="sec">{t(lang, "tdCanonCodesT")}</H>
        <p className="sub">{t(lang, "tdCanonCodesSub")}</p>
        <BarKey a={t(lang, "tdBarCanon")} b={t(lang, "tdBarOutside")} />
        <div className="tb-grid">
          {lists.map((l) => (
            <ThemeBars
              key={l.key}
              title={t(lang, l.key)}
              max={max}
              width={150}
              lang={lang}
              rows={l.items.map((x) => ({
                c: x.c,
                a: x.a,
                b: x.b,
                words: t(lang, "tdCanonVs", sharePct(x.a, lang), sharePct(x.b, lang)),
                pick: (px: number, py: number) => {
                  const works = CANON_WORKS.filter((wk) => themesOf(wk).has(x.c));
                  open({ title: `${t(lang, "tdSetCanon")} · ${localize(DATA.codes[x.c]!.label, lang)}`, sub: nWorks(works.length, lang), works, x: px, y: py });
                },
              }))}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export function Traditions() {
  const { addr, phone, passing, spoilers } = useApp();
  const lang = addr.lang;
  const view: View = addr.sub === "women" || addr.sub === "movements" || addr.sub === "canon" ? addr.sub : "traditions";
  // The groups compared live; the canon's view reads its fixed sets apart and takes the traditions' place here.
  const kind: Kind = view === "canon" ? "traditions" : view;
  const sw = useScreenWidth();
  const column = phone || sw < 1000;
  const [period, setPeriod] = useState<Period | null>(null);
  const [picked, setHl] = useState<string | null>(null);
  const [table, setTable] = useState(false);
  const [list, setList] = useState<WorkListOpen | null>(null);
  const close = useCallback(() => setList(null), []);
  const works = useMemo(() => (period ? passing.filter((w) => inPeriod(w, period)) : passing), [passing, period]);
  // A tradition picked out that has no work in the period, or under the filters, is let go.
  // In one column there is no map to pick a tradition out on: the pick lets go.
  const hl = !column && picked && works.some((w) => w.traditions[0] === picked) ? picked : null;
  const places = useMemo(() => placesOf(works, hl), [works, hl]);
  const mapW = Math.max(480, Math.min(1180, sw - 80 - 300 - 36));
  const info = SCREEN_INFO.traditions;
  const sub = view === "canon" ? "tdSubC" : kind === "traditions" ? "tdSubT" : kind === "women" ? "tdSubW" : "tdSubM";
  const mine = hl ? places.filter((p) => p.mine.length) : [];
  const mapShown = !column && !table;
  // The groups, their stance and all the works' stance, over the works that pass the filters.
  const groups = useMemo(() => groupsOf(passing, kind), [passing, kind]);
  // All the works' horizon over fewer than 3 of them would tell their endings: it waits for the spoilers.
  const whole = useMemo(() => {
    const w = wholeOf(passing);
    return !spoilers && w.horizon && w.horizon.n < FEW ? { ...w, horizon: null } : w;
  }, [passing, spoilers]);
  const unknown = useMemo(() => passing.filter((w) => w.stance.horizonUnknown).length, [passing]);
  return (
    <>
      <ControlBar spoilers={false}>
        <KindSwitch kind={view} short={column} lang={lang} />
      </ControlBar>
      <main id="main" className={`screen td${column ? " col" : ""}`} tabIndex={-1} data-screen="traditions">
        <div className="scr-head">
          <h1 className="sec">{info.name[lang]}</h1>
          <p className="sub">{t(lang, sub)}</p>
          {view === "canon" ? <p className="sub">{t(lang, "tdCanonFixed")}</p> : filtersActive(addr.filters) > 0 && <p className="sub">{t(lang, "tdFiltered")}</p>}
        </div>
        {view === "canon" && <CanonView column={column} narrow={sw < 1300} open={setList} lang={lang} />}
        {view === "traditions" && (
          <section className="td-sec">
            <h2 className="sec">{t(lang, "tdMapT")}</h2>
            <p className="sub">{t(lang, column ? "tdListSub" : "tdMapSub")}</p>
            <div className="td-tools">
              <PeriodChips period={period} setPeriod={setPeriod} lang={lang} />
              {!column && (
                <button type="button" className="pill" onClick={() => setTable(!table)}>
                  {t(lang, table ? "chartView" : "dataTable")}
                </button>
              )}
            </div>
            <div className="td-mapgrid">
              {mapShown ? <WorldMap places={places} hl={hl} width={mapW} open={setList} lang={lang} /> : <PlaceTable places={places} hl={column ? null : hl} open={setList} lang={lang} />}
              <div className="td-side">
                <p className="td-count n">{nWorks(works.length, lang)}</p>
                <TraditionList works={works} hl={hl} setHl={setHl} open={setList} lists={column} lang={lang} />
              </div>
            </div>
            <p className="vh" aria-live="polite">
              {hl ? t(lang, "tdPicked", groupName("traditions", hl, lang), nWorks(mine.reduce((a, p) => a + p.mine.length, 0), lang), formatNumber(mine.length, lang)) : ""}
            </p>
            {mapShown && <p className="td-credit">{t(lang, "tdCredit")}</p>}
          </section>
        )}
        {view === "women" &&
          (addr.filters.w ? (
            <p className="sub td-sec">{t(lang, "tdTimeW")}</p>
          ) : (
            <WomenTime works={passing} open={setList} column={column} lang={lang} />
          ))}
        {view === "canon" ? null : groups.length ? (
          <>
            <StanceDots kind={kind} groups={groups} whole={whole} unknown={unknown} column={column} narrow={sw < 1300} lang={lang} />
            {view === "traditions" && <OverTime works={passing} column={column} open={setList} lang={lang} />}
            <Distinct kind={kind} groups={groups} open={setList} column={column} lang={lang} />
          </>
        ) : (
          <p className="sub td-sec">{t(lang, "tdNoGroups")}</p>
        )}
      </main>
      <Legend kind="traditions" map={view === "traditions" && mapShown} few={!!hl} />
      {list && <WorkList list={list} onClose={close} />}
    </>
  );
}
