// The essay (docs/interface.md, "Essay"): the map read whole, from the precursors to the present, on
// one long page. The text is docs/essay.md, rendered at build time (scripts/export-essay.ts), one
// part to each of its headings; the sections are numbered, and the seven eras are the subsections of
// one section, "Eras". Its figures are the charts of the screens, drawn here over all the works, each
// with a link to its screen, and its cards lead to a screen. Every link of the essay opens in a new
// tab, so that the reader keeps their place: a work its page, a screen, another section. The contents stand in a column on the left, the part in view marked; a part chosen there goes
// into the address (`#/<lang>/essay/<part>`), so that it can be linked. On the phone and on a narrow
// screen the contents fold above the text. In Portuguese and Spanish a part shows its translation
// (docs/pt/, docs/es/), or, while it has none in step with the English, the English, marked.

import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";

import { ControlBar } from "../../components/Controls.tsx";
import { tipText } from "../../components/Tooltip.tsx";
import { Cover, Glyph, StanceValue, Untranslated, WorkTitle } from "../../components/ui.tsx";
import { WorkList, type WorkListOpen } from "../../components/WorkList.tsx";
import type { AppWork } from "../../data/app-data.ts";
import type { Axis } from "../../data/app-metrics.ts";
import { DATA } from "../../data/store.ts";
import ESSAY from "../../generated/essay.json";
import { formatNumber, localize, t, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { ScreenIcon } from "../home/icons.tsx";
import { useScreenWidth } from "../river/River.tsx";
import { MENU, SCREEN_INFO } from "../screens.ts";
import { AXIS_NAME, inkOf, Overview, plab, type OpenAll } from "../stance/Stance.tsx";
import { codesOf, inPeriod, overallRows, stanceTable, type Period } from "../stance/table.ts";
import { LineageRail } from "../lineages/Lineages.tsx";
import { CanonView } from "../traditions/Traditions.tsx";

type Block = { t: "html"; html: string } | { t: "figure"; kind: string; addr: string; caption: string } | { t: "map"; addr: string; caption: string };
type Body = { title: string; blocks: Block[]; words: number };
type Part = { id: string; era: boolean } & Body & Partial<Record<Exclude<Lang, "en">, Body>>;
const PARTS = ESSAY.parts as unknown as Part[];
const WORDS = PARTS.reduce((a, p) => a + p.words, 0);

/**
 * The section that holds the eras, in the address and as the id of its heading. Its own part, "Eras"
 * in docs/essay.md, opens it: the heading of the group and the paragraph under it.
 */
const ERA_SECTION = "eras";
type Section = { kind: "part"; part: Part; num: string } | { kind: "eras"; num: string; intro?: Part; parts: { part: Part; num: string }[] };
/** The outline: the sections numbered in order, the eras as the subsections of one ("2.1", "2.2"…). */
const OUTLINE: Section[] = [];
for (const p of PARTS) {
  const last = OUTLINE[OUTLINE.length - 1];
  if (p.id === ERA_SECTION) OUTLINE.push({ kind: "eras", num: String(OUTLINE.length + 1), intro: p, parts: [] });
  else if (!p.era) OUTLINE.push({ kind: "part", part: p, num: String(OUTLINE.length + 1) });
  else if (last?.kind === "eras") last.parts.push({ part: p, num: `${last.num}.${last.parts.length + 1}` });
  else OUTLINE.push({ kind: "eras", num: String(OUTLINE.length + 1), parts: [{ part: p, num: `${OUTLINE.length + 1}.1` }] });
}
const NUM = new Map(OUTLINE.flatMap((s) => (s.kind === "part" ? [[s.part.id, s.num] as const] : s.parts.map((x) => [x.part.id, x.num] as const))));
const ERAS_NUM = OUTLINE.find((s) => s.kind === "eras")?.num ?? "";

/** A part in the reader's language, or in English while it has no translation in step. */
const bodyOf = (p: Part, lang: Lang): Body | undefined => (lang === "en" ? undefined : p[lang]);

const headId = (id: string) => `es-${id}`;
const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
const mean1 = (v: number, lang: Lang) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${formatNumber(Math.abs(v), lang, 1)}`;

// The figures are drawn over all the works, whatever the filters: they are the essay's evidence.
const ALL_ROWS = overallRows(DATA.works);
const SOCIETY = stanceTable(DATA.works, "society", false);
const LINEAGE = new Map(DATA.lineages.map((l) => [l.id, l]));

/** An element's width, followed as it changes. */
function useWidth(ref: RefObject<HTMLElement | null>): number {
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setW(el.clientWidth);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

type OpenStrip = (code: string, p: Period, x: number, y: number) => void;

/** One theme's row of the stance map, on the society: a cell per period, in the stance palette. */
function Strip({ code, narrow, open, lang }: { code: string; narrow: boolean; open: OpenStrip; lang: Lang }) {
  const cells = SOCIETY.cells.get(code) ?? [];
  const name = localize(DATA.codes[code]!.label, lang);
  const cols: CSSProperties = { gridTemplateColumns: narrow ? "repeat(auto-fill, minmax(58px, 1fr))" : `repeat(${SOCIETY.periods.length}, minmax(0, 1fr))` };
  return (
    <div className="es-strip">
      <p className="es-strip-h">{t(lang, "esStrip", name)}</p>
      <ol style={cols}>
        {SOCIETY.periods.map((p, k) => {
          const c = cells[k];
          const ink = c ? inkOf(c.mean) : undefined;
          return (
            <li key={p.start}>
              <span className="es-strip-p n">{p.early ? `<${p.to}` : p.start}</span>
              {c ? (
                <button
                  type="button"
                  className="hc n"
                  style={{ backgroundColor: ink, "--c": ink } as CSSProperties}
                  data-tip={tipText(`${name} · ${plab(p, lang)}`, t(lang, "meanOf", mean1(c.mean, lang)), nWorks(c.n, lang), t(lang, "clickCell"))}
                  aria-label={`${plab(p, lang)}: ${t(lang, "meanOf", mean1(c.mean, lang))}, ${nWorks(c.n, lang)}`}
                  onClick={(e) => open(code, p, e.clientX, e.clientY)}
                >
                  {mean1(c.mean, lang)}
                </button>
              ) : (
                <span className="hc0">
                  <span className="vh">{t(lang, "noWorksKey")}</span>
                </span>
              )}
              <span className="es-strip-n n">{c ? c.n : ""}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * A lineage as the Lineages screen draws it: its works on the years, each joined to its cover in the
 * row below, in order; a work's title, year and author come up under the pointer, and its cover
 * opens its page.
 */
function LineageFigure({ id, width, workHref, lang }: { id: string; width: number; workHref: (id: string) => string; lang: Lang }) {
  return <LineageRail l={LINEAGE.get(id)!} width={width} coverMax={44} lang={lang} link={workHref} />;
}

/** The eras of the essay's parts, in order: the first takes every work before the second. */
const ERAS = DATA.eras.filter((e) => e.kind === "era").sort((a, b) => a.start - b.start);
function eraWorks(id: string): AppWork[] {
  const i = ERAS.findIndex((e) => e.id === id);
  const e = ERAS[i]!;
  const from = i === 0 ? -Infinity : e.start;
  const to = e.end ?? Infinity;
  return DATA.works.filter((w) => w.year >= from && w.year <= to);
}

/**
 * An era's shelf: its core works as covers, in the order of the years, each opening its record. The
 * essay comments on every one of them; the rest of the era is a link away, in the catalog.
 */
function Shelf({ id, workHref, lang }: { id: string; workHref: (id: string) => string; lang: Lang }) {
  const core = eraWorks(id).filter((w) => w.level === "core");
  return (
    <div className="es-shelf">
      <p className="es-shelf-h">
        {t(lang, "esShelfCore")} <span className="n">{formatNumber(core.length, lang)}</span>
      </p>
      <ol className="es-covers">
        {core.map((w) => (
          <li key={w.id}>
            <a href={workHref(w.id)} target="_blank" rel="noopener">
              <Cover work={w} width={80} height={120} lang={lang} />
              <span className="es-cv-t">
                <WorkTitle work={w} lang={lang} />
              </span>
              <span className="n">{w.year}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

type Opens = { all: OpenAll; strip: OpenStrip; list: (l: WorkListOpen) => void };

function Figure({ b, width, workHref, opens, lang }: { b: Extract<Block, { t: "figure" }>; width: number; workHref: (id: string) => string; opens: Opens; lang: Lang }) {
  const [kind, id] = b.kind.split(":") as [string, string | undefined];
  const chart =
    kind === "stance-all" ? (
      <Overview rows={ALL_ROWS} width={width} hideHorizon={false} open={opens.all} />
    ) : kind === "stance-row" ? (
      <Strip code={id!} narrow={width < 620} open={opens.strip} lang={lang} />
    ) : kind === "lineage" ? (
      <LineageFigure id={id!} width={width} workHref={workHref} lang={lang} />
    ) : kind === "canon" ? (
      <CanonView column={width < 760} narrow={width < 980} open={opens.list} lang={lang} level={3} />
    ) : kind === "shelf" ? (
      <Shelf id={id!} workHref={workHref} lang={lang} />
    ) : null;
  return (
    <figure className="es-fig">
      {chart}
      <figcaption>
        <span dangerouslySetInnerHTML={{ __html: b.caption }} />{" "}
        <a className="lnk" href={`#/${lang}/${b.addr}`} target="_blank" rel="noopener">
          {t(lang, "esOpen")}
        </a>
      </figcaption>
    </figure>
  );
}

/** A card: a screen of the map, what the essay sends the reader there for, and the way in. */
function Card({ b, lang }: { b: Extract<Block, { t: "map" }>; lang: Lang }) {
  const screen = b.addr.split(/[/?]/)[0] as (typeof MENU)[number];
  return (
    <a className="es-card" href={`#/${lang}/${b.addr}`} target="_blank" rel="noopener">
      <ScreenIcon name={screen} />
      <span className="es-card-t">
        <b>{SCREEN_INFO[screen === "work" ? "timeline" : screen].name[lang]}</b>
        <span dangerouslySetInnerHTML={{ __html: b.caption }} />
      </span>
      <span className="es-card-go" aria-hidden="true">
        <Glyph name="right" size={16} />
      </span>
    </a>
  );
}

/**
 * The part whose heading was last scrolled past, for the contents: a heading chosen there lands
 * some 72 px from the top, 24 px under the header.
 */
const READ_LINE = 200;

/** The attributes of a link of the essay: every one opens in a new tab, the essay keeping its place. */
const NEW_TAB = ' target="_blank" rel="noopener"';
function useCurrent(): string {
  const [current, setCurrent] = useState(PARTS[0]!.id);
  useEffect(() => {
    let frame = 0;
    const find = () => {
      frame = 0;
      let at = PARTS[0]!.id;
      for (const p of PARTS) {
        const el = document.getElementById(headId(p.id));
        if (el && el.getBoundingClientRect().top < READ_LINE) at = p.id;
      }
      setCurrent(at);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(find);
    };
    find();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return current;
}

function Contents({ current, pick, lang }: { current: string; pick: (id: string) => void; lang: Lang }) {
  const { href } = useApp();
  const entry = (id: string, num: string, title: string) => (
    <a
      href={href({ sub: id })}
      aria-current={id === current ? "location" : undefined}
      onClick={(e) => {
        e.preventDefault();
        pick(id);
      }}
    >
      <span className="es-num">{num}</span> <span>{title}</span>
    </a>
  );
  const titleOf = (p: Part) => (bodyOf(p, lang) ?? p).title;
  return (
    <ol>
      {OUTLINE.map((s) =>
        s.kind === "part" ? (
          <li key={s.part.id}>{entry(s.part.id, s.num, titleOf(s.part))}</li>
        ) : (
          <li key={ERA_SECTION}>
            {entry(ERA_SECTION, s.num, s.intro ? titleOf(s.intro) : t(lang, "esEras"))}
            <ol>
              {s.parts.map((x) => (
                <li key={x.part.id}>{entry(x.part.id, x.num, titleOf(x.part))}</li>
              ))}
            </ol>
          </li>
        ),
      )}
    </ol>
  );
}

export function Essay() {
  const { addr, go, phone } = useApp();
  const lang = addr.lang;
  const article = useRef<HTMLElement>(null);
  const width = useWidth(article);
  // One column below 1,000 px of screen (beside the work panel, the screen it leaves). Decided from
  // the screen, never from the text's own width, which the decision itself changes.
  const screenW = useScreenWidth();
  const column = phone || screenW < 1000;
  // A figure's frame takes 22 px of padding on each side, 14 on the phone.
  const figW = Math.max(260, Math.min(width, 1040) - (phone ? 30 : 46));
  const current = useCurrent();

  // The part in the address is scrolled to when the essay opens on it or when it changes; without
  // one the essay opens at its top. The figures take their width, and the fonts their metrics, a
  // moment later: the part is found again then.
  useLayoutEffect(() => {
    const find = () => {
      if (addr.sub) document.getElementById(headId(addr.sub))?.scrollIntoView({ block: "start" });
      else window.scrollTo(0, 0);
    };
    find();
    let live = true;
    void document.fonts?.ready.then(() => live && find());
    const timer = window.setTimeout(() => live && find(), 250);
    // Scrolling by the reader in the meantime keeps the reader's place.
    const stop = () => (live = false);
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });
    return () => {
      live = false;
      window.clearTimeout(timer);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [addr.sub]);
  const pick = useCallback(
    (id: string) => {
      const el = document.getElementById(headId(id));
      el?.scrollIntoView({ block: "start" });
      el?.focus({ preventScroll: true });
      go({ sub: id }, { replace: true });
    },
    [go],
  );

  // The links of the text, resolved in the reader's language. A work opens its own page
  // (`#/<lang>/work/<id>`), in a new tab as every link of the essay does.
  const workHref = useCallback((id: string) => `#/${lang}/work/${id}`, [lang]);
  const resolve = useMemo(() => {
    const cache = new Map<string, string>();
    return (html: string) => {
      let out = cache.get(html);
      if (out === undefined) {
        // Every link opens in a new tab, so that the reader keeps their place in the essay: a work
        // its page, a screen of the map, another section of the essay.
        out = html
          .replace(/href="@work:([a-z0-9-]+)"/g, (_m, id: string) => `href="${workHref(id)}"${NEW_TAB}`)
          .replace(/href="@map:([^"]*)"/g, (_m, a: string) => `href="#/${lang}/${a}"${NEW_TAB}`);
        cache.set(html, out);
      }
      return out;
    };
  }, [lang, workHref]);

  // The works behind a mark of a figure, as on the screens the figures come from.
  const [list, setList] = useState<(WorkListOpen & { axis?: Axis }) | null>(null);
  const close = useCallback(() => setList(null), []);
  const opens = useMemo<Opens>(
    () => ({
      all: (p, a, x, y) => {
        const works = DATA.works.filter((w) => inPeriod(w, p) && !(a === "horizon" && w.stance.horizonUnknown));
        setList({ title: t(lang, "stViewAll"), sub: `${plab(p, lang)} · ${t(lang, AXIS_NAME[a])} · ${nWorks(works.length, lang)}`, works, x, y, axis: a });
      },
      strip: (code, p, x, y) => {
        const works = DATA.works.filter((w) => inPeriod(w, p) && codesOf(w).has(code));
        setList({ title: localize(DATA.codes[code]!.label, lang), sub: `${plab(p, lang)} · ${t(lang, "societyAx")} · ${nWorks(works.length, lang)}`, works, x, y, axis: "society" });
      },
      list: (l) => setList(l),
    }),
    [lang],
  );
  // The essay tells endings (its introduction warns of it), so a figure's list shows every horizon.
  const after = list?.axis ? (w: AppWork) => <StanceValue v={w.stance[list.axis!]} unknown={list.axis === "horizon" && w.stance.horizonUnknown} lang={lang} /> : undefined;

  const englishOnly = lang !== "en" && PARTS.some((p) => !bodyOf(p, lang));
  const words = PARTS.reduce((a, p) => a + (bodyOf(p, lang) ?? p).words, 0) || WORDS;
  const minutes = Math.max(5, Math.round(words / 230 / 5) * 5);

  return (
    <>
      {/* No spoiler switch: the essay tells endings, and its introduction says so. */}
      <ControlBar filters={false} spoilers={false} />
      <main id="main" className={`screen es${column ? " col" : ""}`} tabIndex={-1} data-screen="essay">
        <div className="es-grid">
          {!column && (
            <nav className="es-toc" aria-label={t(lang, "esPartsL")}>
              <p className="es-toc-h">{t(lang, "esParts")}</p>
              <Contents current={current} pick={pick} lang={lang} />
            </nav>
          )}
          <article className="es-art" ref={article}>
            <header className="es-head">
              <p className="es-kicker">{SCREEN_INFO.essay.name[lang]}</p>
              <h1 className="es-title">{t(lang, "esTitle")}</h1>
              <p className="es-lead">{t(lang, "esLead")}</p>
              <p className="es-meta">{t(lang, "esRead", formatNumber(words, lang), formatNumber(minutes, lang))}</p>
              {englishOnly && (
                <p className="es-meta">
                  {t(lang, "esEnglish")}
                  <Untranslated lang={lang} />
                </p>
              )}
            </header>
            {column && (
              <details className="es-toc-ph">
                <summary>{t(lang, "esParts")}</summary>
                <nav aria-label={t(lang, "esPartsL")}>
                  <Contents current={current} pick={pick} lang={lang} />
                </nav>
              </details>
            )}
            {PARTS.map((p, i) => {
              const tr = bodyOf(p, lang);
              const body = tr ?? p;
              const H = p.era ? "h3" : "h2";
              // The part "Eras" is the heading of the eras' section, with its paragraph; without it
              // the section still gets its heading before the first era.
              const group = p.id === ERA_SECTION;
              return (
                <Fragment key={p.id}>
                  {p.era && !PARTS[i - 1]?.era && PARTS[i - 1]?.id !== ERA_SECTION && (
                    <h2 className="es-h es-group" id={headId(ERA_SECTION)} tabIndex={-1}>
                      <span className="es-num">{ERAS_NUM}</span> <span>{t(lang, "esEras")}</span>
                    </h2>
                  )}
                <section className={group ? "es-part es-intro" : "es-part"} lang={lang !== "en" && !tr ? "en" : undefined} aria-labelledby={headId(p.id)}>
                  <H className={group ? "es-h es-group" : p.era ? "es-h es-sub" : "es-h"} id={headId(p.id)} tabIndex={-1}>
                    <span className="es-num">{group ? ERAS_NUM : NUM.get(p.id)}</span> <span>{body.title}</span>
                  </H>
                  {body.blocks.map((b, k) =>
                    b.t === "html" ? (
                      <div key={k} className="es-text" dangerouslySetInnerHTML={{ __html: resolve(b.html) }} />
                    ) : b.t === "figure" ? (
                      <Figure key={k} b={b} width={figW} workHref={workHref} opens={opens} lang={lang} />
                    ) : (
                      <Card key={k} b={b} lang={lang} />
                    ),
                  )}
                </section>
                </Fragment>
              );
            })}
          </article>
        </div>
        {list && <WorkList list={list} onClose={close} after={after} />}
      </main>
      {/* No footer: the essay draws no marks of its own to explain. */}
    </>
  );
}
