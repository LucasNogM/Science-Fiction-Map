// The lineages (docs/interface.md, "Lineages"): twelve ideas followed through the genre. The index
// gives each its span and its steps on the years; a lineage opens as a narrative, one step per work
// in the order of the years: the work's cover, year and title, the recorded relation to the step
// before, and the step's text, hidden while the spoilers are when it tells the work's ending. Works
// that do not pass the filters are dimmed, not dropped, so the story keeps its order. A rail of the
// steps on the years stays above the narrative; on the phone, one step per screen.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { ControlBar, Legend } from "../../components/Controls.tsx";
import { tipText } from "../../components/Tooltip.tsx";
import { Cover, Folded, Loc, ProvMark, Spoiler, Untranslated, WorkTitle } from "../../components/ui.tsx";
import type { AppLineage, AppRelation } from "../../data/app-data.ts";
import { authorLine, DATA, displayTitle, WORK } from "../../data/store.ts";
import { formatNumber, label, localize, t, untranslated, type Lang, type LocalizedText } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { filtersActive } from "../../state/address.ts";
import { SCREEN_INFO } from "../screens.ts";
import { axis, r1 } from "../timeline/geometry.ts";

const LINEAGE = new Map(DATA.lineages.map((l) => [l.id, l]));

/** The relation recorded between two consecutive steps, either way round. */
function between(a: string, b: string): AppRelation | undefined {
  return DATA.relations.find((r) => (r.source === a && r.target === b) || (r.source === b && r.target === a));
}

const yearsOf = (l: AppLineage) => l.steps.map((s) => WORK.get(s.work)!.year);
const traditionsOf = (l: AppLineage) => new Set(l.steps.map((s) => WORK.get(s.work)!.traditions[0])).size;

function meta(l: AppLineage, lang: Lang) {
  const ys = yearsOf(l);
  const n = l.steps.length;
  const tr = traditionsOf(l);
  return t(lang, "lnMeta", ys[0]!, ys.at(-1)!, n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)), tr === 1 ? t(lang, "oneTradition") : t(lang, "nTraditions", formatNumber(tr, lang)));
}

/** A lineage's text, which sets the titles it names between asterisks: in italics. */
function Rich({ text, lang }: { text: LocalizedText; lang: Lang }) {
  return (
    <>
      {localize(text, lang)
        .split(/\*([^*]+)\*/)
        .map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))}
      {untranslated(text, lang) && <Untranslated lang={lang} />}
    </>
  );
}

/** A text that tells an ending waits behind the spoiler switch. */
const Told = ({ spoiler, lang, children }: { spoiler?: boolean; lang: Lang; children: ReactNode }) => (spoiler ? <Spoiler lang={lang}>{children}</Spoiler> : <>{children}</>);

/**
 * A lineage's steps on the years, the years before 1800 compressed as on the timeline, the years
 * above the line: a dot per step, the step in view in paper, each dot a button.
 */
export function Rail({ l, width, current, onPick, lang }: { l: AppLineage; width: number; current: number; onPick: (k: number) => void; lang: Lang }) {
  const { addr } = useApp();
  const xL = 14;
  const xR = width - 14;
  const { x } = axis(xL, xR, Math.min(90, width * 0.16));
  const ticks = [1800, 1900, 2000].filter((y) => x(y) - xL > 30);
  const y0 = 24;
  return (
    <svg className="ln-rail" width={width} height={y0 + 24} role="group" aria-label={t(lang, "lnRail")}>
      <line x1={xL} x2={xR} y1={y0} y2={y0} stroke="rgba(232,237,242,.3)" aria-hidden="true" />
      {ticks.map((y) => (
        <g key={y} aria-hidden="true">
          <line x1={r1(x(y))} x2={r1(x(y))} y1={y0 - 7} y2={y0 - 3} stroke="#8d9aa8" />
          <text x={r1(x(y))} y={y0 - 11} className="t12 n i3" textAnchor="middle">
            {y}
          </text>
        </g>
      ))}
      {l.steps.map((s, k) => {
        const w = WORK.get(s.work)!;
        const on = k === current;
        const sel = addr.sel === s.work;
        const cx = r1(x(w.year));
        const dot = <circle cx={cx} cy={y0} r={on ? 6 : 4.5} fill={on ? "#ece3d0" : "#b3bfcb"} stroke={sel ? "#ece3d0" : "none"} strokeWidth={2.2} />;
        return (
          <g
            key={s.work}
            role="button"
            tabIndex={0}
            className="ln-dot"
            aria-label={`${t(lang, "step", k + 1, l.steps.length)}: ${displayTitle(w, lang)}, ${w.year}`}
            aria-current={on ? "step" : undefined}
            data-tip={tipText(`${k + 1} · ${displayTitle(w, lang)}`, `${w.year} · ${authorLine(w, lang)}`)}
            onClick={() => onPick(k)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onPick(k))}
          >
            <circle cx={cx} cy={y0} r={12} fill="transparent" />
            {dot}
            {on && (
              <text x={cx} y={y0 + 20} className="t12 n" textAnchor="middle" fill="#ece3d0">
                {w.year}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * A lineage's works on the years, the years above the line, each dot joined by a curve to its cover
 * in the row below, in the order of the works; a work's title, year and author come up under the
 * pointer. On a card it repeats the title and the span above it, so a screen reader skips it; with
 * `link` (the essay's figure) each cover opens the work's page in a new tab.
 */
export function LineageRail({ l, width, coverMax, lang, link }: { l: AppLineage; width: number; coverMax: number; lang: Lang; link?: (id: string) => string }) {
  const xL = 12;
  const xR = width - 12;
  const { x } = axis(xL, xR, Math.min(90, width * 0.16));
  const ticks = [1800, 1900, 2000];
  const n = l.steps.length;
  const slot = (xR - xL) / Math.max(n, 1);
  const cw = Math.min(coverMax, slot - 3);
  const ch = cw * 1.5;
  const lineY = 22;
  const coverY = lineY + Math.max(42, cw);
  return (
    <svg className="ln-card-rail" width={width} height={r1(coverY + ch + 2)} {...(link ? { role: "group", "aria-label": localize(l.title, lang) } : { "aria-hidden": true })}>
      <line x1={xL} x2={xR} y1={lineY} y2={lineY} stroke="rgba(232,237,242,.3)" />
      {ticks.map((y) => (
        <g key={y}>
          <line x1={r1(x(y))} x2={r1(x(y))} y1={lineY - 6} y2={lineY - 2} stroke="#8d9aa8" />
          <text x={r1(x(y))} y={lineY - 9} className="t12 n i3" textAnchor="middle">
            {y}
          </text>
        </g>
      ))}
      {l.steps.map((s, i) => {
        const w = WORK.get(s.work)!;
        const dx = r1(x(w.year));
        const cx = r1(xL + slot * i + slot / 2);
        const bend = r1((coverY - lineY) * 0.57);
        const tip = tipText(`${i + 1} · *${displayTitle(w, lang)}*`, `${w.year} · ${authorLine(w, lang)}`);
        const mark = (
          <>
            <path d={`M${dx} ${lineY}C${dx} ${lineY + bend} ${cx} ${coverY - bend} ${cx} ${coverY}`} fill="none" stroke="rgba(232,237,242,.32)" />
            <circle cx={dx} cy={lineY} r={3.6} fill="#b3bfcb" />
            {w.cover ? (
              <image href={w.cover.src} x={r1(cx - cw / 2)} y={coverY} width={r1(cw)} height={r1(ch)} preserveAspectRatio="xMidYMid slice" />
            ) : (
              <>
                <rect x={r1(cx - cw / 2)} y={coverY} width={r1(cw)} height={r1(ch)} fill="#2c3846" stroke="rgba(232,237,242,.28)" />
                <text x={cx} y={r1(coverY + ch / 2 + 5)} className="t12" textAnchor="middle" fill="#e8edf2">
                  {[...displayTitle(w, "en")][0]}
                </text>
              </>
            )}
          </>
        );
        return link ? (
          <a key={s.work} className="ln-cr-w" href={link(w.id)} target="_blank" rel="noopener" data-tip={tip} aria-label={`${displayTitle(w, lang)}, ${w.year}`}>
            {mark}
          </a>
        ) : (
          <g key={s.work} className="ln-cr-w" data-tip={tip}>
            {mark}
          </g>
        );
      })}
    </svg>
  );
}

function Card({ l, all, lang }: { l: AppLineage; all: number; lang: Lang }) {
  const { href, addr } = useApp();
  return (
    <li className="ln-card">
      <h2>
        <a id={`ln-${l.id}`} href={href({ sub: l.id })}>
          <Loc text={l.title} lang={lang} />
        </a>
      </h2>
      <p className="ln-meta">{meta(l, lang)}</p>
      {filtersActive(addr.filters) > 0 && <p className="ln-meta">{t(lang, "lnPass", formatNumber(l.steps.length, lang), formatNumber(all, lang))}</p>}
      <LineageRail l={l} width={340} coverMax={24} lang={lang} />
      <Told spoiler={l.summarySpoiler} lang={lang}>
        <Folded lang={lang} className="tx">
          <Rich text={l.summary} lang={lang} />
        </Folded>
      </Told>
      <a className="lnk ln-open" href={href({ sub: l.id })}>
        {t(lang, "openLineage")}
      </a>
    </li>
  );
}

/** The lineage last opened, so that coming back to the index gives the focus back to its card. */
let lastOpened: string | null = null;

/** The lineages and their steps that pass the filters; a lineage with none left drops. */
function Index({ shown }: { shown: AppLineage[] }) {
  const { addr } = useApp();
  const lang = addr.lang;
  useEffect(() => {
    if (!lastOpened) return;
    const a = document.getElementById(`ln-${lastOpened}`);
    lastOpened = null;
    a?.scrollIntoView({ block: "center" });
    a?.focus({ preventScroll: true });
  }, []);
  return (
    <main id="main" className="screen ln" tabIndex={-1} data-screen="lineages">
      <div className="scr-head">
        <h1 className="sec">{SCREEN_INFO.lineages.name[lang]}</h1>
        <p className="sub">{t(lang, "lnSub")}</p>
        {filtersActive(addr.filters) > 0 && <p className="sub">{t(lang, "lnOut")}</p>}
      </div>
      {shown.length ? (
        <ol className="ln-grid">
          {shown.map((l) => (
            <Card key={l.id} l={l} all={LINEAGE.get(l.id)!.steps.length} lang={lang} />
          ))}
        </ol>
      ) : (
        <p className="stage">{t(lang, "noMatch")}</p>
      )}
    </main>
  );
}

const stepId = (l: AppLineage, k: number) => `st-${l.id}-${k}`;

function Step({ l, k, lang }: { l: AppLineage; k: number; lang: Lang }) {
  const { href } = useApp();
  const s = l.steps[k]!;
  const w = WORK.get(s.work)!;
  const prev = l.steps[k - 1];
  const rel = prev ? between(prev.work, s.work) : undefined;
  const tradition = DATA.traditions[w.traditions[0] ?? ""];
  return (
    <>
      <div className="ln-n" aria-hidden="true">
        <span className="n">{k + 1}</span>
      </div>
      <a className="ln-cv" href={href({ sel: w.id })} tabIndex={-1} aria-hidden="true">
        <Cover work={w} width={96} height={144} lang={lang} decorative />
      </a>
      <div className="ln-body">
        <p className="ln-y n">
          {w.year}
          <span className="vh">, {t(lang, "step", k + 1, l.steps.length)}</span>
        </p>
        <h3 id={stepId(l, k)} tabIndex={-1}>
          <a href={href({ sel: w.id })}>
            <WorkTitle work={w} lang={lang} />
          </a>
        </h3>
        <p className="ln-by">
          {authorLine(w, lang)}
          {tradition && (
            <>
              {" · "}
              <Loc text={tradition.name} lang={lang} />
            </>
          )}{" "}
          · {label(lang, "level", w.level)}
          {w.provisional && (
            <>
              {" "}
              <ProvMark lang={lang} />
            </>
          )}
        </p>
        {rel && prev && (
          <div className="ln-rel">
            <p>
              {t(lang, "relPrev")} <WorkTitle work={WORK.get(prev.work)!} lang={lang} />: {label(lang, "relationType", rel.type)} · {label(lang, "evidence", rel.evidence)}
            </p>
            {/* The relation's description can tell the ending the step's text hides. */}
            <Told spoiler={s.spoiler} lang={lang}>
              <Folded lang={lang} className="ln-rd">
                <Loc text={rel.description} lang={lang} />
              </Folded>
            </Told>
          </div>
        )}
        <div className="ln-tx">
          <Told spoiler={s.spoiler} lang={lang}>
            <p className="tx">
              <Rich text={s.text} lang={lang} />
            </p>
          </Told>
        </div>
      </div>
    </>
  );
}

const smooth = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

/** A lineage, with the steps that pass the filters; `all` is how many it has. */
function OneLineage({ l, all }: { l: AppLineage; all: number }) {
  const { addr, href, phone } = useApp();
  const lang = addr.lang;
  const n = l.steps.length;
  // The step in view: the last whose top has passed a third of the window; on the phone, the one shown.
  const [at, setCur] = useState(() => Math.max(0, l.steps.findIndex((s) => s.work === addr.sel)));
  // A filter can leave fewer steps than the one in view.
  const cur = Math.min(at, n - 1);
  // When a filter changes the steps, the work in view stays in view, or the step nearest it in years.
  // This runs before the effect below records the work in view, so it reads the one before the change.
  const inView = useRef<string | null>(null);
  const stepsKey = l.steps.map((s) => s.work).join("|");
  useEffect(() => {
    const id = inView.current;
    if (!id) return;
    let k = l.steps.findIndex((s) => s.work === id);
    if (k < 0) {
      const y = WORK.get(id)?.year ?? 0;
      const gap = (i: number) => Math.abs((WORK.get(l.steps[i]!.work)?.year ?? 0) - y);
      k = l.steps.reduce((best, _s, i) => (gap(i) < gap(best) ? i : best), 0);
    }
    setCur(k);
    // Only when the steps change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepsKey]);
  useEffect(() => {
    inView.current = l.steps[cur]?.work ?? null;
  });
  const list = useRef<HTMLOListElement>(null);
  const [width, setWidth] = useState(800);
  const head = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = head.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // A lineage opens at its top, the focus on its title, unless a step's work is open in the panel.
  // A work open in the panel that is a step of the lineage brings its step into view instead.
  useLayoutEffect(() => {
    lastOpened = l.id;
    const k = l.steps.findIndex((s) => s.work === addr.sel);
    if (k >= 0 && !phone) {
      (list.current?.children[k] as HTMLElement | undefined)?.scrollIntoView({ block: "start" });
      return;
    }
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
    // Only on opening the lineage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [l.id]);
  // On the phone a step chosen with the buttons comes into view with the focus on its title.
  const moved = useRef(false);
  useEffect(() => {
    if (!phone || !moved.current) return;
    moved.current = false;
    const h = document.getElementById(stepId(l, cur));
    h?.scrollIntoView({ behavior: smooth(), block: "center" });
    h?.focus({ preventScroll: true });
  }, [cur, phone, l]);
  // While a step chosen on the rail scrolls into view, the scroll does not choose another.
  const aiming = useRef<{ k: number; until: number } | null>(null);
  useEffect(() => {
    if (phone) return;
    const onScroll = () => {
      if (aiming.current && Date.now() < aiming.current.until) return setCur(aiming.current.k);
      aiming.current = null;
      const items = [...(list.current?.children ?? [])] as HTMLElement[];
      const line = window.innerHeight / 3;
      let k = 0;
      items.forEach((it, i) => {
        if (it.getBoundingClientRect().top <= line) k = i;
      });
      // At the foot of the page the last steps cannot reach the line: the last is the one in view.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) k = items.length - 1;
      setCur(k);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [phone, l.id]);
  const go = useCallback(
    (k: number) => {
      const j = Math.max(0, Math.min(n - 1, k));
      setCur(j);
      if (phone) {
        moved.current = true;
        return;
      }
      const it = list.current?.children[j] as HTMLElement | undefined;
      aiming.current = { k: j, until: Date.now() + 900 };
      it?.scrollIntoView({ behavior: smooth(), block: "start" });
      it?.focus({ preventScroll: true });
    },
    [n, phone],
  );
  const onKey = (e: KeyboardEvent<HTMLElement>, k: number) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") (e.preventDefault(), go(k + 1));
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") (e.preventDefault(), go(k - 1));
  };
  // The ends only say they cannot go further, so the focus stays on the button.
  const nav = (
    <div className="ln-nav">
      <button type="button" className="pill" aria-disabled={cur === 0} onClick={() => cur > 0 && go(cur - 1)}>
        {t(lang, "prevStep")}
      </button>
      <span className="n" aria-hidden="true">
        {t(lang, "step", cur + 1, n)}
      </span>
      <button type="button" className="pill" aria-disabled={cur === n - 1} onClick={() => cur < n - 1 && go(cur + 1)}>
        {t(lang, "nextStep")}
      </button>
    </div>
  );
  const curWork = WORK.get(l.steps[cur]!.work)!;
  return (
    <main id="main" className={`screen ln one${phone ? " ph" : ""}`} tabIndex={-1} data-screen="lineages">
      <div className="ln-wrap" ref={head}>
        <a className="lnk ln-back" href={href({ sub: null })}>
          {t(lang, "allLineages")}
        </a>
        <div className="scr-head">
          <h1 className="sec">{SCREEN_INFO.lineages.name[lang]}</h1>
          <h2 className="ln-title" ref={title} tabIndex={-1}>
            <Loc text={l.title} lang={lang} />
          </h2>
          <p className="ln-meta">{meta(l, lang)}</p>
          {n < all && <p className="sub">{t(lang, "lnShown", formatNumber(n, lang), formatNumber(all, lang))}</p>}
          <div className="ln-sum">
            <Told spoiler={l.summarySpoiler} lang={lang}>
              <Folded lang={lang} className="tx">
                <Rich text={l.summary} lang={lang} />
              </Folded>
            </Told>
          </div>
        </div>
        <div className="ln-bar">
          <Rail l={l} width={Math.max(280, width)} current={cur} onPick={go} lang={lang} />
          {phone && nav}
        </div>
        {phone ? (
          <div className="ln-step ph-step" key={cur}>
            <Step l={l} k={cur} lang={lang} />
          </div>
        ) : (
          <ol className="ln-steps" ref={list}>
            {l.steps.map((s, k) => (
              <li
                key={s.work}
                className={`ln-step${k === cur ? " cur" : ""}`}
                tabIndex={-1}
                onKeyDown={(e) => onKey(e, k)}
                aria-current={k === cur ? "step" : undefined}
                aria-labelledby={stepId(l, k)}
              >
                <Step l={l} k={k} lang={lang} />
              </li>
            ))}
          </ol>
        )}
        {phone && nav}
        {phone && (
          <p className="vh" aria-live="polite">
            {`${t(lang, "step", cur + 1, n)}: ${displayTitle(curWork, lang)}, ${curWork.year}`}
          </p>
        )}
      </div>
    </main>
  );
}

/** The filters filter: each lineage keeps the steps whose work passes them. */
export function Lineages() {
  const { addr, href, passing } = useApp();
  const lang = addr.lang;
  const shown = useMemo(() => {
    const ids = new Set(passing.map((w) => w.id));
    return DATA.lineages.map((l) => ({ ...l, steps: l.steps.filter((s) => ids.has(s.work)) })).filter((l) => l.steps.length);
  }, [passing]);
  const l = addr.sub ? LINEAGE.get(addr.sub) : undefined;
  const one = l && shown.find((x) => x.id === l.id);
  // The summaries on the index tell no ending, so the spoiler switch waits for a lineage's steps.
  return (
    <>
      <ControlBar spoilers={!!one} />
      {one ? (
        <OneLineage key={one.id} l={one} all={l!.steps.length} />
      ) : l ? (
        <main id="main" className="screen ln one" tabIndex={-1} data-screen="lineages">
          <div className="ln-wrap">
            <a className="lnk ln-back" href={href({ sub: null })}>
              {t(lang, "allLineages")}
            </a>
            <h2 className="ln-title">
              <Loc text={l.title} lang={lang} />
            </h2>
            <p className="stage">{t(lang, "lnNone")}</p>
          </div>
        </main>
      ) : (
        <Index shown={shown} />
      )}
      <Legend kind="lineage" map={!!one} />
    </>
  );
}
