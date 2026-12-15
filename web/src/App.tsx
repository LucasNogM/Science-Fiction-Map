// The shell every screen shares (docs/interface.md): the header, the screen with its controls and
// legend, the work panel and the tooltip.

import { useEffect } from "react";

import { SvgDefs } from "./components/Controls.tsx";
import { Header } from "./components/Header.tsx";
import { TooltipLayer } from "./components/Tooltip.tsx";
import { WorkPanel } from "./components/WorkPanel.tsx";
import { DATA } from "./data/store.ts";
import { localize, t } from "./i18n.ts";
import { Catalog } from "./screens/catalog/Catalog.tsx";
import { Essay } from "./screens/essay/Essay.tsx";
import { Events } from "./screens/events/Events.tsx";
import { Gaps } from "./screens/gaps/Gaps.tsx";
import { Home } from "./screens/home/Home.tsx";
import { Lineages } from "./screens/lineages/Lineages.tsx";
import { Method, methodTitle } from "./screens/method/Method.tsx";
import { Placeholder } from "./screens/Placeholder.tsx";
import { River } from "./screens/river/River.tsx";
import { SCREEN_INFO } from "./screens/screens.ts";
import { Stance } from "./screens/stance/Stance.tsx";
import { Timeline } from "./screens/timeline/Timeline.tsx";
import { Traditions } from "./screens/traditions/Traditions.tsx";
import { Tropes } from "./screens/tropes/Tropes.tsx";
import { AppStateProvider, useApp } from "./state/app-state.tsx";
import type { Screen } from "./state/address.ts";

/** The screens built so far; the others show what they will hold and the stage that builds them. */
function ScreenView({ screen }: { screen: Screen }) {
  if (screen === "home") return <Home />;
  if (screen === "essay") return <Essay />;
  if (screen === "timeline") return <Timeline />;
  if (screen === "catalog") return <Catalog />;
  if (screen === "river") return <River />;
  if (screen === "stance") return <Stance />;
  if (screen === "lineages") return <Lineages />;
  if (screen === "events") return <Events />;
  if (screen === "tropes") return <Tropes />;
  if (screen === "gaps") return <Gaps />;
  if (screen === "traditions") return <Traditions />;
  if (screen === "method") return <Method />;
  return <Placeholder screen={screen} />;
}

function Shell() {
  const { addr, phone, covered, selected } = useApp();
  const lang = addr.lang;
  // Another screen or section: the focus left in the header, or lost with a menu entry, goes to it.
  useEffect(() => {
    const el = document.activeElement;
    if (!el || el === document.body || el.closest("header, .top")) document.getElementById("main")?.focus({ preventScroll: true });
  }, [addr.screen, addr.sub]);

  // The title names what the screen opened on, as a lineage or a novum code, before the screen.
  useEffect(() => {
    if (selected) return;
    const sub = addr.sub;
    const part =
      addr.screen === "lineages" && sub
        ? DATA.lineages.find((l) => l.id === sub)?.title
        : addr.screen === "tropes" && sub
          ? DATA.codes[sub]?.label
          : undefined;
    const section = addr.screen === "method" && sub ? methodTitle(sub, lang) : undefined;
    const kind = addr.screen === "traditions" && (sub === "women" || sub === "movements") ? t(lang, sub === "women" ? "tdWomen" : "tdMovements") : addr.screen === "essay" ? t(lang, "esTitle") : undefined;
    // The home page goes by the map's name alone.
    document.title = addr.screen === "home" ? t(lang, "title") : [part ? localize(part, lang) : (kind ?? section), SCREEN_INFO[addr.screen].name[lang], t(lang, "title")].filter(Boolean).join(" · ");
  }, [addr.screen, addr.sub, lang, selected]);

  return (
    <div className={`app ${phone ? "phone" : "desk"}${addr.sel ? " with-panel" : ""}${covered && addr.sel ? " covered" : ""}`}>
      <SvgDefs />
      {/* On the phone the work sheet covers the page, header and all, and what lies under it is out
          of reach; below 1,100 px the panel covers the screen but not the header. */}
      <div style={{ display: "contents" }} inert={phone && !!addr.sel}>
        <a
          className="skip"
          href={window.location.hash || "#/"}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("main")?.focus();
          }}
        >
          {t(lang, "skip")}
        </a>
        <Header />
        <div style={{ display: "contents" }} inert={covered && !!addr.sel}>
          <ScreenView screen={addr.screen} />
        </div>
      </div>
      <WorkPanel />
      <TooltipLayer />
    </div>
  );
}

export function App() {
  return (
    <AppStateProvider>
      <Shell />
    </AppStateProvider>
  );
}
