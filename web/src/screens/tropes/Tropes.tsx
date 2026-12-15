// Tropes (docs/interface.md, "Tropes"): how an idea ages. For each novum code, its first work and
// the mix of the modes its works take (originates, develops, conventional, subverts, satirizes) over
// the 20-year windows of the metrics, as stacked bars of shares. The index shows the 38 codes side by
// side, by novum group; a code opens (`#/<lang>/tropes/<code>`) into the chart at full size, with the
// works per window above it, its data table, and its works by mode. Everything follows the filters:
// the shares, the counts and the first work are computed over the works that pass, by the rule of the
// metrics (data/live.ts), and the codes none of them carries leave the index. Windows of fewer than 3
// works are hatched; the windows cut at the present, which end with the data, are narrower, faded and set off
// by a dotted line, as on every chart. On the phone, the index is one column and a code opens the
// same way.

import { memo, useCallback, useLayoutEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";

import { ControlBar, Legend } from "../../components/Controls.tsx";
import { useTipZone } from "../../components/Tooltip.tsx";
import { WorkList, type WorkListOpen } from "../../components/WorkList.tsx";
import { Loc, ProvMark, WorkTitle } from "../../components/ui.tsx";
import type { AppWork } from "../../data/app-data.ts";
import { lifeCycleOf } from "../../data/live.ts";
import { DATA, METRICS, MODE_INK, MODES, NOVUM_GROUPS, WORKS } from "../../data/store.ts";
import { formatNumber, label, localize, t, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { filtersActive } from "../../state/address.ts";
import { useScreenWidth } from "../river/River.tsx";
import { SCREEN_INFO } from "../screens.ts";
import { FEW } from "../stance/table.ts";
import { r1 } from "../timeline/geometry.ts";

/** A window: its years [start, end), its works with the code, and how many take each mode. */
type Win = [number, number, number, Record<string, number>];
/** A code's first work and its windows, over the works given. */
type Cycle = { first: AppWork | null; windows: Win[] };
const cycleOf = (works: AppWork[], code: string): Cycle => {
  const c = lifeCycleOf(works, code);
  return { first: c.first, windows: c.windows.map((w) => [w.start, w.end, w.n, w.modes]) };
};

const CODES = NOVUM_GROUPS.map((g) => ({ g, codes: Object.keys(METRICS.lifeCycle).filter((c) => DATA.codes[c]?.group === g.id) })).filter((x) => x.codes.length);
const ALL = CODES.flatMap((x) => x.codes);
const Y0 = METRICS.window.start;
const WIDTH = METRICS.window.width;
const STEP = METRICS.window.step;

/** A window cut at the present ends with the data, before its 20 years are out. */
const isCut = (w: Win) => w[1] - w[0] < WIDTH;
/**
 * Each window's bar, at its middle year: a step wide, or less where the windows cut at the present
 * come closer together than a step, so that no bar covers another.
 */
function bars(windows: Win[]) {
  const mid = windows.map((w) => (w[0] + w[1]) / 2);
  return windows.map((w, i) => {
    const half = Math.min(STEP / 2, i ? (mid[i]! - mid[i - 1]!) / 2 : STEP / 2, i < mid.length - 1 ? (mid[i + 1]! - mid[i]!) / 2 : STEP / 2);
    return { w, mid: mid[i]!, half, cut: isCut(w) };
  });
}
/** The works with each code, read once. */
const CARRIERS = new Map(ALL.map((c) => [c, WORKS.filter((w) => w.novum.some((n) => n.code === c))]));
/** The axis ends where the whole corpus does, so that a filter does not stretch the charts. */
const Y1 = Math.max(...ALL.flatMap((c) => bars(cycleOf(WORKS, c).windows).map((b) => b.mid + b.half)));

const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
const pct = (v: number, lang: Lang) => `${formatNumber(Math.round(v * 100), lang)}%`;
const wl = (w: Win) => `${w[0]}–${w[1] - 1}`;
const flagsOf = (w: Win, lang: Lang) => [w[2] < FEW && t(lang, "trFewShort"), isCut(w) && t(lang, "cut")].filter(Boolean).join(" · ");
const modesOf = (w: Win) => MODES.filter((m) => w[3][m]);

/** The mode a work takes with a code, as the metrics read it. */
const modeOf = (w: AppWork, code: string) => w.novum.find((n) => n.code === code)?.mode ?? "unknown";
const inWin = (x: AppWork, w: Win) => x.year >= w[0] && x.year < w[1];

/**
 * Stacked bars of the modes' shares, one per window at its middle year; the thin ones hatched, the
 * ones cut at the present faded after a dotted line. Each bar and each mode carry their window and
 * mode, so the pointer finds what lies under it.
 */
function Bars({ cycle, x, top, h, scale }: { cycle: Cycle; x: (y: number) => number; top: number; h: number; scale: number }) {
  const bs = bars(cycle.windows);
  const firstCut = bs.find((b) => b.cut);
  return (
    <>
      {bs.map(({ w, mid, half, cut }) => {
        let y = top + h;
        const bx = r1(x(mid - half) + 0.5);
        const bw = r1(Math.max(1, x(mid + half) - x(mid - half) - 1));
        return (
          <g key={w[0]} data-w={w[0]} opacity={cut ? 0.6 : 1}>
            {modesOf(w).map((m) => {
              const hh = (w[3][m]! / w[2]) * h;
              y -= hh;
              return <rect key={m} data-m={m} x={bx} y={r1(y)} width={bw} height={r1(hh)} fill={MODE_INK[m]} />;
            })}
            {w[2] < FEW && <rect x={bx} y={top} width={bw} height={h} fill="url(#hatchDark)" pointerEvents="none" />}
          </g>
        );
      })}
      {firstCut && <line x1={r1(x(firstCut.mid - firstCut.half))} x2={r1(x(firstCut.mid - firstCut.half))} y1={top - 4 * scale} y2={top + h + 4 * scale} stroke="#e8edf2" strokeWidth={1.5 * scale} strokeDasharray={`${scale} ${3 * scale}`} strokeLinecap="round" pointerEvents="none" />}
    </>
  );
}

/** A code's card on the index: its name, its first work and works, and the small chart. */
const Mini = memo(function Mini({ code, cycle, n, to, lang }: { code: string; cycle: Cycle; n: number; to: string; lang: Lang }) {
  const first = cycle.first;
  const W = 300;
  const x = (y: number) => ((y - Y0) / (Y1 - Y0)) * W;
  return (
    <li className="tr-card">
      <a href={to} className="tr-a">
        <span className="tr-name">
          <Loc text={DATA.codes[code]!.label} lang={lang} />
        </span>
        <span className="tr-first">
          {first ? (
            <>
              {t(lang, "trFirst")}{" "}
              <i>
                <WorkTitle work={first} lang={lang} />
              </i>
              , {first.year} · {nWorks(n, lang)}
            </>
          ) : (
            nWorks(n, lang)
          )}
        </span>
        <svg viewBox={`0 0 ${W} 56`} preserveAspectRatio="none" className="tr-mini" aria-hidden="true">
          <rect x={0} y={0} width={W} height={56} fill="rgba(232,237,242,.04)" />
          <Bars cycle={cycle} x={x} top={0} h={56} scale={0.6} />
        </svg>
        <span className="tr-ax n" aria-hidden="true">
          <span style={{ left: 0 }}>{Y0}</span>
          <span style={{ left: `${(x(1900) / W) * 100}%`, transform: "translateX(-50%)" }}>1900</span>
          <span style={{ right: 0 }}>{Math.floor(Y1) - 1}</span>
        </span>
      </a>
    </li>
  );
});

/** What each mode records, from the protocol, with its ink. */
function ModeKey({ lang }: { lang: Lang }) {
  return (
    <section className="tr-key" aria-labelledby="tr-key-h">
      <h2 className="tr-key-h" id="tr-key-h">
        {t(lang, "trModes")}
      </h2>
      <dl>
        {MODES.map((m) => (
          <div key={m}>
            <dt>
              <i style={{ background: MODE_INK[m] }} />
              {label(lang, "mode", m)}
            </dt>
            <dd>{label(lang, "modeDef", m)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** The works with a code among those given. */
const carriersIn = (code: string, pass: Set<string>) => CARRIERS.get(code)!.filter((w) => pass.has(w.id));

function Index() {
  const { addr, href, passing } = useApp();
  const lang = addr.lang;
  // The cards follow the filters: each code's cycle over the works that pass, and only the codes
  // some of them carries. The groups are a heading only; their colours belong to the other screens.
  const shown = useMemo(() => {
    const pass = new Set(passing.map((w) => w.id));
    return CODES.map(({ g, codes }) => ({
      g,
      cards: codes.map((c) => ({ c, n: carriersIn(c, pass).length, cycle: cycleOf(passing, c) })).filter((x) => x.n),
    })).filter((x) => x.cards.length);
  }, [passing]);
  return (
    <main id="main" className="screen tr" tabIndex={-1} data-screen="tropes">
      <div className="scr-head">
        <h1 className="sec">{SCREEN_INFO.tropes.name[lang]}</h1>
        <p className="sub">{t(lang, "trSub")}</p>
        {filtersActive(addr.filters) > 0 && <p className="sub">{t(lang, "trFiltered")}</p>}
        <ModeKey lang={lang} />
      </div>
      {!shown.length && <p className="sub">{t(lang, "noneHere")}</p>}
      {shown.map(({ g, cards }) => (
        <section key={g.id} className="tr-group">
          <h2 className="tr-gh">
            <Loc text={g.label} lang={lang} />
          </h2>
          <ol className="tr-grid">
            {cards.map(({ c, n, cycle }) => (
              <Mini key={c} code={c} cycle={cycle} n={n} to={href({ sub: c })} lang={lang} />
            ))}
          </ol>
        </section>
      ))}
    </main>
  );
}

type OpenList = (list: WorkListOpen) => void;

/** The works with the code, by mode, those that pass the filters; each column folded to its first twelve. */
function ByMode({ code, pass, lang }: { code: string; pass: Set<string>; lang: Lang }) {
  const { href } = useApp();
  const [open, setOpen] = useState<Set<string>>(new Set());
  const works = carriersIn(code, pass);
  return (
    <div className="tr-modes">
      {MODES.map((m) => {
        const list = works.filter((w) => modeOf(w, code) === m);
        const shown = open.has(m) ? list : list.slice(0, 12);
        return (
          <section key={m} className="tr-mode">
            <h3>
              <i style={{ background: MODE_INK[m] }} />
              {label(lang, "mode", m)} <span className="n">{formatNumber(list.length, lang)}</span>
            </h3>
            <p className="tr-def">{label(lang, "modeDef", m)}</p>
            <ol>
              {shown.map((w) => (
                <li key={w.id}>
                  <span className="n">{w.year}</span>
                  <span>
                    <a href={href({ sel: w.id })}>
                      <WorkTitle work={w} lang={lang} />
                    </a>
                    {w.provisional && (
                      <>
                        {" "}
                        <ProvMark lang={lang} />
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ol>
            {list.length > 12 && (
              <button type="button" className="more" aria-expanded={open.has(m)} onClick={() => setOpen(new Set([...open].filter((x) => x !== m).concat(open.has(m) ? [] : [m])))}>
                {open.has(m) ? t(lang, "less") : t(lang, "trAll", formatNumber(list.length, lang))}
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** The chart's numbers, and the keyboard's way to the works of a window, of a mode in it or of all. */
function Table({ code, cycle, open, lang }: { code: string; cycle: Cycle; open: (w: Win, m: string | null, el: HTMLElement) => void; lang: Lang }) {
  const name = localize(DATA.codes[code]!.label, lang);
  return (
    <div className="gp-wrap" role="region" tabIndex={0} aria-label={`${t(lang, "dataTable")}: ${name}`}>
      <table className="dtab tr-table">
        <caption className="vh">{`${t(lang, "dataTable")}: ${name}`}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "windowCol")}</th>
            <th scope="col">{t(lang, "worksTab")}</th>
            {MODES.map((m) => (
              <th key={m} scope="col">
                {label(lang, "mode", m)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cycle.windows.map((w) => (
            <tr key={w[0]}>
              <th scope="row" className="n">
                {wl(w)}
                {flagsOf(w, lang) && <small className="tr-flag"> · {flagsOf(w, lang)}</small>}
              </th>
              <td className="n">
                <button type="button" className="lnk n" aria-label={`${name}, ${wl(w)}: ${nWorks(w[2], lang)}`} onClick={(e) => open(w, null, e.currentTarget)}>
                  {formatNumber(w[2], lang)}
                </button>
              </td>
              {MODES.map((m) => (
                <td key={m} className="n">
                  {w[3][m] ? (
                    <button type="button" className="lnk n" aria-label={`${name}, ${wl(w)}, ${label(lang, "mode", m)}: ${nWorks(w[3][m]!, lang)}`} onClick={(e) => open(w, m, e.currentTarget)}>
                      {`${formatNumber(w[3][m]!, lang)} (${pct(w[3][m]! / w[2], lang)})`}
                    </button>
                  ) : (
                    "—"
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Chart({ code, cycle, W, phone, onPick, lang }: { code: string; cycle: Cycle; W: number; phone: boolean; onPick: (w: Win, m: string | null, x: number, y: number) => void; lang: Lang }) {
  const xL = 34;
  const xR = W - 8;
  const x = useCallback((y: number) => xL + ((y - Y0) / (Y1 - Y0)) * (xR - xL), [xR]);
  const first = cycle.first;
  const nTop = 26;
  const nH = 46;
  const top = nTop + nH + 18;
  const h = phone ? 180 : 240;
  const H = top + h + 28;
  const maxN = Math.max(...cycle.windows.map((w) => w[2]));
  const svg = useRef<SVGSVGElement>(null);
  const bs = useMemo(() => bars(cycle.windows), [cycle]);
  const winOf = (target: Element) => {
    const s = target.closest("[data-w]")?.getAttribute("data-w");
    return s ? cycle.windows.find((w) => w[0] === Number(s)) : undefined;
  };
  useTipZone(svg, (_mx, _my, target) => {
    const w = winOf(target);
    if (!w) return null;
    return {
      title: `${localize(DATA.codes[code]!.label, lang)} · ${wl(w)}`,
      lines: [[nWorks(w[2], lang), flagsOf(w, lang)].filter(Boolean).join(" · "), ...modesOf(w).map((m) => `${label(lang, "mode", m)}: ${formatNumber(w[3][m]!, lang)} (${pct(w[3][m]! / w[2], lang)})`), t(lang, "trClick")],
    };
  });
  const pick = (e: ReactMouseEvent<SVGSVGElement>) => {
    const w = winOf(e.target as Element);
    if (w) onPick(w, (e.target as Element).getAttribute("data-m"), e.clientX, e.clientY);
  };
  const ticks = [1820, 1860, 1900, 1940, 1980, 2020].filter((y) => y < Y1);
  return (
    <svg ref={svg} width={W} height={H} className="tr-chart" role="img" aria-label={`${localize(DATA.codes[code]!.label, lang)}: ${t(lang, "trChartL")}`} onClick={pick}>
      <text x={xL} y={14} className="t12 i3">
        {t(lang, "perWindow")}
      </text>
      {bs.map(({ w, mid, half, cut }) => {
        const hh = (w[2] / maxN) * nH;
        return <rect key={w[0]} data-w={w[0]} x={r1(x(mid - half) + 0.5)} y={r1(nTop + nH - hh)} width={r1(Math.max(1, x(mid + half) - x(mid - half) - 1))} height={r1(Math.max(1, hh))} fill="#8d9aa8" opacity={cut ? 0.6 : 1} />;
      })}
      <text x={xL - 6} y={nTop + 10} className="t12 n i3" textAnchor="end">
        {maxN}
      </text>
      <rect x={xL} y={top} width={xR - xL} height={h} fill="rgba(232,237,242,.04)" />
      {[0, 0.5, 1].map((v) => (
        <text key={v} x={xL - 6} y={r1(top + h - v * h + 4)} className="t12 n i3" textAnchor="end">
          {`${v * 100}%`}
        </text>
      ))}
      <Bars cycle={cycle} x={x} top={top} h={h} scale={1} />
      {first && first.year >= Y0 && (
        <g pointerEvents="none">
          <line x1={r1(x(first.year))} x2={r1(x(first.year))} y1={nTop} y2={top + h + 4} stroke="#b3bfcb" strokeWidth={1} />
          {/* In the gap between the works per window and the shares, clear of both. */}
          <text x={r1(x(first.year) + 4)} y={top - 5} className="t12 i2">
            {t(lang, "trFirstL")}
          </text>
        </g>
      )}
      {ticks.map((y) => (
        <text key={y} x={r1(x(y))} y={top + h + 20} className="t12 n i3" textAnchor="middle">
          {y}
        </text>
      ))}
    </svg>
  );
}

function Detail({ code, setList }: { code: string; setList: OpenList }) {
  const { addr, href, passing, phone, go } = useApp();
  const lang = addr.lang;
  // The code's cycle over the works that pass the filters.
  const cycle = useMemo(() => cycleOf(passing, code), [passing, code]);
  const first = cycle.first;
  const pass = useMemo(() => new Set(passing.map((w) => w.id)), [passing]);
  const n = carriersIn(code, pass).length;
  const [table, setTable] = useState(false);
  const sw = useScreenWidth();
  const W = Math.max(Math.min(300, sw - 32), Math.min(sw - (phone ? 32 : 80), 1240));
  const name = localize(DATA.codes[code]!.label, lang);
  const title = useRef<HTMLHeadingElement>(null);
  // A code opens at its top, the focus on its name; on the phone the list it was chosen in keeps it.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (!phone) title.current?.focus({ preventScroll: true });
    // Only when the code changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);
  const list = (w: Win, m: string | null, x: number, y: number) => {
    const works = carriersIn(code, pass).filter((x2) => inWin(x2, w) && (!m || modeOf(x2, code) === m));
    setList({ title: name, sub: `${wl(w)}${m ? ` · ${label(lang, "mode", m)}` : ""} · ${nWorks(works.length, lang)}`, works, x, y });
  };
  return (
    <main id="main" className="screen tr one" tabIndex={-1} data-screen="tropes">
      <a className="lnk ln-back" href={href({ sub: null })}>
        {t(lang, "trAllCodes")}
      </a>
      <div className="scr-head">
        <h1 className="sec">{SCREEN_INFO.tropes.name[lang]}</h1>
        {phone ? (
          <label className="st-pick">
            <span className="ctl-l">{t(lang, "pickTheme")}</span>
            <select className="fselect" value={code} onChange={(e) => go({ sub: e.target.value }, { replace: true })}>
              {CODES.map(({ g, codes }) => (
                <optgroup key={g.id} label={localize(g.label, lang)}>
                  {codes.map((c) => (
                    <option key={c} value={c}>
                      {localize(DATA.codes[c]!.label, lang)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        ) : (
          <h2 className="ln-title" ref={title} tabIndex={-1}>
            <Loc text={DATA.codes[code]!.label} lang={lang} />
          </h2>
        )}
        <p className="ln-meta">
          {first && (
            <>
              {t(lang, "trFirst")}{" "}
              <a className="ev-wl" href={href({ sel: first.id })}>
                <WorkTitle work={first} lang={lang} />
              </a>{" "}
              ({first.year}){first.year < Y0 && `, ${t(lang, "trBefore", Y0)}`} ·{" "}
            </>
          )}
          {nWorks(n, lang)}
        </p>
        <p className="sub">{t(lang, "trSubOne")}</p>
        {filtersActive(addr.filters) > 0 && <p className="sub">{t(lang, "trFiltered")}</p>}
      </div>
      {cycle.windows.length > 0 && (
        <div className="tr-tools">
          <button type="button" className="pill" onClick={() => setTable(!table)}>
            {t(lang, table ? "chartView" : "dataTable")}
          </button>
        </div>
      )}
      {!cycle.windows.length ? (
        <p className="sub">{n ? t(lang, "trNoWindows", Y0) : t(lang, "trNone")}</p>
      ) : table ? (
        <Table code={code} cycle={cycle} open={(w, m, el) => {
          const r = el.getBoundingClientRect();
          list(w, m, r.right, r.top);
        }} lang={lang} />
      ) : (
        <Chart code={code} cycle={cycle} W={W} phone={phone} onPick={list} lang={lang} />
      )}
      <ByMode code={code} pass={pass} lang={lang} />
    </main>
  );
}

export function Tropes() {
  const { addr } = useApp();
  const [list, setList] = useState<WorkListOpen | null>(null);
  const close = useCallback(() => setList(null), []);
  const code = addr.sub && ALL.includes(addr.sub) ? addr.sub : null;
  return (
    <>
      <ControlBar spoilers={false} />
      {code ? <Detail code={code} setList={setList} /> : <Index />}
      <Legend kind="tropes" />
      {list && <WorkList list={list} onClose={close} />}
    </>
  );
}
