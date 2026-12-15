// The home page (docs/interface.md, "Home"), which the page opens on and the name in the header
// leads back to: the map's name, what it is for in a sentence, a line to the essay, and a block for
// each other entry of the menu, its icon, its name and what it shows. On a wide screen the name takes the first two
// columns of the first two rows, and the blocks fill the rest of a grid of five by three. A block
// opens its screen with the filters kept; the work's block, with no screen of its own, takes the
// reader to the search.

import { useLayoutEffect, useRef, type RefObject } from "react";

import { ScreenIcon } from "./icons.tsx";
import { Logo } from "../../components/Logo.tsx";
import { DATA } from "../../data/store.ts";
import { formatNumber, t } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { BLURB, MENU, SCREEN_INFO, WORK_NAME } from "../screens.ts";

/**
 * The blocks of a row are as tall as the row; their content is centred in that height, and so that
 * the names of a row stay on one line, each block's content takes the height of the fullest one in
 * its row.
 */
function useRowHeights(grid: RefObject<HTMLDivElement | null>, key: string) {
  useLayoutEffect(() => {
    const el = grid.current;
    if (!el) return;
    const fit = () => {
      const bodies = [...el.querySelectorAll<HTMLElement>(".hm-body")];
      bodies.forEach((b) => (b.style.minHeight = ""));
      const rows = new Map<number, number>();
      const tops = bodies.map((b) => Math.round(b.parentElement!.offsetTop));
      bodies.forEach((b, i) => rows.set(tops[i]!, Math.max(rows.get(tops[i]!) ?? 0, b.offsetHeight)));
      bodies.forEach((b, i) => (b.style.minHeight = `${rows.get(tops[i]!)}px`));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [grid, key]);
}

/** The blocks: every entry of the menu but the essay, which has its line under the name. */
const BLOCKS = MENU.filter((k) => k !== "essay");

export function Home() {
  const { addr, href, phone } = useApp();
  const lang = addr.lang;
  const grid = useRef<HTMLDivElement>(null);
  useRowHeights(grid, lang);
  const blurb = (k: (typeof MENU)[number]) => BLURB[k][lang].replace("{0}", formatNumber(DATA.lineages.length, lang));
  return (
    <main id="main" className={`screen home${phone ? " ph" : ""}`} tabIndex={-1} data-screen="home">
      <div className="hm-grid" ref={grid}>
        <div className="hm-head">
          <Logo size={112} className="hm-logo" />
          {/* The name as the header's mark draws it, its bold word on a line of its own. */}
          <h1 className="hm-title">
            <span>{t(lang, "markPre")}</span>
            <b>{t(lang, "markBold")}</b>
            <span>{t(lang, "markPost")}</span>
          </h1>
          <p className="hm-lead">{t(lang, "homeLead")}</p>
          {/* The essay, the map read whole: a line of its own under the name, not a block. */}
          <a className="hm-essay" href={href({ screen: "essay", sub: null, sel: null })}>
            <ScreenIcon name="essay" />
            <span>
              <b>{SCREEN_INFO.essay.name[lang]}:</b> <i>{t(lang, "esTitle")}</i>
            </span>
          </a>
        </div>
        {BLOCKS.map((k) => {
          const body = (
            <span className="hm-body">
              <ScreenIcon name={k} />
              <span className="hm-name">{k === "work" ? WORK_NAME[lang] : SCREEN_INFO[k].name[lang]}</span>
              <span className="hm-text">{blurb(k)}</span>
            </span>
          );
          return k === "work" ? (
            <button key={k} type="button" className="hm-card" onClick={() => document.querySelector<HTMLInputElement>(".search input")?.focus()}>
              {body}
            </button>
          ) : (
            <a key={k} className="hm-card" href={href({ screen: k, sub: null, sel: null })}>
              {body}
            </a>
          );
        })}
      </div>
    </main>
  );
}
