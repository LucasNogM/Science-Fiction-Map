// The global header (docs/visual-system.md, "Header"): the title mark, the screen menu (screens that
// do not fit move into "More"), the search and the language switch. On the phone it folds into a
// bar with the mark, the language and a menu button, and the search on a row of its own.

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";

import { authorLine, SEARCH, WORK } from "../data/store.ts";
import { HTML_LANG, LANGS, t, type Lang, formatNumber } from "../i18n.ts";
import { useApp } from "../state/app-state.tsx";
import { HOME } from "../state/address.ts";
import { search } from "../state/filters.ts";
import { MENU, NO_WORK, SCREEN_INFO, WORK_NAME } from "../screens/screens.ts";
import { Logo } from "./Logo.tsx";
import { Cover, Glyph, WorkTitle } from "./ui.tsx";

function Mark({ lang, phone }: { lang: Lang; phone?: boolean }) {
  const { href } = useApp();
  return (
    <a className={phone ? "ph-mark" : "mark"} href={href({ ...HOME, lang })} aria-label={t(lang, "title")}>
      <Logo size={phone ? 26 : 20} />
      <span>
        {t(lang, "markPre")}
        <b>{t(lang, "markBold")}</b>
        {t(lang, "markPost")}
      </span>
    </a>
  );
}

/** Each language by its own name, for the switch's accessible names. */
const OWN_NAME: Record<Lang, string> = { en: "English", es: "Español", pt: "Português" };

export function LangSwitch() {
  const { addr, href } = useApp();
  return (
    <div className="lang" role="group" aria-label={t(addr.lang, "language")}>
      {LANGS.map((l) => (
        <a key={l} className={l === addr.lang ? "on" : undefined} href={href({ lang: l })} hrefLang={HTML_LANG[l]} aria-current={l === addr.lang ? "true" : undefined} lang={HTML_LANG[l]} aria-label={OWN_NAME[l]}>
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

type Entry = { key: string; name: string; href?: string; on: boolean; tip?: string };

function useEntries(): Entry[] {
  const { addr, href, selected } = useApp();
  const lang = addr.lang;
  return MENU.map((s) =>
    s === "work"
      ? { key: s, name: WORK_NAME[lang], href: selected ? href({}) : undefined, on: !!selected, tip: selected ? undefined : NO_WORK[lang] }
      : { key: s, name: SCREEN_INFO[s].name[lang], href: href({ screen: s, sub: null, sel: null }), on: addr.screen === s },
  );
}

function EntryLink({ e }: { e: Entry }) {
  if (!e.href)
    return (
      <span data-tip={e.tip} aria-disabled="true">
        {e.name}
        <span className="vh">: {e.tip}</span>
      </span>
    );
  // The panel opens over the current screen: the screen is the page, the work entry only marks it.
  // A screen entry closes the panel.
  return (
    <a href={e.href} className={e.on ? "on" : undefined} aria-current={e.on ? (e.key === "work" ? "true" : "page") : undefined}>
      {e.name}
    </a>
  );
}

/** Closes a popup on Escape and on a press outside it. */
function useDismiss(box: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => box.current && !box.current.contains(e.target as Node) && close();
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      close();
    };
    document.addEventListener("pointerdown", away);
    // In the capture phase, before the panel's own Escape, which then leaves it be.
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key, true);
    };
  }, [box, open, close]);
}

/** The screen menu; from the end, the screens that do not fit move into "More". */
function Menu() {
  const { addr } = useApp();
  const entries = useEntries();
  const nav = useRef<HTMLElement>(null);
  const measure = useRef<HTMLDivElement>(null);
  const [shownKeys, setShownKeys] = useState<string[] | null>(null);
  const [open, setOpen] = useState(false);
  const current = entries.findIndex((e) => e.on && e.key !== "work");

  useLayoutEffect(() => {
    const el = nav.current;
    const row = measure.current;
    if (!el || !row) return;
    const fit = () => {
      const widths = [...row.children].map((c) => c.getBoundingClientRect().width);
      const more = widths.pop() ?? 0;
      const gap = 18;
      const room = el.clientWidth;
      const total = (idx: number[]) => idx.reduce((a, i) => a + (widths[i] ?? 0), 0) + gap * Math.max(0, idx.length - 1);
      const all = widths.map((_, i) => i);
      if (total(all) <= room) return setShownKeys(null);
      // The first screens that fit beside "More", always with the current one among them.
      for (let k = widths.length - 1; k >= 0; k--) {
        const idx = all.slice(0, k);
        if (current >= k && k > 0) idx[k - 1] = current;
        if (total(idx) + gap + more <= room || k === 0) return setShownKeys(idx.map((i) => entries[i]!.key));
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
    // The entries change only with the language and the current screen.
  }, [addr.lang, current]);

  useEffect(() => setOpen(false), [addr]);
  const drop = useRef<HTMLDivElement>(null);
  useDismiss(drop, open, () => setOpen(false));

  const shown = shownKeys ? entries.filter((e) => shownKeys.includes(e.key)) : entries;
  const hidden = entries.filter((e) => !shown.includes(e));

  return (
    <nav className="menu" ref={nav} aria-label={t(addr.lang, "screens")}>
      <div className="measure" ref={measure} aria-hidden="true">
        {entries.map((e) => (
          <span key={e.key}>{e.name}</span>
        ))}
        <span>
          {t(addr.lang, "moreMenu")} <Glyph name="caret" size={10} />
        </span>
      </div>
      {shown.map((e) => (
        <EntryLink key={e.key} e={e} />
      ))}
      {hidden.length > 0 && (
        <div ref={drop} style={{ display: "contents" }}>
          <button type="button" className="mmore" aria-expanded={open} onClick={() => setOpen(!open)}>
            {t(addr.lang, "moreMenu")} <Glyph name="caret" size={10} />
          </button>
          {open && (
            <div className="drop">
              {hidden.map((e) => (
                <EntryLink key={e.key} e={e} />
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

const SHOWN_RESULTS = 8;

/** Search: every form of a title and the author names; choosing a result selects the work. */
export function Search() {
  const { addr, go, passing } = useApp();
  const lang = addr.lang;
  const [text, setText] = useState(addr.q);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const sent = useRef(addr.q);
  const listId = useId();

  // The address follows the typing, without a history entry per letter; a change of the address
  // from elsewhere (a link, Back) comes back into the field.
  useEffect(() => {
    if (addr.q !== sent.current) setText(addr.q);
    sent.current = addr.q;
  }, [addr.q]);
  useEffect(() => {
    if (text === sent.current) return;
    const timer = setTimeout(() => {
      sent.current = text;
      go({ q: text }, { replace: true });
    }, 300);
    return () => clearTimeout(timer);
  }, [text, go]);
  useDismiss(box, open, () => setOpen(false));

  const results = useMemo(() => search(SEARCH, text), [text]);
  const list = results.slice(0, SHOWN_RESULTS);
  // The catalog shows the matches that pass the filters; its button counts those.
  const inCatalog = useMemo(() => {
    const ids = new Set(passing.map((w) => w.id));
    return results.filter((id) => ids.has(id)).length;
  }, [results, passing]);
  const choose = (id: string) => {
    setOpen(false);
    // On the catalog the search is the table's: choosing a work keeps it.
    if (addr.screen === "catalog") return go({ sel: id });
    setText("");
    sent.current = "";
    go({ sel: id, q: "" });
  };
  const showing = open && text.trim() !== "";

  return (
    <div
      className="search"
      ref={box}
      onBlur={(e) => {
        if (!box.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <input
        type="search"
        role="combobox"
        aria-expanded={showing && list.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showing && list[active] ? `${listId}-${active}` : undefined}
        placeholder={t(lang, "search")}
        aria-label={t(lang, "search")}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, list.length - 1));
          else if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
          else if (e.key === "Enter" && list[active]) choose(list[active]);
          // Escape first closes the list, then clears the field; the browser's own clearing is held back.
          else if (e.key === "Escape") {
            if (showing) setOpen(false);
            else setText("");
          } else return;
          e.preventDefault();
        }}
      />
      <p className="vh" aria-live="polite">
        {showing ? (results.length ? t(lang, "searchCount", formatNumber(results.length, lang)) : t(lang, "searchNone", text.trim())) : ""}
      </p>
      {showing && (
        <div className="results">
          <ul id={listId} role="listbox" aria-label={t(lang, "search")}>
          {list.map((id, i) => {
            const w = WORK.get(id)!;
            return (
              <li key={id} id={`${listId}-${i}`} role="option" aria-selected={i === active} onPointerDown={(e) => e.preventDefault()} onClick={() => choose(id)} onPointerEnter={() => setActive(i)}>
                <Cover work={w} width={34} height={50} lang={lang} />
                <span>
                  <span className="rt">
                    <WorkTitle work={w} lang={lang} />
                  </span>
                  <span className="ra">
                    {authorLine(w, lang)} · <span className="n">{w.year}</span>
                  </span>
                </span>
              </li>
            );
          })}
          </ul>
          {results.length === 0 && <p className="rn">{t(lang, "searchNone", text.trim())}</p>}
          {results.length > SHOWN_RESULTS && <p className="rm">{t(lang, "searchMore", results.length - SHOWN_RESULTS)}</p>}
          {/* Every match, sorted and filtered, is a table away: the catalog keeps the search. */}
          {inCatalog > 0 && addr.screen !== "catalog" && (
            <button
              type="button"
              className="rall"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => {
                setOpen(false);
                sent.current = text;
                go({ screen: "catalog", sub: null, q: text });
                // The button leaves with the results; the focus goes to the catalog it opened.
                window.requestAnimationFrame(() => document.getElementById("main")?.focus());
              }}
            >
              {t(lang, "searchAll", inCatalog)}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { addr, phone } = useApp();
  const lang = addr.lang;
  const entries = useEntries();
  const [menu, setMenu] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  useEffect(() => setMenu(false), [addr]);
  // The menu sheet takes the focus, closes on Escape and gives the focus back to its button.
  useEffect(() => {
    if (!menu) return;
    sheet.current?.querySelector<HTMLElement>("nav a")?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", key);
    const button = opener.current;
    return () => {
      document.removeEventListener("keydown", key);
      button?.focus();
    };
  }, [menu]);

  if (phone)
    return (
      <>
        <header className="ph-top">
          <Mark lang={lang} phone />
          <div className="ph-r">
            <LangSwitch />
            <button ref={opener} type="button" className="pill" aria-expanded={menu} onClick={() => setMenu(true)}>
              {t(lang, "menu")}
            </button>
          </div>
        </header>
        <div className="ph-row">
          <Search />
        </div>
        {menu && (
          <div className="ph-menu" ref={sheet} role="dialog" aria-modal="true" aria-label={t(lang, "screens")}>
            <div className="ws-bar">
              <span>{t(lang, "screens")}</span>
              <button type="button" onClick={() => setMenu(false)}>
                {t(lang, "close")}
              </button>
            </div>
            <nav>
              {entries.map((e) => (
                <EntryLink key={e.key} e={e} />
              ))}
            </nav>
          </div>
        )}
      </>
    );

  return (
    <header className="top">
      <Mark lang={lang} />
      <Menu />
      <Search />
      <LangSwitch />
    </header>
  );
}
