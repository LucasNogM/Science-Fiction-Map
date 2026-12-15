// The table behind the timeline (docs/interface.md, "Common behaviours"): the works as rows, and the
// events, the eras and the novum mix, so that nothing the chart shows lives only in a tooltip. For
// screen readers and for checking.

import { memo, useId, useState, type KeyboardEvent } from "react";

import type { AppWork } from "../../data/app-data.ts";
import { authorLine, DATA, ERAS } from "../../data/store.ts";
import { formatNumber, label, localize, t, untranslated, type Lang } from "../../i18n.ts";
import { Untranslated, WorkTitle } from "../../components/ui.tsx";
import { bands } from "./bands.ts";
import { pct, WHOLE_MIX, wlab, type Mix } from "./mix.ts";

type Part = "works" | "events" | "eras" | "mix";

/** Up and down arrows move between the rows' links, as in every list of works: rows of a table or items of a list. */
export function moveByArrows(e: KeyboardEvent<HTMLElement>) {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const row = (e.target as HTMLElement).closest("tr, li");
  const next = e.key === "ArrowDown" ? row?.nextElementSibling : row?.previousElementSibling;
  const link = next?.querySelector<HTMLElement>("a");
  if (!link) return;
  e.preventDefault();
  link.focus();
}

export const DataTable = memo(function DataTable({ works, lang, bandName, href, range, mix }: { works: AppWork[]; lang: Lang; bandName: (w: AppWork) => string; href: (id: string) => string; range: [number, number] | null; mix: Mix }) {
  const [part, setPart] = useState<Part>("works");
  const uid = useId();
  const parts: [Part, string][] = [
    ["works", t(lang, "worksTab")],
    ["events", t(lang, "events")],
    ["eras", t(lang, "erasTab")],
    ["mix", t(lang, "mix")],
  ];
  const inRange = (y: number) => !range || (y >= range[0] && y <= range[1]);
  return (
    <>
      <div className="ctl dtab-parts" role="group" aria-labelledby={`${uid}-l`}>
        <span className="vh" id={`${uid}-l`}>
          {t(lang, "dataTable")}
        </span>
        <div className="seg">
          {parts.map(([id, name]) => (
            <button key={id} type="button" aria-pressed={part === id} onClick={() => setPart(id)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      {part === "works" && (
        <table className="dtab" onKeyDown={moveByArrows}>
          <caption className="vh">{t(lang, "tlLabel", formatNumber(works.length, lang), formatNumber(DATA.works.length, lang))}</caption>
          <thead>
            <tr>
              <th scope="col">{t(lang, "year")}</th>
              <th scope="col">{t(lang, "titleCol")}</th>
              <th scope="col">{t(lang, "authorCol")}</th>
              <th scope="col">{t(lang, "laneCol")}</th>
              <th scope="col">{t(lang, "level")}</th>
            </tr>
          </thead>
          <tbody>
            {works.map((w) => (
              <tr key={w.id}>
                <td className="n">{w.year}</td>
                <th scope="row">
                  <a href={href(w.id)}>
                    <WorkTitle work={w} lang={lang} />
                  </a>
                </th>
                <td>{authorLine(w, lang)}</td>
                <td>{bandName(w)}</td>
                <td>{label(lang, "level", w.level)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {part === "events" && (
        <table className="dtab">
          <caption className="vh">{t(lang, "events")}</caption>
          <thead>
            <tr>
              <th scope="col">{t(lang, "year")}</th>
              <th scope="col">{t(lang, "events")}</th>
            </tr>
          </thead>
          <tbody>
            {DATA.events
              .filter((e) => inRange(e.year))
              .map((e) => (
                <tr key={e.id}>
                  <td className="n">{e.year}</td>
                  <th scope="row">
                    {localize(e.label, lang)}
                    {untranslated(e.label, lang) && <Untranslated lang={lang} />}
                  </th>
                </tr>
              ))}
          </tbody>
        </table>
      )}
      {part === "eras" && (
        <table className="dtab">
          <caption className="vh">{t(lang, "erasTab")}</caption>
          <thead>
            <tr>
              <th scope="col">{t(lang, "years")}</th>
              <th scope="col">{t(lang, "era")}</th>
            </tr>
          </thead>
          <tbody>
            {ERAS.map((e) => (
              <tr key={e.start}>
                <td className="n">{e.end === undefined ? `${t(lang, "since")} ${e.start}` : `${e.start}–${e.end}`}</td>
                <th scope="row">
                  {localize(e.name, lang)}
                  {untranslated(e.name, lang) && <Untranslated lang={lang} />}
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {part === "mix" && <MixTable mix={mix} lang={lang} />}
    </>
  );
});

/** The mix the chart draws: of the filtered works when only they show. */
function MixTable({ mix, lang }: { mix: Mix; lang: Lang }) {
  const groups = bands("group", lang);
  return (
    <table className="dtab">
      <caption className="vh">{t(lang, mix.windows.some((w, i) => w[2] !== WHOLE_MIX.windows[i]![2]) ? "mixSubF" : "mixSub")}</caption>
      <thead>
        <tr>
          <th scope="col">{t(lang, "windowCol")}</th>
          <th scope="col">{t(lang, "group")}</th>
          <th scope="col">{t(lang, "shareCol")}</th>
          <th scope="col">{t(lang, "carriesCol")}</th>
          <th scope="col">{t(lang, "worksTab")}</th>
          <th scope="col">{t(lang, "marksCol")}</th>
        </tr>
      </thead>
      <tbody>
        {mix.windows.flatMap((wn, i) =>
          mix.bands.map((m) => {
            const v = mix.groups[m.g]?.[i];
            const g = groups.find((b) => b.id === m.g);
            return (
              <tr key={`${i}-${m.g}`}>
                <td className="n">{wlab(i)}</td>
                <th scope="row">
                  {g?.name ?? m.g}
                  {g?.untr && <Untranslated lang={lang} />}
                </th>
                <td className="n">{wn[2] ? pct(m.hi[i]! - m.lo[i]!, lang) : "–"}</td>
                <td className="n">{v && wn[2] ? `${pct(v[0], lang)} (${t(lang, "ciRange", pct(v[1], lang), pct(v[2], lang))})` : "–"}</td>
                <td className="n">{formatNumber(wn[2], lang)}</td>
                <td>{[wn[4] && t(lang, "thin"), wn[3] && t(lang, "cut")].filter(Boolean).join(" · ")}</td>
              </tr>
            );
          }),
        )}
      </tbody>
    </table>
  );
}
