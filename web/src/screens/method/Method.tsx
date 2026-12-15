// Methodology (docs/interface.md, "Methodology"): how the answers were made. The sections of
// docs/methodology.md, the corpus coverage of docs/coverage.md, both rendered at build time
// (scripts/export-method.ts), the codebook from data/codebook.json, and the credits: the covers from
// the works' records, the fonts and the map. One section at a time, chosen in the column on the left
// and kept in the address (`#/en/method/<section>`); the column on the right lists the section's
// headings. On the phone the sections are chosen in a list. In Portuguese a section shows its
// translation (docs/pt/), or, while it has none in step with the English, the English, marked.

import { useLayoutEffect, useMemo, useRef } from "react";

import { ControlBar } from "../../components/Controls.tsx";
import { Untranslated, WorkTitle } from "../../components/ui.tsx";
import { GROUP_INK, WORKS } from "../../data/store.ts";
import METHOD from "../../generated/method.json";
import { formatNumber, label, localize, t, type Lang, type LocalizedText } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { SCREEN_INFO } from "../screens.ts";

/** A section of a document, with its translations, each present only while it matches the English. */
type Section = { id: string; title: string; html: string } & Partial<Record<Exclude<Lang, "en">, { title: string; html: string }>>;
const translationOf = (s: Section | undefined, lang: Lang) => (lang === "en" ? undefined : s?.[lang]);
type Code = { id: string; family: "novum" | "question"; group: string; label: LocalizedText; definition: LocalizedText; includes?: LocalizedText; excludes?: LocalizedText; examples: string[] };
const DOC = METHOD.methodology as Section[];
const COVERAGE = METHOD.coverage as Section;
const CODES = METHOD.codebook.codes as Code[];
const GROUPS = METHOD.codebook.groups as { id: string; family: "novum" | "question"; label: LocalizedText }[];

/**
 * The sections in the order of the column: the methodology's, each with the page that belongs to it
 * right after it (the corpus coverage after the corpus, all the codes after the codebook), and the
 * credits before "How to cite", which closes the column.
 */
type Entry = { id: string; kind: "doc" | "coverage" | "codebook" | "credits"; title: (lang: Lang) => string };
const AFTER: Record<string, Entry> = {
  corpus: { id: "coverage", kind: "coverage", title: (lang) => t(lang, "mtCoverage") },
  "the-codebook": { id: "codebook", kind: "codebook", title: (lang) => t(lang, "mtCodebook") },
};
const CREDITS: Entry = { id: "credits", kind: "credits", title: (lang) => t(lang, "mtCredits") };
const CITE = "how-to-cite";
const ENTRIES: Entry[] = [
  ...DOC.flatMap((s): Entry[] => [
    ...(s.id === CITE ? [CREDITS] : []),
    { id: s.id, kind: "doc", title: (lang) => translationOf(s, lang)?.title ?? s.title },
    ...(AFTER[s.id] ? [AFTER[s.id]!] : []),
  ]),
  // A page whose section was renamed still has its place, at the end.
  ...Object.entries(AFTER)
    .filter(([id]) => !DOC.some((s) => s.id === id))
    .map(([, e]) => e),
  ...(DOC.some((s) => s.id === CITE) ? [] : [CREDITS]),
];

/** The headings of a rendered section, for the column on the right. */
const headingsOf = (html: string) => [...html.matchAll(/<h3 id="([^"]+)">(.*?)<\/h3>/g)].map((m) => ({ id: m[1]!, text: m[2]!.replace(/<[^>]+>/g, "") }));

function Codebook({ lang }: { lang: Lang }) {
  const novum = CODES.filter((c) => c.family === "novum");
  const questions = CODES.filter((c) => c.family === "question");
  return (
    <>
      <p>{t(lang, "mtCbIntro", formatNumber(CODES.length, lang), METHOD.codebook.version, formatNumber(novum.length, lang), formatNumber(GROUPS.filter((g) => g.family === "novum").length, lang), formatNumber(questions.length, lang), formatNumber(GROUPS.filter((g) => g.family === "question").length, lang))}</p>
      {(["novum", "question"] as const).map((family) => (
        <section key={family} className="mt-fam">
          <h3 id={family}>{t(lang, family === "novum" ? "gpFamNovum" : "gpFamQuestion")}</h3>
          {GROUPS.filter((g) => g.family === family).map((g) => (
            <section key={g.id} className="mt-group">
              <h4>
                <i style={{ background: family === "novum" ? GROUP_INK[g.id] : "#8d9aa8" }} aria-hidden="true" />
                {localize(g.label, lang)}
              </h4>
              <dl className="mt-codes">
                {CODES.filter((c) => c.group === g.id).map((c) => (
                  <div key={c.id} className="mt-code">
                    <dt>{localize(c.label, lang)}</dt>
                    <dd>
                      <p>{localize(c.definition, lang)}</p>
                      {c.includes && (
                        <p>
                          <b>{t(lang, "mtIncludes")}</b> {localize(c.includes, lang)}
                        </p>
                      )}
                      {c.excludes && (
                        <p>
                          <b>{t(lang, "mtExcludes")}</b> {localize(c.excludes, lang)}
                        </p>
                      )}
                      {c.examples.length > 0 && (
                        <p className="mt-ex">
                          <b>{t(lang, "mtExamples")}</b> {c.examples.join("; ")}
                        </p>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </section>
      ))}
    </>
  );
}

/** The works with an image, by title, each with what the image is, its edition, credit, licence and source. */
const COVERED = WORKS.filter((w) => w.cover).sort((a, b) => a.titles.main.localeCompare(b.titles.main));

function Credits({ lang }: { lang: Lang }) {
  const { href } = useApp();
  const first = COVERED.filter((w) => w.cover!.firstEdition).length;
  const byLicense = new Map<string, number>();
  for (const w of COVERED) byLicense.set(w.cover!.license, (byLicense.get(w.cover!.license) ?? 0) + 1);
  return (
    <>
      <h3 id="covers">{t(lang, "mtCovers")}</h3>
      <p>{t(lang, "mtCoversIntro", formatNumber(COVERED.length, lang), formatNumber(WORKS.length, lang), formatNumber(first, lang))}</p>
      <p>{[...byLicense].sort((a, b) => b[1] - a[1]).map(([l, n]) => `${label(lang, "license", l)}: ${formatNumber(n, lang)}`).join(" · ")}</p>
      <div className="md-table mt-credits" role="region" tabIndex={0} aria-label={t(lang, "mtCovers")}>
        <table>
          <caption className="vh">{t(lang, "mtCovers")}</caption>
          <thead>
            <tr>
              <th scope="col">{t(lang, "mtWork")}</th>
              <th scope="col">{t(lang, "mtImage")}</th>
              <th scope="col">{t(lang, "mtEdition")}</th>
              <th scope="col">{t(lang, "mtCredit")}</th>
              <th scope="col">{t(lang, "mtLicence")}</th>
              <th scope="col">{t(lang, "mtSource")}</th>
            </tr>
          </thead>
          <tbody>
            {COVERED.map((w) => {
              const c = w.cover!;
              return (
                <tr key={w.id}>
                  <th scope="row">
                    <a href={href({ sel: w.id })}>
                      <WorkTitle work={w} lang={lang} />
                    </a>{" "}
                    <span className="n">{w.year}</span>
                  </th>
                  <td>
                    {label(lang, "coverKind", c.kind)}
                    {c.firstEdition ? "" : ` · ${t(lang, "mtNotFirst")}`}
                  </td>
                  <td>{localize(c.edition, lang)}</td>
                  <td>{c.credit ? localize(c.credit, lang) : "—"}</td>
                  <td>{label(lang, "license", c.license)}</td>
                  <td>
                    {c.sourceUrl ? (
                      <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer">
                        {new URL(c.sourceUrl).hostname.replace(/^www\./, "")}
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <h3 id="fonts">{t(lang, "mtFonts")}</h3>
      <p>{t(lang, "mtFontsText")}</p>
      <h3 id="map">{t(lang, "mtMap")}</h3>
      <p>{t(lang, "mtMapText")}</p>
    </>
  );
}

export function Method() {
  const { addr, go, href, phone } = useApp();
  const lang = addr.lang;
  const entry = ENTRIES.find((e) => e.id === addr.sub) ?? ENTRIES[0]!;
  const source = entry.kind === "doc" ? DOC.find((s) => s.id === entry.id) : entry.kind === "coverage" ? COVERAGE : undefined;
  const translated = translationOf(source, lang) !== undefined;
  const doc = translationOf(source, lang) ?? source;
  const outline = useMemo(() => (doc ? headingsOf(doc.html) : entry.kind === "credits" ? [{ id: "covers", text: t(lang, "mtCovers") }, { id: "fonts", text: t(lang, "mtFonts") }, { id: "map", text: t(lang, "mtMap") }] : GROUPS.length ? [{ id: "novum", text: t(lang, "gpFamNovum") }, { id: "question", text: t(lang, "gpFamQuestion") }] : []), [doc, entry.kind, lang]);
  const title = useRef<HTMLHeadingElement>(null);
  // A section opens at its top, with the focus on its title.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (addr.sub) title.current?.focus({ preventScroll: true });
    // Only when the section changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry.id]);
  // The codebook marks each text it lacks on its own; a document is marked whole.
  const englishOnly = lang !== "en" && source !== undefined && !translated;
  return (
    <>
      <ControlBar spoilers={false} filters={false} />
      <main id="main" className={`screen mt${phone ? " col" : ""}`} tabIndex={-1} data-screen="method">
        <div className="scr-head">
          <h1 className="sec">{SCREEN_INFO.method.name[lang]}</h1>
          <p className="sub">{SCREEN_INFO.method.question[lang]}</p>
        </div>
        <div className="mt-grid">
          {phone ? (
            <label className="st-pick mt-pick">
              <span className="ctl-l">{t(lang, "mtSection")}</span>
              <select className="fselect" value={entry.id} onChange={(e) => go({ sub: e.target.value }, { replace: true })}>
                {ENTRIES.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.title(lang)}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <nav className="mt-nav" aria-label={t(lang, "mtSections")}>
              <ol>
                {ENTRIES.map((e) => (
                  <li key={e.id}>
                    <a href={href({ sub: e.id })} aria-current={e.id === entry.id ? "page" : undefined}>
                      {e.title(lang)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <article className="mt-body">
            <h2 className="mt-title" ref={title} tabIndex={-1}>
              {entry.title(lang)}
            </h2>
            {englishOnly && (
              <p className="sub">
                {t(lang, "mtEnglish")}
                <Untranslated lang={lang} />
              </p>
            )}
            {doc && <div className="md" lang={translated ? undefined : "en"} dangerouslySetInnerHTML={{ __html: doc.html }} />}
            {entry.kind === "codebook" && <Codebook lang={lang} />}
            {entry.kind === "credits" && <Credits lang={lang} />}
          </article>
          {!phone && outline.length > 1 && (
            <nav className="mt-outline" aria-label={t(lang, "mtOnPage")}>
              <p className="mt-outline-h">{t(lang, "mtOnPage")}</p>
              <ol>
                {outline.map((o) => (
                  <li key={o.id}>
                    <a
                      href={`#${o.id}`}
                      onClick={(e) => {
                        // The address keeps the section; the heading is scrolled to, not routed to.
                        e.preventDefault();
                        document.getElementById(o.id)?.scrollIntoView({ block: "start" });
                      }}
                    >
                      {o.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
      </main>
      {/* No footer: the text draws no marks of its own to explain. */}
    </>
  );
}

export const METHOD_SECTIONS = ENTRIES.map((e) => e.id);
export const methodTitle = (id: string, lang: Lang) => ENTRIES.find((e) => e.id === id)?.title(lang);
