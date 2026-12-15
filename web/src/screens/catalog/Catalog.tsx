// The catalog (docs/interface.md, "Catalog"): the works that pass the filters and the search, as a
// table any column sorts; a row selects its work, and the arrows move between rows. On the phone,
// a list of cards. The horizon is a spoiler: hidden, and not sortable, until the reader shows it.
// Beside the work panel the table keeps its rows and scrolls inside its box, so opening a work does
// not rebuild the screen.

import { memo, useMemo, useState } from "react";

import { ControlBar, Legend } from "../../components/Controls.tsx";
import { Cover, Glyph, Loc, ProvMark, StanceValue, WorkTitle } from "../../components/ui.tsx";
import type { AppWork } from "../../data/app-data.ts";
import { authorLine, DATA, displayTitle, GROUP_INK, mainGroup, SEARCH } from "../../data/store.ts";
import { label, localize, t, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { search } from "../../state/filters.ts";
import { moveByArrows } from "../timeline/DataTable.tsx";
import { SCREEN_INFO } from "../screens.ts";

type Key = "title" | "author" | "year" | "tradition" | "level" | "novum" | "society" | "novumSt" | "horizon";

const LEVEL_ORDER: Record<string, number> = { core: 0, relevant: 1, context: 2 };
const COLLATOR: Record<Lang, Intl.Collator> = { en: new Intl.Collator("en", { sensitivity: "base" }), es: new Intl.Collator("es", { sensitivity: "base" }), pt: new Intl.Collator("pt-BR", { sensitivity: "base" }) };

const traditionName = (w: AppWork, lang: Lang) => {
  const t0 = DATA.traditions[w.traditions[0] ?? ""];
  return t0 ? localize(t0.name, lang) : "";
};
const novumName = (w: AppWork, lang: Lang) => {
  const c = DATA.codes[w.novum[0]?.code ?? ""];
  return c ? localize(c.label, lang) : "";
};

/** The mark of provisional relevance (works since 2022), as the timeline draws it. */
/** One row; it renders again only when its work, the language, the spoilers or its being the selection change. */
const Row = memo(function Row({ w, lang, cur, spoilers, link, onPick }: { w: AppWork; lang: Lang; cur: boolean; spoilers: boolean; link: string; onPick: (id: string) => void }) {
  return (
    <tr className={cur ? "cur" : undefined} onClick={(e) => !(e.target as Element).closest("a") && onPick(w.id)}>
      <td className="cvc c-cv">
        <Cover work={w} width={32} height={48} lang={lang} decorative />
      </td>
      <th scope="row">
        <a href={link} aria-current={cur || undefined}>
          <WorkTitle work={w} lang={lang} />
        </a>
      </th>
      <td className="c-au">{authorLine(w, lang)}</td>
      <td className="n nc">{w.year}</td>
      <td className="c-tr">
        <Loc text={DATA.traditions[w.traditions[0] ?? ""]?.name ?? { en: "" }} lang={lang} />
      </td>
      <td className="c-lv">
        {label(lang, "level", w.level)}
        {w.provisional && <ProvMark lang={lang} />}
      </td>
      <td className="c-nv">
        <i className="gi" style={{ background: GROUP_INK[mainGroup(w)] }} />
        {DATA.codes[w.novum[0]?.code ?? ""] ? <Loc text={DATA.codes[w.novum[0]!.code]!.label} lang={lang} /> : null}
      </td>
      <td className="nc">
        <StanceValue v={w.stance.society} lang={lang} />
      </td>
      <td className="nc">
        <StanceValue v={w.stance.novum} lang={lang} />
      </td>
      <td className="nc">
        <StanceValue v={w.stance.horizon} hidden={!spoilers} unknown={w.stance.horizonUnknown} lang={lang} />
      </td>
    </tr>
  );
});

export function Catalog() {
  const { addr, go, href, passing, phone, spoilers } = useApp();
  const lang = addr.lang;
  const q = addr.q.trim();
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: "year", dir: 1 });
  // Hiding the spoilers again stops a sort by the horizon, which would tell the endings by order.
  const key: Key = sort.key === "horizon" && !spoilers ? "year" : sort.key;

  const rows = useMemo(() => {
    const hit = q ? new Set(search(SEARCH, q)) : null;
    const list = hit ? passing.filter((w) => hit.has(w.id)) : passing;
    const text = (a: string, b: string) => COLLATOR[lang].compare(a, b);
    const cmp: Record<Key, (a: AppWork, b: AppWork) => number> = {
      title: (a, b) => text(displayTitle(a, lang), displayTitle(b, lang)),
      author: (a, b) => text(authorLine(a, lang), authorLine(b, lang)),
      year: (a, b) => a.year - b.year,
      tradition: (a, b) => text(traditionName(a, lang), traditionName(b, lang)),
      level: (a, b) => (LEVEL_ORDER[a.level] ?? 3) - (LEVEL_ORDER[b.level] ?? 3),
      novum: (a, b) => text(novumName(a, lang), novumName(b, lang)),
      society: (a, b) => a.stance.society - b.stance.society,
      novumSt: (a, b) => a.stance.novum - b.stance.novum,
      // An unknown ending sorts after every known one, either way.
      horizon: (a, b) => (a.stance.horizonUnknown ? 1 : 0) - (b.stance.horizonUnknown ? 1 : 0) || (a.stance.horizon - b.stance.horizon) * sort.dir,
    };
    const by = cmp[key];
    const dir = key === "horizon" ? 1 : sort.dir;
    return [...list].sort((a, b) => dir * by(a, b) || a.year - b.year || text(displayTitle(a, lang), displayTitle(b, lang)));
  }, [passing, q, key, sort.dir, lang]);

  const pick = useMemo(() => (id: string) => go({ sel: id }), [go]);
  const info = SCREEN_INFO.catalog;
  const head = (
    <div className="scr-head">
      <h1 className="sec">{info.name[lang]}</h1>
      <p className="sub">{info.question[lang]}</p>
      {q && (
        <p className="cat-q">
          {t(lang, "matching", q)}{" "}
          <button
            type="button"
            className="pill sm"
            onClick={() => {
              go({ q: "" }, { replace: true });
              // The button leaves with the search; the focus goes to the search field.
              document.querySelector<HTMLInputElement>("input[role=combobox]")?.focus();
            }}
          >
            {t(lang, "clearSearch")}
          </button>
        </p>
      )}
    </div>
  );

  if (phone)
    return (
      <>
        <ControlBar />
        <main id="main" className="screen cat" tabIndex={-1} data-screen="catalog">
          {head}
          {rows.length ? (
            <ul className="cards" onKeyDown={moveByArrows}>
              {rows.map((w) => (
                <li key={w.id} className={w.id === addr.sel ? "cur" : undefined}>
                  <a href={href({ sel: w.id })}>
                    <Cover work={w} width={40} height={60} lang={lang} decorative />
                    <span>
                      <span className="ct">
                        <WorkTitle work={w} lang={lang} />
                      </span>
                      <span className="ca">
                        {authorLine(w, lang)} · <span className="n">{w.year}</span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="stage">{t(lang, "noMatch")}</p>
          )}
        </main>
        <Legend kind="catalog" />
      </>
    );

  // The class lets a narrow screen fold the columns that matter least (index.css, container queries).
  const cols: [Key | null, string, string][] = [
    [null, t(lang, "coverCol"), "c-cv"],
    ["title", t(lang, "titleCol"), ""],
    ["author", t(lang, "authorCol"), "c-au"],
    ["year", t(lang, "year"), "nc"],
    ["tradition", t(lang, "tradition"), "c-tr"],
    ["level", t(lang, "level"), "c-lv"],
    ["novum", t(lang, "novumCol"), "c-nv"],
    ["society", t(lang, "stSoc"), "nc"],
    ["novumSt", t(lang, "stNov"), "nc"],
    ["horizon", t(lang, "stHor"), "nc"],
  ];
  return (
    <>
      <ControlBar />
      <main id="main" className="screen cat" tabIndex={-1} data-screen="catalog">
        {head}
        {rows.length ? (
            <table className="dtab ctab" onKeyDown={moveByArrows}>
              <caption className="vh">{`${info.name[lang]}: ${t(lang, "count", rows.length, DATA.works.length)}`}</caption>
              <thead>
                <tr>
                  {cols.map(([k, name, cls]) => {
                    const on = k === key;
                    const sortable = k && (k !== "horizon" || spoilers);
                    return (
                      <th key={name} scope="col" aria-sort={on ? (sort.dir > 0 ? "ascending" : "descending") : undefined} className={cls || undefined}>
                        {sortable ? (
                          // The column's name names the button; aria-sort tells the order.
                          <button type="button" onClick={() => setSort({ key: k, dir: on ? (-sort.dir as 1 | -1) : 1 })} data-tip={t(lang, "sortBy", name)}>
                            {name}
                            {on && (
                              <span className="sa">
                                <Glyph name={sort.dir > 0 ? "up" : "down"} size={11} />
                              </span>
                            )}
                          </button>
                        ) : (
                          name
                        )}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map((w) => (
                  <Row key={w.id} w={w} lang={lang} cur={w.id === addr.sel} spoilers={spoilers} link={href({ sel: w.id })} onPick={pick} />
                ))}
              </tbody>
            </table>
        ) : (
          <p className="stage">{t(lang, "noMatch")}</p>
        )}
      </main>
      <Legend kind="catalog" />
    </>
  );
}
