// A screen not built yet: its name, the question it serves and the stage of phase 8 that builds it.

import { ControlBar, Legend } from "../components/Controls.tsx";
import { t } from "../i18n.ts";
import { useApp } from "../state/app-state.tsx";
import { filtersActive, type Screen } from "../state/address.ts";
import { SCREEN_INFO } from "./screens.ts";

/** Screens computed over the whole corpus at build time; a filter only narrows their lists of works. */
const FROM_METRICS: Screen[] = ["river", "stance", "gaps", "tropes", "traditions"];

export function Placeholder({ screen }: { screen: Screen }) {
  const { addr } = useApp();
  const lang = addr.lang;
  const info = SCREEN_INFO[screen];
  return (
    <>
      <ControlBar />
      <main id="main" className="screen" tabIndex={-1} data-screen={screen}>
        <h1>{info.name[lang]}</h1>
        <p className="q">{info.question[lang]}</p>
        {FROM_METRICS.includes(screen) && filtersActive(addr.filters) > 0 && <p className="stage">{t(lang, "wholeCorpus")}</p>}
        <p className="stage">{t(lang, "stageNote", info.stage)}</p>
      </main>
      <Legend kind={screen === "river" ? "river" : "other"} />
    </>
  );
}
