// The work panel (docs/interface.md, "Work panel"; docs/visual-system.md, "Layout" and
// "Components"): over the current screen on the desktop, a full-screen sheet on the phone.

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type Ref } from "react";

import { RELEVANCE_DIMENSIONS, type AppRelation, type AppWork } from "../data/app-data.ts";
import {
  ANTICIPATED,
  authorLine,
  DATA,
  displayTitle,
  eraOf,
  GROUP_INK,
  LINEAGES_OF,
  mainGroup,
  MEASURED,
  MOVEMENT,
  NEUTRAL_INK,
  personName,
  RELATIONS,
  RESONANCE,
  SUBGENRE,
  WORK,
  WORKS_BY_PERSON,
} from "../data/store.ts";
import { displayName, formatNumber, label, localize, t, untranslated, type Lang } from "../i18n.ts";
import { useApp } from "../state/app-state.tsx";
import { LangSwitch } from "./Header.tsx";
import { tipText } from "./Tooltip.tsx";
import { Cover, Folded, Glyph, LevelDot, Loc, Orig, Section, Spoiler, StanceScale, Strength, Weights, WorkTitle } from "./ui.tsx";

function useWindowWidth() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return w;
}

/** A link that selects another work, keeping the screen and the filters. */
function WorkLink({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  const { href } = useApp();
  return (
    <a className={className} href={href({ sel: id })}>
      {children}
    </a>
  );
}

const seriesTitle = (s: { main: string; en?: string; es?: string; pt?: string }, lang: Lang) => (lang === "en" ? undefined : s[lang]) ?? s.en ?? s.main;

// --- Header: title, facts, cover, relevance --------------------------------------------------------

function TitleBlock({ w, lang, h1 }: { w: AppWork; lang: Lang; h1: Ref<HTMLHeadingElement> }) {
  const shown = displayTitle(w, lang);
  return (
    <>
      <h1 id="work-title" ref={h1} tabIndex={-1}>
        <WorkTitle work={w} lang={lang} />
      </h1>
      {w.titles.main !== shown ? (
        <div className="orig">
          {t(lang, "original")}:{" "}
          <i>
            <Orig text={w.titles.main} lang={w.titleLang} />
          </i>
          {w.titles.mainLatin && ` (${w.titles.mainLatin})`}
        </div>
      ) : (
        w.titles.mainLatin && (
          <div className="orig">
            <i>{w.titles.mainLatin}</i>
          </div>
        )
      )}
      <div className="byl">{authorLine(w, lang)}</div>
    </>
  );
}

/** The awards, each on a line of its own; past three lines of text, the rest wait behind "Read more". */
function Awards({ awards, lang }: { awards: NonNullable<AppWork["awards"]>; lang: Lang }) {
  return (
    <Folded lang={lang} className="awl">
      {awards.map((a, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {[a.award, a.category].filter(Boolean).join(", ")}, <span className="n">{a.year}</span> ({t(lang, a.result)})
        </Fragment>
      ))}
    </Folded>
  );
}

function Facts({ w, lang }: { w: AppWork; lang: Lang }) {
  const era = eraOf(w.year);
  const series = w.series ? DATA.series[w.series.id] : undefined;
  const rows: [string, ReactNode][] = [];
  const otherYears: [string, number | undefined][] = [
    [t(lang, "writtenY"), w.writtenYear],
    [t(lang, "bookY"), w.bookYear],
    [t(lang, "firstPartY"), w.firstPartYear],
  ];
  rows.push([
    t(lang, "year"),
    <>
      <span className="n">
        {w.circa ? `${t(lang, "circa")} ` : ""}
        {w.year}
      </span>
      {otherYears.map(([name, y]) =>
        y ? (
          <div className="yr2" key={name}>
            {name} <span className="n">{y}</span>
          </div>
        ) : null,
      )}
    </>,
  ]);
  if (era)
    rows.push([
      t(lang, "era"),
      <>
        <Loc text={era.name} lang={lang} />{" "}
        <span className="n exn">{era.end === undefined ? `${t(lang, "since")} ${era.start}` : `${era.start}–${era.end}`}</span>
      </>,
    ]);
  // The movements and the subgenres just below the era, as the reader asked (2026-11-02).
  if (w.movements?.length) rows.push([t(lang, "movements"), w.movements.map((m) => (MOVEMENT.get(m) ? localize(MOVEMENT.get(m)!.name, lang) : m)).join(", ")]);
  // Each subgenre with its definition and its evidence as a tooltip, and for a screen reader.
  if (w.subgenres?.length)
    rows.push([
      t(lang, "subgenres"),
      w.subgenres.map((s, i) => {
        const def = SUBGENRE.get(s.id);
        const name = def ? localize(def.name, lang) : s.id;
        const evidence =
          s.evidence === "code" ? t(lang, "subgenreCode") : s.evidence === "named" ? t(lang, "subgenreNamed", s.source?.label ?? "") : t(lang, "subgenreInferred", s.reason ?? "");
        const definition = def ? localize(def.definition, lang) : "";
        return (
          <span key={s.id}>
            {i > 0 && ", "}
            <span className="tipd" tabIndex={0} data-tip={tipText(name, definition, evidence, def && untranslated(def.definition, lang) && t(lang, "untr"))}>
              {name}
              <span className="vh">
                : {definition} {evidence}
              </span>
            </span>
          </span>
        );
      }),
    ]);
  rows.push([t(lang, w.traditions.length > 1 ? "traditions" : "tradition"), w.traditions.map((id) => (DATA.traditions[id] ? localize(DATA.traditions[id].name, lang) : id)).join(", ")]);
  rows.push([t(lang, "language1"), displayName(lang, "language", w.language)]);
  rows.push([t(lang, "country"), displayName(lang, "region", w.country)]);
  rows.push([t(lang, "format"), label(lang, "format", w.format)]);
  rows.push([t(lang, "venue"), label(lang, "venue", w.venue)]);
  if (w.boundary) {
    const kind = label(lang, "boundary", w.boundary.kind);
    rows.push([
      t(lang, "boundaryL"),
      <span className="tipd" tabIndex={0} data-tip={tipText(`${t(lang, "boundaryL")}: ${kind}`, t(lang, "boundaryWhat"), localize(w.boundary.note, lang), untranslated(w.boundary.note, lang) && t(lang, "untr"))}>
        {kind}
      </span>,
    ]);
  }
  if (series && w.series)
    rows.push([
      t(lang, "series"),
      <>
        <i>{seriesTitle(series.title, lang)}</i>, {t(lang, "seriesV", formatNumber(w.series.position, lang), series.volumes.length)}
      </>,
    ]);
  if (w.editors?.length) rows.push([t(lang, "editors"), w.editors.map((id) => personName(id, lang)).join(", ")]);
  if (w.reprints) {
    const reprinted = w.reprints.works.map((id) => WORK.get(id)).filter((o): o is AppWork => !!o);
    rows.push([
      t(lang, "collects"),
      <>
        {[t(lang, "collectsV", reprinted.length), w.reprints.contents && t(lang, "contentsV", w.reprints.contents)].filter(Boolean).join(" · ")}:{" "}
        {reprinted.map((o, i) => (
          <span key={o.id}>
            {i > 0 && ", "}
            <WorkLink id={o.id}>
              <i>
                <WorkTitle work={o} lang={lang} />
              </i>
            </WorkLink>
          </span>
        ))}
      </>,
    ]);
  }
  if (w.titles.first)
    rows.push([
      t(lang, "firstTitle"),
      <i>
        <Orig text={w.titles.first} lang={w.titleLang} />
      </i>,
    ]);
  if (w.provisional) rows.push([t(lang, "relevance"), t(lang, "provV")]);
  if (w.precursor) rows.push([t(lang, "precursor"), t(lang, "precursorV")]);
  if (w.awards?.length) rows.push([t(lang, "awards"), <Awards key={w.id} awards={w.awards} lang={lang} />]);
  return (
    <dl className="kv">
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: "contents" }}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function CoverFigure({ w, lang, width }: { w: AppWork; lang: Lang; width: number }) {
  const c = w.cover;
  const height = c ? Math.round((width * c.height) / c.width) : Math.round(width * 1.5);
  const credit = c && [c.credit && localize(c.credit, lang), label(lang, "license", c.license)].filter(Boolean).join(", ");
  return (
    <figure>
      <Cover work={w} width={width} height={height} lang={lang} big />
      {c && (
        <figcaption className="cap">
          {localize(c.edition, lang)} · {t(lang, c.firstEdition ? "firstEd" : "laterEd")} · {t(lang, "cover")}: {c.sourceUrl ? <a href={c.sourceUrl}>{credit}</a> : credit}
        </figcaption>
      )}
    </figure>
  );
}

function Relevance({ w, lang }: { w: AppWork; lang: Lang }) {
  const r = w.relevance;
  return (
    <>
      <div className="rlv">
        <LevelDot level={w.level} ink={GROUP_INK[mainGroup(w)] ?? NEUTRAL_INK} />
        {label(lang, "level", w.level)}
      </div>
      {r.override && (
        <p className="ex-p" style={{ margin: "0 0 10px" }}>
          {t(lang, "override")}: <Loc text={r.override.reason} lang={lang} />
        </p>
      )}
      <ul className="rv3">
        {RELEVANCE_DIMENSIONS.map((d, i) => {
          const v = r.scores[i] ?? 0;
          const name = label(lang, "relevanceDimension", d);
          const meaning = label(lang, "relevanceMeaning", d);
          return (
            <li key={d} data-tip={tipText(name, t(lang, "of3", v), meaning)}>
              <Weights value={v} aria={`${name}: ${v}/3`} />
              {name}
              <span className="vh">: {meaning}</span>
            </li>
          );
        })}
      </ul>
      <Folded
        lang={lang}
        className="tx sm"
        more={
          <div className="srcs">
            <div className="rsub">{t(lang, "sources")}</div>
            {r.sources.map((s, i) => {
              const note = s.note && <span className="vh">: {s.note}</span>;
              return s.url ? (
                <a key={i} href={s.url} target="_blank" rel="noopener" data-tip={s.note ? tipText(s.label, s.note) : undefined}>
                  {s.label}
                  {note}
                </a>
              ) : (
                <span key={i} tabIndex={s.note ? 0 : undefined} data-tip={s.note ? tipText(s.label, s.note) : undefined}>
                  {s.label}
                  {note}
                </span>
              );
            })}
          </div>
        }
      >
        <Loc text={r.justification} lang={lang} />
      </Folded>
    </>
  );
}

// --- Left column: stance, explore, lineage, anticipated, author ---------------------------------

function Stance({ w, lang }: { w: AppWork; lang: Lang }) {
  const { spoilers } = useApp();
  const [shown, setShown] = useState(false);
  const open = spoilers || shown;
  const s = w.stance;
  // An ending no source tells: the horizon is missing, so no cell is marked and nothing is hidden.
  const unknown = !!s.horizonUnknown;
  return (
    <>
      {s.ambivalent && (
        <p className="ex-p" style={{ margin: "0 0 12px" }}>
          {t(lang, "ambivalentT")}
        </p>
      )}
      <StanceScale axis="society" value={s.society} lang={lang} />
      <StanceScale axis="novum" value={s.novum} lang={lang} />
      <StanceScale axis="horizon" value={open && !unknown ? s.horizon : 99} lang={lang} hidden={!open && !unknown} onShow={() => setShown(true)}>
        {!open && !unknown && <div className="spn">{t(lang, "spoilerNote")}</div>}
        {unknown && <div className="spn">{t(lang, "unknownEnd")}</div>}
      </StanceScale>
      <div className="ax snote">
        <div className="axn">{t(lang, "stanceNote")}</div>
        {open ? (
          <p className="tx">
            <Loc text={s.note} lang={lang} />
          </p>
        ) : (
          <div className="st-h">
            <button type="button" className="pill sm" onClick={() => setShown(true)}>
              {t(lang, "show")}
            </button>
            <span className="spn">{t(lang, "spoilerNote")}</span>
          </div>
        )}
      </div>
    </>
  );
}

function Explore({ w, lang }: { w: AppWork; lang: Lang }) {
  const res = RESONANCE.get(w.id);
  const rel = RELATIONS.get(w.id);
  return (
    <>
      <div className="ex-l">{t(lang, "resonance")}</div>
      {res ? (
        <>
          <div className="ex-v">
            <span className="big2">
              <Glyph name="diamond" size={14} />
              <span className="n">{res.rank}</span>
            </span>
            <span className="n ex-of">{t(lang, "resonanceOf", MEASURED)}</span>
            {res.robust === false && (
              <span className="nr-t" tabIndex={0} data-tip={tipText(t(lang, "notRobust"), t(lang, "resNoteWeak", MEASURED))}>
                ≈ {t(lang, "notRobust")}
              </span>
            )}
          </div>
          <p className="ex-p">{t(lang, res.robust === false ? "resNoteWeak" : res.robust === null ? "resNoteUnchecked" : "resNote", MEASURED)}</p>
        </>
      ) : (
        <p className="ex-p">{t(lang, "resUndefined")}</p>
      )}
      <p className="ex-p">{t(lang, "relCount", rel?.earlier.length ?? 0, rel?.later.length ?? 0)}</p>
    </>
  );
}

function Lineages({ w, lang }: { w: AppWork; lang: Lang }) {
  const { href, spoilers } = useApp();
  return (
    <>
      {(LINEAGES_OF.get(w.id) ?? []).map((l) => {
        const at = l.steps.findIndex((s) => s.work === w.id);
        return (
          <div key={l.id}>
            <div className="lnt">
              <a href={href({ screen: "lineages", sub: l.id })}>
                <Loc text={l.title} lang={lang} />
              </a>
            </div>
            <div className="sub">{t(lang, "step", at + 1, l.steps.length)}</div>
            <ol className="lin">
              {l.steps.map((s) => {
                const sw = WORK.get(s.work);
                if (!sw) return null;
                const title = displayTitle(sw, lang);
                return (
                  <li key={s.work} className={s.work === w.id ? "cur" : undefined} data-tip={tipText(`${title} · ${sw.year}`, s.spoiler && !spoilers ? t(lang, "spoilerNote") : localize(s.text, lang), !(s.spoiler && !spoilers) && untranslated(s.text, lang) && t(lang, "untr"))}>
                    <WorkLink id={s.work}>
                      <span className="dot" />
                      <span className="y n">{sw.year}</span>
                      <Cover work={sw} width={34} height={50} lang={lang} />
                      <span className="tt">
                        <WorkTitle work={sw} lang={lang} />
                        <small>
                          {authorLine(sw, lang)}
                          {s.work === w.id && ` · ${t(lang, "thisWork")}`}
                        </small>
                      </span>
                    </WorkLink>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      })}
    </>
  );
}

function Anticipated({ w, lang }: { w: AppWork; lang: Lang }) {
  return (
    <>
      <p className="ex-p" style={{ margin: "0 0 10px" }}>
        {t(lang, "anticipatedSub")}
      </p>
      {(ANTICIPATED.get(w.id) ?? []).map((e) => (
        <div className="ev1" key={e.id}>
          <div className="ev1-h">
            <span className="n">{e.year}</span> <Loc text={e.label} lang={lang} />
          </div>
          {e.description && (
            <Folded lang={lang} className="tx sm">
              <Loc text={e.description} lang={lang} />
            </Folded>
          )}
        </div>
      ))}
    </>
  );
}

function Authors({ w, lang }: { w: AppWork; lang: Lang }) {
  const people = w.authors.length ? w.authors : (w.editors ?? []);
  return (
    <>
      {people.map((id) => {
        const a = DATA.authors[id];
        if (!a) return null;
        const years = a.born || a.died ? `${a.born ?? "?"}–${a.died ?? ""}` : "";
        const others = (WORKS_BY_PERSON.get(id) ?? []).filter((o) => o.id !== w.id);
        return (
          <div className="au" key={id}>
            <div className="au-n">{personName(id, lang)}</div>
            {a.nameOriginal && (
              <div className="sub">
                <Orig text={a.nameOriginal} lang={a.nameLang} />
              </div>
            )}
            {(years || a.country) && (
              <div className="ex-p" style={{ marginTop: 2 }}>
                {years && <span className="n">{years}</span>}
                {years && a.country && " · "}
                {a.country && displayName(lang, "region", a.country)}
              </div>
            )}
            {a.note && (
              <p className="tx sm" style={{ marginTop: 6 }}>
                <Loc text={a.note} lang={lang} />
              </p>
            )}
            {others.length > 0 ? (
              <div className="au-o">
                <div className="rsub" style={{ marginTop: 12 }}>
                  {t(lang, "otherWorks")}
                </div>
                {others.map((o) => (
                  <div className="ex-p" style={{ marginTop: 3 }} key={o.id}>
                    <span className="n">{o.year}</span>{" "}
                    <WorkLink id={o.id}>
                      <i>
                        <WorkTitle work={o} lang={lang} />
                      </i>
                    </WorkLink>
                  </div>
                ))}
              </div>
            ) : (
              <p className="ex-p">{t(lang, "noOther")}</p>
            )}
          </div>
        );
      })}
    </>
  );
}

// --- Right column: texts, tension, novum, questions; related works --------------------------------

function Novum({ w, lang }: { w: AppWork; lang: Lang }) {
  return (
    <>
      {w.novum.map((n) => {
        const code = DATA.codes[n.code];
        const group = DATA.groups.find((g) => g.id === code?.group);
        return (
          <div className="cd nv" key={n.code}>
            <div className="cd-h">
              <i style={{ background: GROUP_INK[code?.group ?? ""] ?? NEUTRAL_INK }} />
              <b>{code ? <Loc text={code.label} lang={lang} /> : n.code}</b>
              <span className="mode">{label(lang, "mode", n.mode)}</span>
            </div>
            <div className="cd-g">{group && <Loc text={group.label} lang={lang} />}</div>
            <p className="tx">
              <Loc text={n.description} lang={lang} />
            </p>
          </div>
        );
      })}
      {w.extrapolation && (
        <div className="xp">
          <b>{t(lang, "extrap")}</b>
          <p className="tx">
            <Loc text={w.extrapolation} lang={lang} />
          </p>
        </div>
      )}
    </>
  );
}

function Questions({ w, lang }: { w: AppWork; lang: Lang }) {
  return (
    <>
      {w.questions.map((q) => {
        const code = DATA.codes[q.code];
        const name = code ? localize(code.label, lang) : q.code;
        return (
          <div className="cd q" key={q.code}>
            <div className="cd-h">
              <Weights
                value={q.weight}
                aria={`${t(lang, "weight")} ${q.weight}/3: ${label(lang, "weightMeaning", String(q.weight))}`}
                tip={tipText(name, `${t(lang, "weight")} ${t(lang, "of3", q.weight)}: ${label(lang, "weightMeaning", String(q.weight))}`)}
              />
              <b>{code ? <Loc text={code.label} lang={lang} /> : q.code}</b>
            </div>
            {q.note && (
              <p className="tx">
                <Loc text={q.note} lang={lang} />
              </p>
            )}
          </div>
        );
      })}
    </>
  );
}

function RelationRow({ r, other, lang }: { r: AppRelation; other: string; lang: Lang }) {
  const o = WORK.get(other);
  if (!o) return null;
  return (
    <div className="rl">
      <WorkLink id={o.id}>
        <Cover work={o} width={46} height={68} lang={lang} />
      </WorkLink>
      <div>
        <div className="rl-h">
          <WorkLink id={o.id}>
            <i>
              <WorkTitle work={o} lang={lang} />
            </i>
          </WorkLink>
          <span className="n">{o.year}</span>
        </div>
        <div className="rl-a">
          {authorLine(o, lang)} · {label(lang, "level", o.level)}
        </div>
        <div className="rl-m">
          <b>{label(lang, "relationType", r.type)}</b>
          <span>·</span>
          <span>{label(lang, "evidence", r.evidence)}</span>
          <Strength value={r.strength} lang={lang} />
        </div>
        <Folded lang={lang} className="">
          <Loc text={r.description} lang={lang} />
        </Folded>
      </div>
    </div>
  );
}

function Related({ w, lang }: { w: AppWork; lang: Lang }) {
  const rel = RELATIONS.get(w.id);
  if (!rel) return <p className="ex-p">{t(lang, "noRelations")}</p>;
  return (
    <>
      <div className="rsub">
        {t(lang, "earlierH")} · {rel.earlier.length}
      </div>
      {rel.earlier.map((r) => (
        <RelationRow key={`${r.source}>${r.target}`} r={r} other={r.source} lang={lang} />
      ))}
      <div className="here">
        <span className="n">{w.year}</span>
        <i>
          <WorkTitle work={w} lang={lang} />
        </i>{" "}
        <em>· {t(lang, "thisWork")}</em>
      </div>
      <div className="rsub">
        {t(lang, "laterH")} · {rel.later.length}
      </div>
      {rel.later.map((r) => (
        <RelationRow key={`${r.source}>${r.target}`} r={r} other={r.target} lang={lang} />
      ))}
    </>
  );
}

function TextSections({ w, lang }: { w: AppWork; lang: Lang }) {
  const tx = w.texts;
  return (
    <>
      {tx && (
        <>
          <Section title={t(lang, "premise")}>
            <p className="tx">
              <Loc text={tx.premise} lang={lang} />
            </p>
          </Section>
          <Section title={t(lang, "discusses")}>
            <p className="tx">
              <Loc text={tx.discussion} lang={lang} />
            </p>
          </Section>
          <Section title={t(lang, "matters")}>
            {tx.significanceSpoiler ? (
              <Spoiler lang={lang}>
                <p className="tx">
                  <Loc text={tx.significance} lang={lang} />
                </p>
              </Spoiler>
            ) : (
              <p className="tx">
                <Loc text={tx.significance} lang={lang} />
              </p>
            )}
          </Section>
        </>
      )}
      {w.tension && (
        <Section title={t(lang, "tension")}>
          <div className="tn">
            <Loc text={w.tension.poles[0]} lang={lang} />
            <Glyph name="both" size={12} />
            <Loc text={w.tension.poles[1]} lang={lang} />
          </div>
          <p className="tx">
            <Loc text={w.tension.description} lang={lang} />
          </p>
        </Section>
      )}
      <Section title={t(lang, "novum")}>
        <Novum w={w} lang={lang} />
      </Section>
      <Section title={t(lang, "questions")}>
        <Questions w={w} lang={lang} />
      </Section>
    </>
  );
}

function LeftSections({ w, lang }: { w: AppWork; lang: Lang }) {
  const people = w.authors.length ? w.authors : (w.editors ?? []);
  return (
    <>
      <Section title={t(lang, "stance")}>
        <Stance w={w} lang={lang} />
      </Section>
      <Section title={t(lang, "explore")}>
        <Explore w={w} lang={lang} />
      </Section>
      {LINEAGES_OF.has(w.id) && (
        <Section title={t(lang, "lineage")}>
          <Lineages w={w} lang={lang} />
        </Section>
      )}
      {ANTICIPATED.has(w.id) && (
        <Section title={t(lang, "anticipated")}>
          <Anticipated w={w} lang={lang} />
        </Section>
      )}
      {people.length > 0 && (
        <Section title={t(lang, people.length > 1 ? "authorsL" : "author")}>
          <Authors w={w} lang={lang} />
        </Section>
      )}
    </>
  );
}

// --- The panel ------------------------------------------------------------------------------------

/** "Close (Esc) · ×": the key in the name, the cross for the eye only. */
function CloseLabel({ lang }: { lang: Lang }) {
  return (
    <>
      {t(lang, "close")} (Esc)<span aria-hidden="true"> · ×</span>
    </>
  );
}

export function WorkPanel() {
  const { addr, selected, go, href, passing, phone, covered } = useApp();
  const lang = addr.lang;
  const width = useWindowWidth();
  const h1 = useRef<HTMLHeadingElement>(null);
  const w = selected;

  // Previous and next within the current list: the works that pass the filters, by year. A selected
  // work the filters leave out sits between its neighbours in that order.
  let prev: AppWork | undefined;
  let next: AppWork | undefined;
  if (w) {
    const i = passing.findIndex((p) => p.id === w.id);
    if (i >= 0) [prev, next] = [passing[i - 1], passing[i + 1]];
    else {
      const j = passing.findIndex((p) => p.year > w.year || (p.year === w.year && p.id > w.id));
      const k = j < 0 ? passing.length : j;
      [prev, next] = [passing[k - 1], passing[k]];
    }
  }
  const close = () => go({ sel: null });

  // The panel takes the focus when it opens on a work or moves to another one, and gives it back
  // to what had it before when it closes. A change of language keeps the focus where it is.
  const opener = useRef<Element | null>(null);
  const open = !!addr.sel;
  useLayoutEffect(() => {
    if (!open) return;
    if (!opener.current) opener.current = document.activeElement;
    return () => {
      const back = opener.current;
      opener.current = null;
      if (back instanceof HTMLElement && back.isConnected && back !== document.body) back.focus({ preventScroll: true });
      // What opened it may have left the page, the screen having changed its layout beside the
      // panel: the focus then goes back to the screen, not to the top of the page.
      else window.requestAnimationFrame(() => document.getElementById("main")?.focus({ preventScroll: true }));
    };
  }, [open]);
  useEffect(() => {
    if (!w) return;
    h1.current?.focus({ preventScroll: true });
  }, [w?.id]);
  useEffect(() => {
    if (!w) return;
    document.title = `${displayTitle(w, lang)} · ${t(lang, "title")}`;
  }, [w, lang]);

  useEffect(() => {
    if (!addr.sel) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, select, textarea, [role=dialog]:not(.panel)")) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
      // The arrows belong to what has the focus (a lineage, a table that scrolls): they move between
      // works only from the panel, the header or nowhere in particular.
      if (e.key !== "Escape" && el !== document.body && !el.closest(".panel, header, .top")) return;
      if (e.key === "Escape") {
        if (!e.defaultPrevented) close();
      }
      else if (e.key === "ArrowLeft" && prev) go({ sel: prev.id });
      else if (e.key === "ArrowRight" && next) go({ sel: next.id });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (!addr.sel) return null;

  if (!w)
    return (
      <aside className="panel" role="dialog" aria-label={t(lang, "workPanel")}>
        <div className="pbar">
          <span />
          <button type="button" onClick={close}>
            <CloseLabel lang={lang} />
          </button>
        </div>
        <div className="pbody">
          <p className="ex-p">{t(lang, "notFound", addr.sel)}</p>
        </div>
      </aside>
    );

  const nav = (
    <span className="pnav">
      <button type="button" disabled={!prev} onClick={() => prev && go({ sel: prev.id })} data-tip={prev ? tipText(displayTitle(prev, lang), `${prev.year}`) : undefined}>
        ‹ {t(lang, "prev")}
      </button>
      <button type="button" disabled={!next} onClick={() => next && go({ sel: next.id })} data-tip={next ? tipText(displayTitle(next, lang), `${next.year}`) : undefined}>
        {t(lang, "next")} ›
      </button>
    </span>
  );

  if (phone)
    return (
      <aside className="panel" role="dialog" aria-modal="true" aria-labelledby="work-title" data-work-id={w.id}>
        <div className="ws-bar">
          {nav}
          <LangSwitch />
          <a href={href({ sel: null })}>
            {t(lang, "close")}
            <span aria-hidden="true"> · ×</span>
          </a>
        </div>
        {/* One element per work, so nothing a reader opened on one work stays open on the next. */}
        <article className="ws" key={w.id}>
          <div className="ws-top">
            <CoverFigure w={w} lang={lang} width={112} />
            <div className="wtl">
              <TitleBlock w={w} lang={lang} h1={h1} />
            </div>
          </div>
          <Facts w={w} lang={lang} />
          <Section title={t(lang, "relevance")}>
            <Relevance w={w} lang={lang} />
          </Section>
          <TextSections w={w} lang={lang} />
          <LeftSections w={w} lang={lang} />
          <Section title={t(lang, "relWorks")}>
            <Related w={w} lang={lang} />
          </Section>
        </article>
      </aside>
    );

  const compact = Math.min(1140, Math.max(760, width - 400)) < 1060;
  return (
    <aside className={`panel fade${compact ? " cmp" : ""}`} role="dialog" aria-modal={covered || undefined} aria-labelledby="work-title" data-work-id={w.id}>
      <div className="pbar">
        {nav}
        <button type="button" onClick={close}>
          <CloseLabel lang={lang} />
        </button>
      </div>
      <div className="pbody" key={w.id}>
        <header className="whead">
          <CoverFigure w={w} lang={lang} width={compact ? 150 : 170} />
          <div className="wtl">
            <TitleBlock w={w} lang={lang} h1={h1} />
            <Facts w={w} lang={lang} />
          </div>
          <aside className="wrel">
            <h2>{t(lang, "relevance")}</h2>
            <Relevance w={w} lang={lang} />
          </aside>
        </header>
        <div className="wcols">
          <div>
            <LeftSections w={w} lang={lang} />
          </div>
          <div>
            <TextSections w={w} lang={lang} />
            <Section title={t(lang, "relWorks")}>
              <Related w={w} lang={lang} />
            </Section>
          </div>
        </div>
      </div>
    </aside>
  );
}
