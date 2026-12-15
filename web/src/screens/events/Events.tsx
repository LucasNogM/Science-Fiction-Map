// Anticipation × reaction (docs/interface.md): the events of the real world on the years of the
// timeline, each on its row with the works that carry one of its novum codes: before it, the fiction
// that imagined it; after it, the fiction that took it up. The earliest such work is ringed and its
// lead time given, the works the event names as having imagined it carry a diamond, and the last
// columns give the share of works with the idea in the 20 years before the event and from it
// (metrics, over the whole corpus). A row opens into the event's description and its works. On the
// phone and on a narrow screen, the list of events, each opening the same way.

import { memo, useCallback, useMemo, useState } from "react";

import { ControlBar, Legend } from "../../components/Controls.tsx";
import { tipText } from "../../components/Tooltip.tsx";
import { WorkList, type WorkListOpen } from "../../components/WorkList.tsx";
import { Loc, WorkTitle } from "../../components/ui.tsx";
import type { AppEvent, AppWork } from "../../data/app-data.ts";
import { anticipationOf, type Anticipation } from "../../data/live.ts";
import { authorLine, DATA, displayTitle, WORK, WORKS } from "../../data/store.ts";
import { FEW } from "../stance/table.ts";
import { formatNumber, label, localize, t, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { filtersActive } from "../../state/address.ts";
import { useScreenWidth } from "../river/River.tsx";
import { SCREEN_INFO } from "../screens.ts";
import { axis, fitTicks, r1, type Tick } from "../timeline/geometry.ts";

const CATEGORIES = [...new Set(DATA.events.map((e) => e.category))];
/** The last year with data: a window that reaches past it is cut at the present. */
const LAST_YEAR = Math.max(...WORKS.map((w) => w.year));
/** Fewer works than this make a thin share, as on every screen (docs/visual-system.md, "Uncertainty marks"). */
const THIN = FEW;

/**
 * The works of an event's row: those with one of its novum codes, the rule of the metrics' earliest
 * work, and the works the event names as having imagined it, which may carry other codes.
 */
const CARRIERS = new Map(DATA.events.map((e) => [e.id, WORKS.filter((w) => w.novum.some((n) => e.novum?.includes(n.code)) || e.anticipatedBy?.includes(w.id))]));

const pct = (v: number, lang: Lang) => `${formatNumber(Math.round(v * 100), lang)}%`;
const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
const years = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneYear") : t(lang, "nYears", formatNumber(n, lang)));

type Share = Anticipation["before"];
/** The marks a share takes: fewer than 10 works, or a window that runs past the last year of data. */
const marksOf = (s: Share, cut: boolean, lang: Lang) => [s.n < THIN && t(lang, "thin"), cut && t(lang, "cut")].filter((m): m is string => !!m);

function shareLine(s: Share, cut: boolean, lang: Lang) {
  return [t(lang, "evShareOf", formatNumber(s.k, lang), nWorks(s.n, lang), `${pct(s.ci[0], lang)}–${pct(s.ci[1], lang)}`), ...marksOf(s, cut, lang)].join(" · ");
}

/** A share in a column: hatched when thin, dotted below when cut, its marks said for a screen reader. */
function ShareCell({ s, cut, head, lang }: { s: Share; cut: boolean; head: string; lang: Lang }) {
  const marks = marksOf(s, cut, lang);
  return (
    <span className={`ev-v n${s.n < THIN ? " thin" : ""}${cut ? " cutv" : ""}`} data-tip={tipText(head, shareLine(s, cut, lang))}>
      <span className="vh">{head}: </span>
      {pct(s.share, lang)}
      {marks.length > 0 && <span className="vh"> ({marks.join(", ")})</span>}
    </span>
  );
}

/** The 20 years from an event reach past the last year with data. */
const cutAfter = (ev: AppEvent) => ev.year + 20 > LAST_YEAR + 1;

type Open = (list: WorkListOpen) => void;

/**
 * The event's works on the years: a dot each, light before the event and grey from it, hollow and
 * dashed when provisional; the earliest ringed, with its lead as a dashed line; the works the event
 * names with a diamond; the selected work in paper. One handler for the row: a dot carries its id.
 */
const Strip = memo(function Strip({ ev, a, works, width, x, sel, onPick, lang }: { ev: AppEvent; a: Anticipation | undefined; works: AppWork[]; width: number; x: (y: number) => number; sel: string | null; onPick: (id: string) => void; lang: Lang }) {
  const named = new Set(ev.anticipatedBy ?? []);
  const ex = r1(x(ev.year));
  const H = 30;
  const early = a?.earliest ?? undefined;
  return (
    <svg width={width} height={H} className="ev-strip" aria-hidden="true" onClick={(e) => {
      const id = (e.target as Element).closest("[data-id]")?.getAttribute("data-id");
      if (id) onPick(id);
    }}>
      <line x1={0} x2={width} y1={H / 2} y2={H / 2} stroke="rgba(232,237,242,.1)" />
      {early && <line x1={r1(x(early.year))} x2={ex} y1={H - 4} y2={H - 4} stroke="#8d9aa8" strokeDasharray="2 2" />}
      {works.map((w) => {
        const cx = r1(x(w.year));
        const before = w.year < ev.year;
        const ink = before ? "#e8edf2" : "#8d9aa8";
        const tip = tipText(displayTitle(w, lang), `${w.year} · ${authorLine(w, lang)}`, before ? t(lang, "evBefore") : t(lang, "evAfter"), named.has(w.id) && t(lang, "evNamed"), w.provisional && t(lang, "prov"));
        return (
          <g key={w.id} data-id={w.id} data-tip={tip} style={{ cursor: "pointer" }}>
            <circle cx={cx} cy={H / 2} r={6} fill="transparent" />
            {w.provisional ? <circle cx={cx} cy={H / 2} r={2.6} fill="#121a23" stroke={ink} strokeWidth={1} strokeDasharray="1.6 1.2" /> : <circle cx={cx} cy={H / 2} r={2.6} fill={ink} />}
            {named.has(w.id) && <path d={`M${cx} ${H / 2 - 12}l3.5 3.5-3.5 3.5-3.5-3.5z`} fill="#e8edf2" />}
          </g>
        );
      })}
      {early && <circle cx={r1(x(early.year))} cy={H / 2} r={4.6} fill="none" stroke="#b3bfcb" strokeWidth={1.4} pointerEvents="none" />}
      {sel && works.some((w) => w.id === sel) && <circle cx={r1(x(WORK.get(sel)!.year))} cy={H / 2} r={5.4} fill="none" stroke="#ece3d0" strokeWidth={2.2} pointerEvents="none" />}
      <line x1={ex} x2={ex} y1={2} y2={H - 2} stroke="#e8edf2" strokeWidth={2} pointerEvents="none" />
    </svg>
  );
});

/** What a row opens into: the event's description, its codes, its earliest and named works, and the lists. */
function Detail({ ev, a, works, open, lang }: { ev: AppEvent; a: Anticipation | undefined; works: AppWork[]; open: Open; lang: Lang }) {
  const { href } = useApp();
  const before = works.filter((w) => w.year < ev.year);
  const after = works.filter((w) => w.year >= ev.year);
  const early = a?.earliest ?? undefined;
  const list = (ws: AppWork[], which: string, el: HTMLElement) => {
    const b = el.getBoundingClientRect();
    open({ title: localize(ev.label, lang), sub: `${which} · ${nWorks(ws.length, lang)}`, works: ws, x: b.right, y: b.top });
  };
  return (
    <div className="ev-detail">
      {ev.description && (
        <p className="tx">
          <Loc text={ev.description} lang={lang} />
        </p>
      )}
      <dl className="kv ev-kv">
        <dt>{t(lang, "evIdeas")}</dt>
        <dd>
          {(ev.novum ?? []).map((c, i) => (
            <span key={c}>
              {i > 0 && ", "}
              <Loc text={DATA.codes[c]?.label ?? { en: c }} lang={lang} />
            </span>
          ))}
        </dd>
        <dt>{t(lang, "evEarliest")}</dt>
        <dd>
          {early ? (
            <>
              <a className="ev-wl" href={href({ sel: early.id })}>
                <WorkTitle work={early} lang={lang} />
              </a>{" "}
              ({early.year}), {authorLine(early, lang)}: {t(lang, "evLeadOf", years(a!.lead!, lang))}
            </>
          ) : (
            t(lang, "evNoEarlier")
          )}
        </dd>
        {(ev.anticipatedBy?.length ?? 0) > 0 && (
          <>
            <dt>{t(lang, "evNamedBy")}</dt>
            <dd>
              {ev.anticipatedBy!.map((id, i) => {
                const w = WORK.get(id);
                return w ? (
                  <span key={id}>
                    {i > 0 && "; "}
                    <a className="ev-wl" href={href({ sel: id })}>
                      <WorkTitle work={w} lang={lang} />
                    </a>{" "}
                    ({w.year})
                  </span>
                ) : null;
              })}
            </dd>
          </>
        )}
        {a && (
          <>
            <dt>{t(lang, "evBefore20")}</dt>
            <dd>{shareLine(a.before, false, lang)}</dd>
            <dt>{t(lang, "evAfter20")}</dt>
            <dd>{shareLine(a.after, cutAfter(ev), lang)}</dd>
          </>
        )}
      </dl>
      <div className="ev-lists">
        <button type="button" className="pill sm" disabled={!before.length} onClick={(e) => list(before, t(lang, "evBeforeL"), e.currentTarget)}>
          {t(lang, "evListBefore", nWorks(before.length, lang))}
        </button>
        <button type="button" className="pill sm" disabled={!after.length} onClick={(e) => list(after, t(lang, "evAfterL"), e.currentTarget)}>
          {t(lang, "evListAfter", nWorks(after.length, lang))}
        </button>
      </div>
    </div>
  );
}

function CategoryChips({ cats, setCats, lang }: { cats: Set<string>; setCats: (s: Set<string>) => void; lang: Lang }) {
  return (
    <div className="chips" role="group" aria-label={t(lang, "evCategories")}>
      {CATEGORIES.map((c) => (
        <button
          key={c}
          type="button"
          className="chip"
          aria-pressed={cats.has(c)}
          onClick={() => {
            const next = new Set(cats);
            if (next.has(c)) next.delete(c);
            else next.add(c);
            setCats(next);
          }}
        >
          {label(lang, "eventCategory", c)} <span className="n">{formatNumber(DATA.events.filter((e) => e.category === c).length, lang)}</span>
        </button>
      ))}
    </div>
  );
}

type Order = "year" | "lead";

function OrderSwitch({ order, setOrder, lang }: { order: Order; setOrder: (o: Order) => void; lang: Lang }) {
  return (
    <div className="ctl" role="group" aria-label={t(lang, "evOrder")}>
      <span className="ctl-l" aria-hidden="true">
        {t(lang, "evOrder")}
      </span>
      <div className="seg">
        <button type="button" aria-pressed={order === "year"} onClick={() => setOrder("year")}>
          {t(lang, "evByYear")}
        </button>
        <button type="button" aria-pressed={order === "lead"} onClick={() => setOrder("lead")}>
          {t(lang, "evByLead")}
        </button>
      </div>
    </div>
  );
}

export function Events() {
  const { addr, phone, passing, go } = useApp();
  const lang = addr.lang;
  const pick = useCallback((id: string) => go({ sel: id }), [go]);
  const w = useScreenWidth();
  const column = phone || w < 980;
  const [cats, setCats] = useState<Set<string>>(new Set());
  const [order, setOrder] = useState<Order>("year");
  const [openId, setOpenId] = useState<string | null>(null);
  const [list, setList] = useState<WorkListOpen | null>(null);
  const close = useCallback(() => setList(null), []);
  // Each event's works that pass the filters, and its lead and shares over them, kept while the
  // filters are, so the rows are not drawn again.
  const shownWorks = useMemo(() => {
    const ids = new Set(passing.map((x) => x.id));
    return new Map([...CARRIERS].map(([id, ws]) => [id, ws.filter((x) => ids.has(x.id))]));
  }, [passing]);
  const ANT = useMemo(() => new Map(DATA.events.map((e) => [e.id, anticipationOf(passing, e)])), [passing]);
  // Only the events with a work that passes: a filter narrows the rows too.
  const events = useMemo(() => {
    const shown = DATA.events.filter((e) => (!cats.size || cats.has(e.category)) && shownWorks.get(e.id)!.length);
    if (order === "lead") return [...shown].sort((a, b) => (ANT.get(b.id)?.lead ?? -1) - (ANT.get(a.id)?.lead ?? -1) || a.year - b.year);
    return shown;
  }, [cats, order, shownWorks, ANT]);

  // The screen's width less its padding, the event's column, the three of numbers and the gaps, and a
  // margin for the scrollbar, so the row never grows wider than the page and its sticky header.
  const inner = Math.min(w, 1800) - 80;
  const chartW = Math.max(320, inner - 300 - 3 * 80 - 4 * 16 - 24);
  const { x } = useMemo(() => axis(10, chartW - 10, Math.round(chartW * 0.12)), [chartW]);
  const ticks = useMemo(() => fitTicks([[160, "start"], [1500, "middle"], [1800, "middle"], [1850, "middle"], [1900, "middle"], [1950, "middle"], [2000, "middle"], [2025, "end"]] as Tick[], x), [x]);
  const filtered = filtersActive(addr.filters) > 0;
  const info = SCREEN_INFO.events;

  return (
    <>
      <ControlBar spoilers={false}>
        <OrderSwitch order={order} setOrder={setOrder} lang={lang} />
      </ControlBar>
      <main id="main" className={`screen ev${column ? " col" : ""}`} tabIndex={-1} data-screen="events">
        <div className="scr-head">
          <h1 className="sec">{info.name[lang]}</h1>
          <p className="sub">{t(lang, column ? "evSubCol" : "evSub")}</p>
          {filtered && <p className="sub">{t(lang, "evFiltered")}</p>}
        </div>
        <CategoryChips cats={cats} setCats={setCats} lang={lang} />
        <ol className="ev-list" aria-label={info.name[lang]}>
          {!column && (
            <li className="ev-row ev-headrow" aria-hidden="true">
              <span className="ev-h">{t(lang, "evEvent")}</span>
              <svg width={chartW} height={22}>
                {ticks.map(([y, anchor]) => (
                  <text key={y} x={r1(x(y))} y={15} className="t12 n i3" textAnchor={anchor}>
                    {y}
                  </text>
                ))}
              </svg>
              <span className="ev-h n">{t(lang, "evLead")}</span>
              <span className="ev-h n">{t(lang, "evBeforeH")}</span>
              <span className="ev-h n">{t(lang, "evAfterH")}</span>
            </li>
          )}
          {events.map((ev) => {
            const a = ANT.get(ev.id);
            const works = shownWorks.get(ev.id) ?? [];
            const isOpen = openId === ev.id;
            const cut = cutAfter(ev);
            return (
              <li key={ev.id} className={`ev-row${isOpen ? " open" : ""}`}>
                <button type="button" className="ev-name" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : ev.id)}>
                  <span className="ev-y n">{ev.year}</span>
                  <span className="ev-l">
                    <Loc text={ev.label} lang={lang} />
                  </span>
                  <span className="ev-c">{label(lang, "eventCategory", ev.category)}</span>
                </button>
                {!column && <Strip ev={ev} a={a} works={works} width={chartW} x={x} sel={addr.sel && works.some((x2) => x2.id === addr.sel) ? addr.sel : null} onPick={pick} lang={lang} />}
                {!column && (
                  <>
                    <span className="ev-v n" data-tip={a?.earliest ? tipText(t(lang, "evLead"), t(lang, "evLeadOf", years(a.lead!, lang))) : undefined}>
                      <span className="vh">{t(lang, "evLead")}: </span>
                      {a?.lead != null ? years(a.lead, lang) : "—"}
                    </span>
                    {a ? <ShareCell s={a.before} cut={false} head={t(lang, "evBefore20")} lang={lang} /> : <span />}
                    {a ? <ShareCell s={a.after} cut={cut} head={t(lang, "evAfter20")} lang={lang} /> : <span />}
                  </>
                )}
                {column && !isOpen && (
                  <span className="ev-mini">
                    {a?.lead != null ? `${t(lang, "evLead")}: ${years(a.lead, lang)} · ` : ""}
                    {a ? t(lang, "evMini", pct(a.before.share, lang), pct(a.after.share, lang)) : ""}
                    {a && [...marksOf(a.before, false, lang), ...marksOf(a.after, cut, lang)].length > 0 && ` · ${[...new Set([...marksOf(a.before, false, lang), ...marksOf(a.after, cut, lang)])].join(", ")}`}
                  </span>
                )}
                {isOpen && <Detail ev={ev} a={a} works={works} open={setList} lang={lang} />}
              </li>
            );
          })}
        </ol>
      </main>
      <Legend kind="events" map={!column} />
      {list && <WorkList list={list} onClose={close} />}
    </>
  );
}
