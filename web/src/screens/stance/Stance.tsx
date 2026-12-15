// The stance (docs/interface.md, "Stance"), in two views (`#/<lang>/stance[/themes]`). All the
// works: the mean of every work in each period on the three axes at once, as lines, the main finding
// of the map (docs/findings.md, "Stance"); each work counts once. By theme: a heat map of theme by
// period on one axis at a time,
// each cell in the stance palette with its mean, its number of works in its tooltip; the cells of
// fewer than 3 works are left out unless the reader shows them, hatched (`few`). The map is itself
// a table, so a screen reader reads it as one. A cell
// lists its works with their stance; the horizon of each work is a spoiler and stays hidden until
// shown. Below 1,200 px, beside the work panel and on the phone: one theme at a time, as a line.

import { memo, useCallback, useMemo, useRef, useState, type CSSProperties } from "react";

import { ControlBar, FilterSidebar, Legend } from "../../components/Controls.tsx";
import { Loc, StanceValue } from "../../components/ui.tsx";
import { WorkList, type WorkListOpen } from "../../components/WorkList.tsx";
import type { AppWork } from "../../data/app-data.ts";
import type { Axis, MetricMean } from "../../data/app-metrics.ts";
import { DATA, GROUP_INK, METRICS, STANCE_INK } from "../../data/store.ts";
import { formatNumber, label, localize, t, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { AXES, filtersActive } from "../../state/address.ts";
import { SCREEN_INFO } from "../screens.ts";
import { r1 } from "../timeline/geometry.ts";
import { WINDOWS, wlab } from "../timeline/mix.ts";
import { useScreenWidth } from "../river/River.tsx";
import { codesOf, FEW, inPeriod, overallRows, stanceTable, type Cell, type Period, type Row, type Table } from "./table.ts";

export const AXIS_NAME = { society: "societyAx", novum: "novumAx", horizon: "horizonAx" } as const;
const AXIS_DESC = { society: "descSociety", novum: "descNovum", horizon: "descHorizon" } as const;
const AXIS_SHORT = { society: "stSoc", novum: "stNov", horizon: "stHor" } as const;

type Open = (code: string, p: Period, x: number, y: number) => void;

/** A mean between two steps of the palette takes the colour between them. */
export function inkOf(mean: number): string {
  const p = Math.max(0, Math.min(4, mean + 2));
  const a = Math.floor(p);
  const b = Math.min(4, a + 1);
  const f = p - a;
  const hex = (c: string) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16));
  const [x, y] = [hex(STANCE_INK[a]!), hex(STANCE_INK[b]!)];
  return `#${x.map((v, k) => Math.round(v + (y[k]! - v) * f).toString(16).padStart(2, "0")).join("")}`;
}

const mean1 = (v: number, lang: Lang) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${formatNumber(Math.abs(v), lang, 1)}`;
const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
/** A period's name: its years, or "before 1830" for the first, which gathers every work before. */
export const plab = (p: Period, lang: Lang) => (p.early ? t(lang, "beforeY", p.to) : wlab(p.i));
/** The mean, and its standard error where there is more than one work. */
const meanSe = (cell: Cell, lang: Lang) => `${t(lang, "meanOf", mean1(cell.mean, lang))}${cell.n > 1 ? ` ± ${formatNumber(cell.se, lang, 2)}` : ""}`;
/** The works of a cell, and whether they are too few to read alone. */
const worksOf = (cell: Cell, lang: Lang) => `${nWorks(cell.n, lang)}${cell.n < FEW ? `, ${t(lang, "fewCell")}` : ""}`;
/** The cell's ink, also as --c, so that the mean on a hatched cell keeps a halo of the same ink. */
const inkStyle = (mean: number) => {
  const c = inkOf(mean);
  return { backgroundColor: c, "--c": c } as CSSProperties;
};

/** Whether the sign of a theme's stance held in the robustness check; absent when no finding was made. */
const SIGN_HELD = new Map(METRICS.robustness.findings.filter((f) => f.kind === "stance").map((f) => [f.id, f.robust]));

/**
 * Whether a work counts for a theme, by the rule of the metrics (scripts/lib/metrics.ts, codesOf):
 * its novum codes, and its questions of weight 2 or more. The horizon leaves out unknown endings.
 */
const counts = (w: AppWork, code: string, axis: Axis) => codesOf(w).has(code) && !(axis === "horizon" && w.stance.horizonUnknown);

/** The views: all the works on the three axes (the address without a view), or by theme. */
type View = "all" | "themes";

function ViewSwitch({ view }: { view: View }) {
  const { addr, go } = useApp();
  const lang = addr.lang;
  return (
    <div className="ctl" role="group" aria-label={t(lang, "stViewL")}>
      <span className="ctl-l" aria-hidden="true">
        {t(lang, "stViewL")}
      </span>
      <div className="seg">
        <button type="button" aria-pressed={view === "all"} onClick={() => go({ sub: null }, { replace: true })}>
          {t(lang, "stViewAll")}
        </button>
        <button type="button" aria-pressed={view === "themes"} onClick={() => go({ sub: "themes" }, { replace: true })}>
          {t(lang, "stViewThemes")}
        </button>
      </div>
    </div>
  );
}

/**
 * Each axis by its colour (docs/visual-system.md, "The three axes"), not the stance palette, which
 * the heat map keeps for the value: the line's height already says the value. Three hues that stay
 * apart for the colour-blind, by lightness too, and none of the palette's orange or blue.
 */
export const AXIS_INK: Record<Axis, string> = { society: "#f0e442", novum: "#9e7bd8", horizon: "#5ec4c0" };

export type OpenAll = (p: Period, axis: Axis, x: number, y: number) => void;

/** All the works: the three axes by period, each mean a dot on its axis's line; also the essay's figure. */
export function Overview({ rows, width, hideHorizon, open }: { rows: Row[]; width: number; hideHorizon: boolean; open: OpenAll }) {
  const { addr, setSpoilers } = useApp();
  const lang = addr.lang;
  const axes = AXES.filter((a) => !(a === "horizon" && hideHorizon));
  if (!rows.length) return <p className="stage">{t(lang, "noMatch")}</p>;
  const W = width;
  const xL = 40;
  const xR = W - (width < 600 ? 74 : 104);
  const top = 16;
  const bot = width < 600 ? 230 : 300;
  const X = (k: number) => xL + ((k + 0.5) / rows.length) * (xR - xL);
  const Y = (v: number) => top + ((2 - v) / 4) * (bot - top);
  const colW = (xR - xL) / rows.length;
  // Each line's name at its right end, kept 14 px from the next.
  const ends = axes
    .map((a) => {
      const k = rows.map((r) => !!r.m[a]).lastIndexOf(true);
      return k < 0 ? null : { a, y: Y(rows[k]!.m[a]!.mean) };
    })
    .filter((e): e is { a: Axis; y: number } => !!e)
    .sort((p, q) => p.y - q.y);
  ends.forEach((e, i) => {
    if (i && e.y - ends[i - 1]!.y < 14) e.y = ends[i - 1]!.y + 14;
  });
  const cut = rows.findIndex((r) => WINDOWS[r.p.i]![3]);
  return (
    <div className="st-all">
      <ul className="st-keys">
        {AXES.map((a) => (
          <li key={a} className={a === "horizon" && hideHorizon ? "off" : undefined}>
            <svg width={34} height={12} aria-hidden="true">
              <line x1={2} x2={32} y1={6} y2={6} stroke={AXIS_INK[a]} strokeWidth={2.4} strokeLinecap="round" />
              <circle cx={17} cy={6} r={4} fill={AXIS_INK[a]} stroke="#121a23" strokeWidth={1.2} />
            </svg>
            <b>{t(lang, AXIS_SHORT[a])}</b> {t(lang, AXIS_NAME[a])}
          </li>
        ))}
      </ul>
      {hideHorizon && (
        <div className="st-hidden">
          <p>{t(lang, "stAllHidden")}</p>
          <button type="button" className="pill sm" onClick={() => setSpoilers(true)}>
            {t(lang, "showSpoilers")}
          </button>
        </div>
      )}
      {/* A group, not an image: its dots are buttons, each listing its works. */}
      <svg width={W} height={bot + 48} role="group" aria-label={t(lang, "stAllChart")}>
        {[-2, -1, 0, 1, 2].map((v) => (
          <g key={v}>
            <line x1={xL} x2={xR} y1={r1(Y(v))} y2={r1(Y(v))} stroke={`rgba(232,237,242,${v ? 0.08 : 0.35})`} />
            <text x={xL - 8} y={r1(Y(v) + 4)} className="t12 n i3" textAnchor="end">
              {v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0"}
            </text>
          </g>
        ))}
        {cut > 0 && <line x1={r1(X(cut) - colW / 2)} x2={r1(X(cut) - colW / 2)} y1={top - 6} y2={bot + 4} stroke="#e8edf2" strokeWidth={1.5} strokeDasharray="1 3" strokeLinecap="round" pointerEvents="none" />}
        {axes.map((a) => {
          let d = "";
          rows.forEach((r, k) => {
            const m = r.m[a];
            if (!m) return;
            d += `${k && rows[k - 1]!.m[a] ? "L" : "M"}${r1(X(k))},${r1(Y(m.mean))}`;
          });
          return <path key={a} d={d} fill="none" stroke={AXIS_INK[a]} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />;
        })}
        {rows.map((r, k) =>
          axes.map((a) => {
            const m = r.m[a];
            if (!m) return null;
            const x = r1(X(k));
            return (
              <g
                key={`${k}${a}`}
                className="st-pt"
                data-axis={a}
                data-n={m.n}
                tabIndex={0}
                role="button"
                aria-label={`${plab(r.p, lang)} · ${t(lang, AXIS_NAME[a])}: ${t(lang, "meanOf", mean1(m.mean, lang))}, ${worksOf(m, lang)}`}
                onClick={(e) => open(r.p, a, e.clientX, e.clientY)}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  const b = e.currentTarget.getBoundingClientRect();
                  open(r.p, a, b.right, b.top);
                }}
                data-tip={`${plab(r.p, lang)} · ${t(lang, AXIS_NAME[a])}|${meanSe(m, lang)}|${worksOf(m, lang)}|${t(lang, "clickCell")}`}
              >
                <circle cx={x} cy={r1(Y(m.mean))} r={5} fill={AXIS_INK[a]} stroke="#121a23" strokeWidth={1.5} />
                {m.n < FEW && <circle cx={x} cy={r1(Y(m.mean))} r={4.2} fill="url(#hatchDark)" />}
              </g>
            );
          }),
        )}
        {ends.map((e) => (
          <text key={e.a} x={xR + 12} y={r1(e.y + 4)} className="t12" fill={AXIS_INK[e.a]}>
            {t(lang, AXIS_SHORT[e.a])}
          </text>
        ))}
        {rows.map((r, k) => (
          <g key={r.p.start}>
            <text x={r1(X(k))} y={bot + 20} className="t12 n i2" textAnchor="middle">
              {width < 600 && k % 2 ? "" : r.p.early ? `<${r.p.to}` : r.p.start}
            </text>
            <text x={r1(X(k))} y={bot + 38} className="t12 n i3" textAnchor="middle">
              {width < 600 && k % 2 ? "" : r.n}
            </text>
          </g>
        ))}
      </svg>
      {/* The chart's numbers for a screen reader, which the chart itself gives the eye; in a hidden
          block, since a table grows to its content whatever its width. */}
      <div className="vh">
      <table>
        <caption>{t(lang, "stAllChart")}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "periodCol")}</th>
            {AXES.map((a) => (
              <th key={a} scope="col">
                {t(lang, AXIS_SHORT[a])}
              </th>
            ))}
            <th scope="col">{t(lang, "worksTab")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.p.start}>
              <th scope="row" className="n">
                {plab(r.p, lang)}
              </th>
              {AXES.map((a) => {
                const m = r.m[a];
                return (
                  <td key={a}>{!m || (a === "horizon" && hideHorizon) ? "—" : `${mean1(m.mean, lang)}${m.n < FEW ? `, ${t(lang, "fewCell")}` : ""}`}</td>
                );
              })}
              <td>{nWorks(r.n, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

/** The axis shown; in one column, by its short names, which the accessible names begin with. */
function AxisSwitch({ short }: { short: boolean }) {
  const { addr, go } = useApp();
  const lang = addr.lang;
  return (
    <div className="ctl" role="group" aria-label={t(lang, "axisL")}>
      <span className="ctl-l" aria-hidden="true">
        {t(lang, "axisL")}
      </span>
      <div className="seg">
        {AXES.map((a) => (
          <button key={a} type="button" aria-pressed={addr.axis === a} aria-label={short ? `${t(lang, AXIS_SHORT[a])}: ${t(lang, AXIS_NAME[a])}` : undefined} onClick={() => go({ axis: a }, { replace: true })}>
            {t(lang, short ? AXIS_SHORT[a] : AXIS_NAME[a])}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Whether the cells of fewer than 3 works show, hatched; hidden by default. */
function FewSwitch() {
  const { addr, go } = useApp();
  const lang = addr.lang;
  return (
    <div className="ctl" role="group" aria-label={t(lang, "fewL")}>
      <span className="ctl-l" aria-hidden="true">
        {t(lang, "fewL")}
      </span>
      <div className="seg">
        <button type="button" aria-pressed={!addr.few} onClick={() => go({ few: false }, { replace: true })}>
          {t(lang, "fewHide")}
        </button>
        <button type="button" aria-pressed={addr.few} onClick={() => go({ few: true }, { replace: true })}>
          {t(lang, "fewShow")}
        </button>
      </div>
    </div>
  );
}

function Head({ axis, table }: { axis: Axis; table: Table }) {
  const { addr } = useApp();
  const lang = addr.lang;
  const info = SCREEN_INFO.stance;
  return (
    <div className="scr-head">
      <h1 className="sec">{info.name[lang]}</h1>
      <p className="sub">{t(lang, "stanceSub")}</p>
      <p className="sub">{t(lang, "stanceCounts")}</p>
      {axis === "horizon" && <p className="sub">{t(lang, "horizonOut", table.unknownEndings)}</p>}
      {table.filtered && <p className="sub">{t(lang, "stanceFiltered")}</p>}
      <p className="st-axis">
        <b>{t(lang, AXIS_NAME[axis])}</b>
        <span className="st-ends">
          <i style={{ background: STANCE_INK[0] }} />
          {label(lang, "stanceEnd", `${axis}0`)} −2 … +2 {label(lang, "stanceEnd", `${axis}1`)}
          <i style={{ background: STANCE_INK[4] }} />
        </span>
      </p>
      {/* What the axis measures, after the protocol (docs/protocol.md, "Stance"). */}
      <p className="sub st-desc">{t(lang, AXIS_DESC[axis])}</p>
    </div>
  );
}

function HeadAll({ filtered, unknown }: { filtered: boolean; unknown: number }) {
  const { addr } = useApp();
  const lang = addr.lang;
  return (
    <div className="scr-head">
      <h1 className="sec">{SCREEN_INFO.stance.name[lang]}</h1>
      <p className="sub">{t(lang, "stAllSub")}</p>
      {unknown > 0 && <p className="sub">{t(lang, "horizonOut", unknown)}</p>}
      {filtered && <p className="sub">{t(lang, "stAllFiltered")}</p>}
    </div>
  );
}

/** The map's rows; drawn again only for another table (axis, filters) or language. */
const HeatBody = memo(function HeatBody({ table, axis, lang, open }: { table: Table; axis: Axis; lang: Lang; open: Open }) {
  const groups = table.groups;
  const PERIODS = table.periods;
  return (
    <>
      {groups.map(({ g, codes }) => (
        <tbody key={g.id}>
          {/* The group's name keeps to the column of the themes, wrapping there, clear of the cells. */}
          <tr className="hg">
            <th scope="rowgroup">
              {g.family === "novum" && <i className="gi" style={{ background: GROUP_INK[g.id] }} />}
              <Loc text={g.label} lang={lang} />
            </th>
            <td colSpan={PERIODS.length + 1} />
          </tr>
          {codes.map((c) => {
            const name = localize(DATA.codes[c]!.label, lang);
            const all = table.all.get(c);
            const held = table.filtered ? undefined : SIGN_HELD.get(`stance:${c}:${axis}`);
            return (
              <tr key={c}>
                <th scope="row">
                  <Loc text={DATA.codes[c]!.label} lang={lang} />
                </th>
                {(table.cells.get(c) ?? PERIODS.map(() => null)).map((cell, k) => {
                  const p = PERIODS[k]!;
                  if (!cell)
                    return (
                      <td key={p.start} className="hc0">
                        <span className="vh">{t(lang, "noWorksKey")}</span>
                      </td>
                    );
                  return (
                    <td key={p.start}>
                      <button
                        type="button"
                        className={`hc n${cell.n < FEW ? " few" : ""}`}
                        style={inkStyle(cell.mean)}
                        data-tip={`${name} · ${plab(p, lang)}|${meanSe(cell, lang)}|${worksOf(cell, lang)}|${t(lang, "clickCell")}`}
                        aria-label={`${t(lang, "meanOf", mean1(cell.mean, lang))}, ${worksOf(cell, lang)}`}
                        data-n={cell.n}
                        onClick={(e) => open(c, p, e.clientX, e.clientY)}
                      >
                        {mean1(cell.mean, lang)}
                      </button>
                    </td>
                  );
                })}
                <td className="hall">
                  {all ? (
                    <span className="n" tabIndex={0} data-tip={`${name} · ${t(lang, "wholeL")}|${meanSe(all, lang)}|${worksOf(all, lang)}${held === undefined ? "" : `|${t(lang, held ? "robustSign" : "notRobustSign")}`}`}>
                      <i className={all.n < FEW ? "few" : undefined} style={inkStyle(all.mean)} />
                      {held === false && (
                        <b className="nr">
                          <span aria-hidden="true">≈</span>
                          <span className="vh">{t(lang, "notRobust")}, </span>
                        </b>
                      )}
                      {mean1(all.mean, lang)}
                      {all.n < FEW && <span className="vh">, {worksOf(all, lang)}</span>}
                    </span>
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </>
  );
});

function HeatMap({ table, axis, open }: { table: Table; axis: Axis; open: Open }) {
  const { addr } = useApp();
  const lang = addr.lang;
  const PERIODS = table.periods;
  if (!table.groups.length) return <p className="stage">{t(lang, "noMatch")}</p>;
  return (
    <table className="heat">
      <caption className="vh">{`${SCREEN_INFO.stance.name[lang]}: ${t(lang, AXIS_NAME[axis])}`}</caption>
      <thead>
        <tr>
          <th scope="col">{t(lang, "themeCol")}</th>
          {PERIODS.map((p) =>
            // The last period runs to the present: dotted, as on every chart, and said.
            WINDOWS[p.i]![3] ? (
              <th key={p.start} scope="col" className="n cutp" data-tip={`${wlab(p.i)}|${t(lang, "cut")}`}>
                {wlab(p.i)}
                <span className="vh">, {t(lang, "cut")}</span>
              </th>
            ) : (
              <th key={p.start} scope="col" className="n">
                {plab(p, lang)}
              </th>
            ),
          )}
          <th scope="col">{t(lang, "wholeL")}</th>
        </tr>
      </thead>
      <HeatBody table={table} axis={axis} lang={lang} open={open} />
    </table>
  );
}

/** One theme at a time: its mean in each period, with the interval of two standard errors. */
function ThemeLine({ table, axis, width, open }: { table: Table; axis: Axis; width: number; open: Open }) {
  const { addr } = useApp();
  const lang = addr.lang;
  const PERIODS = table.periods;
  const groups = table.groups;
  const codes = groups.flatMap((g) => g.codes);
  const [code, setCode] = useState(codes[0] ?? "");
  const c = codes.includes(code) ? code : (codes[0] ?? "");
  const cells = table.cells.get(c) ?? PERIODS.map(() => null);
  const theme = localize(DATA.codes[c]?.label ?? { en: c }, lang);
  const W = width;
  const xL = 40;
  const xR = W - 16;
  const top = 18;
  const bot = 210;
  const X = (k: number) => xL + ((k + 0.5) / PERIODS.length) * (xR - xL);
  const Y = (v: number) => top + ((2 - v) / 4) * (bot - top);
  const pts = cells.map((cell, k) => (cell ? ([X(k), Y(cell.mean)] as const) : null));
  let d = "";
  pts.forEach((p, k) => {
    if (!p) return;
    d += `${k && pts[k - 1] ? "L" : "M"}${r1(p[0])},${r1(p[1])}`;
  });
  const colW = (xR - xL) / PERIODS.length;
  return (
    <>
      <label className="st-pick">
        <span className="ctl-l">{t(lang, "pickTheme")}</span>
        <select className="fselect" value={c} onChange={(e) => setCode(e.target.value)}>
          {groups.map(({ g, codes: cs }) => (
            <optgroup key={g.id} label={localize(g.label, lang)}>
              {cs.map((x) => (
                <option key={x} value={x}>
                  {localize(DATA.codes[x]!.label, lang)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <svg width={W} height={bot + 46} role="img" aria-label={`${theme}: ${t(lang, AXIS_NAME[axis])}`}>
        {[-2, -1, 0, 1, 2].map((v) => (
          <g key={v}>
            <line x1={xL} x2={xR} y1={r1(Y(v))} y2={r1(Y(v))} stroke={`rgba(232,237,242,${v ? 0.08 : 0.35})`} />
            <text x={xL - 8} y={r1(Y(v) + 4)} className="t12 n i3" textAnchor="end">
              {v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0"}
            </text>
          </g>
        ))}
        {cells.map((cell, k) =>
          cell ? (
            <line key={`e${k}`} x1={r1(X(k))} x2={r1(X(k))} y1={r1(Y(Math.min(2, cell.mean + 2 * cell.se)))} y2={r1(Y(Math.max(-2, cell.mean - 2 * cell.se)))} stroke="#8d9aa8" strokeWidth={2} />
          ) : null,
        )}
        <path d={d} fill="none" stroke="#e8edf2" strokeWidth={1.5} />
        {(() => {
          // The dotted line before the period cut at the present.
          const k = PERIODS.findIndex((p) => WINDOWS[p.i]![3]);
          if (k < 1) return null;
          const x = r1(X(k) - colW / 2);
          return <line x1={x} x2={x} y1={top - 6} y2={bot + 4} stroke="#e8edf2" strokeWidth={1.5} strokeDasharray="1 3" strokeLinecap="round" pointerEvents="none" />;
        })()}
        {cells.map((cell, k) =>
          cell ? (
            // The whole column of a period answers a tap, not only its dot.
            <g key={`p${k}`} onClick={(e) => open(c, PERIODS[k]!, e.clientX, e.clientY)} style={{ cursor: "pointer" }} data-tip={`${plab(PERIODS[k]!, lang)}|${meanSe(cell, lang)}|${worksOf(cell, lang)}`}>
              <rect x={r1(X(k) - colW / 2)} y={top - 8} width={r1(colW)} height={bot - top + 30} fill="transparent" />
              <circle cx={r1(X(k))} cy={r1(Y(cell.mean))} r={6} fill={inkOf(cell.mean)} stroke="#121a23" strokeWidth={1.5} />
              {cell.n < FEW && <circle cx={r1(X(k))} cy={r1(Y(cell.mean))} r={5.2} fill="url(#hatchDark)" />}
              <text x={r1(X(k))} y={bot + 18} className="t12 n i3" textAnchor="middle">
                {cell.n}
              </text>
            </g>
          ) : null,
        )}
        {PERIODS.map((p, k) =>
          k % 2 === 0 ? (
            <text key={p.start} x={r1(X(k))} y={bot + 36} className="t12 n i2" textAnchor="middle">
              {p.early ? `<${p.to}` : p.start}
            </text>
          ) : null,
        )}
      </svg>
      <table className="dtab st-line">
        <caption className="vh">{theme}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "periodCol")}</th>
            <th scope="col">{t(lang, "meanCol")}</th>
            <th scope="col">{t(lang, "worksTab")}</th>
          </tr>
        </thead>
        <tbody>
          {cells.map((cell, k) =>
            cell ? (
              <tr key={k}>
                <th scope="row" className="n">
                  {plab(PERIODS[k]!, lang)}
                </th>
                <td className="n">
                  {cell.n < FEW ? (
                    <span className="few">
                      {mean1(cell.mean, lang)}
                      <span className="vh">, {t(lang, "fewCell")}</span>
                    </span>
                  ) : (
                    mean1(cell.mean, lang)
                  )}
                </td>
                <td>
                  <button type="button" className="pill sm" onClick={(e) => open(c, PERIODS[k]!, e.clientX, e.clientY)}>
                    {nWorks(cell.n, lang)}
                  </button>
                </td>
              </tr>
            ) : null,
          )}
        </tbody>
      </table>
    </>
  );
}

export function Stance() {
  const { addr, phone, passing, spoilers, setSpoilers } = useApp();
  const lang = addr.lang;
  const axis = addr.axis;
  const w = useScreenWidth();
  // The map needs its theme column and eleven periods with their means: below 1,200 px, one theme at a time.
  const column = phone || w < 1200;
  // The list lives here, so a change of layout (the work panel opening) keeps it.
  const [list, setList] = useState<(WorkListOpen & { axis: Axis }) | null>(null);
  const close = useCallback(() => setList(null), []);
  const now = useRef({ passing, lang });
  now.current = { passing, lang };
  const open = useCallback<Open>(
    (code, p, x, y) => {
      const { passing: ps, lang: lg } = now.current;
      const works = ps.filter((wk) => inPeriod(wk, p) && counts(wk, code, axis));
      setList({ title: localize(DATA.codes[code]!.label, lg), sub: `${plab(p, lg)} · ${t(lg, AXIS_NAME[axis])} · ${nWorks(works.length, lg)}`, works, x, y, axis });
    },
    [axis],
  );
  // Each work's stance on the axis, the horizon hidden while the spoilers are.
  const hide = list?.axis === "horizon" && !spoilers;
  const after = (wk: AppWork) => list && <StanceValue v={wk.stance[list.axis]} hidden={hide} unknown={list.axis === "horizon" && wk.stance.horizonUnknown} lang={lang} />;
  // The horizon tells where the stories end, and under a filter a cell of a few works can tell each
  // of their endings (a mean of −2 over five works): the map stays covered while the spoilers are hidden.
  const covered = axis === "horizon" && !spoilers;
  const cover = (
    <div className="st-cover hatch">
      <p>{t(lang, "horizonHidden")}</p>
      <button type="button" className="pill" onClick={() => setSpoilers(true)}>
        {t(lang, "showSpoilers")}
      </button>
    </div>
  );
  // A wide window leaves room beside the map: the filters stand open there, on the left. Otherwise
  // the map stands in the middle of the screen.
  const side = !column && w >= 1480;
  // The map follows the filters: it is computed here over the works that pass them.
  const filtered = filtersActive(addr.filters) > 0;
  const table = useMemo(() => stanceTable(passing, axis, filtered, addr.few), [passing, axis, filtered, addr.few]);
  // All the works: each period's mean on the three axes, over the works that pass the filters.
  const view: View = addr.sub === "themes" ? "themes" : "all";
  const rows = useMemo(() => overallRows(passing), [passing]);
  const unknown = useMemo(() => passing.filter((wk) => wk.stance.horizonUnknown).length, [passing]);
  const openAll = useCallback<OpenAll>((p, a, x, y) => {
    const { passing: ps, lang: lg } = now.current;
    const works = ps.filter((wk) => inPeriod(wk, p) && !(a === "horizon" && wk.stance.horizonUnknown));
    setList({ title: t(lg, "stViewAll"), sub: `${plab(p, lg)} · ${t(lg, AXIS_NAME[a])} · ${nWorks(works.length, lg)}`, works, x, y, axis: a });
  }, []);
  // Under a filter a period of a few works can tell their endings: the horizon waits for the spoilers.
  const overview = <Overview rows={rows} width={column ? Math.min(w, 760) - 28 : 1040} hideHorizon={filtered && !spoilers} open={openAll} />;
  const head = view === "all" ? <HeadAll filtered={filtered} unknown={unknown} /> : <Head axis={axis} table={table} />;
  return (
    <>
      <ControlBar filters={!side}>
        <ViewSwitch view={view} />
        {view === "themes" && (
          <>
            <AxisSwitch short={column} />
            <FewSwitch />
          </>
        )}
      </ControlBar>
      <main id="main" className={`screen st${column ? " col" : ""}`} tabIndex={-1} data-screen="stance">
        {side ? (
          <div className="st-grid">
            <aside className="st-side">
              <FilterSidebar />
            </aside>
            <div className="st-body">
              {head}
              {view === "all" ? overview : covered ? cover : <HeatMap table={table} axis={axis} open={open} />}
            </div>
          </div>
        ) : (
          <div className="st-body">
            {head}
            {view === "all" ? overview : covered ? cover : column ? <ThemeLine table={table} axis={axis} width={Math.min(w, 760) - 28} open={open} /> : <HeatMap table={table} axis={axis} open={open} />}
          </div>
        )}
        {list && <WorkList list={list} onClose={close} after={after} note={hide ? t(lang, "spoilerNote") : undefined} />}
      </main>
      <Legend kind={view === "all" ? "stanceAll" : "stance"} few={addr.few} />
    </>
  );
}
