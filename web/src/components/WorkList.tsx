// The works behind a mark (docs/interface.md, "The works first"): a band of the theme river in a
// window, a cell of the stance map. A box beside the mark on the desktop, a sheet on the phone;
// Esc, the close button or a click outside closes it, and the focus goes back to what opened it.
// Where the work panel covers the screen, the list waits behind it while a work is open.

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

import type { AppWork } from "../data/app-data.ts";
import { authorLine } from "../data/store.ts";
import { t, type Lang } from "../i18n.ts";
import { useApp } from "../state/app-state.tsx";
import { filtersActive } from "../state/address.ts";
import { WorkTitle } from "./ui.tsx";

/** The header above and the footer legend below, which the box keeps clear of. */
const TOP = 60;
const FOOT = 44;

export type WorkListOpen = {
  title: string;
  sub: string;
  works: AppWork[];
  /** Where the box opens, in the page; the box keeps inside the window. */
  x: number;
  y: number;
  /** Something to show after each work, such as its stance. */
  after?: (w: AppWork) => ReactNode;
  note?: string;
};

/** `after` and `note`, when given, follow the page as it is now (the spoilers shown or not), not as it was when the list opened. */
export function WorkList({ list, onClose, after = list.after, note = list.note }: { list: WorkListOpen; onClose: () => void; after?: WorkListOpen["after"]; note?: string }) {
  const { addr, href, phone, covered } = useApp();
  const lang: Lang = addr.lang;
  const box = useRef<HTMLDivElement>(null);
  const closeNow = useRef(onClose);
  closeNow.current = onClose;
  const opener = useRef<Element | null>(null);
  const hidden = covered && !!addr.sel;
  // The focus goes into the list when it opens; a click outside it closes it.
  useEffect(() => {
    opener.current = document.activeElement;
    box.current?.focus();
    const away = (e: PointerEvent) => box.current && !box.current.contains(e.target as Node) && !(e.target as Element).closest?.(".panel") && closeNow.current();
    // On the next turn, so the click that opened the list does not close it.
    const id = window.setTimeout(() => document.addEventListener("pointerdown", away), 0);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("pointerdown", away);
    };
  }, [list]);
  const close = () => {
    onClose();
    const back = opener.current;
    if (back instanceof HTMLElement && back.isConnected && back !== document.body) back.focus();
    else document.getElementById("main")?.focus();
  };
  // Below the mark where it fits, above the footer: measured before it is painted.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || phone) return;
    const room = window.innerHeight - FOOT - 12;
    el.style.top = `${Math.max(TOP, Math.min(list.y + 12, room - el.offsetHeight))}px`;
  });
  if (hidden) return null;
  // It stays beside the work panel a choice from it opens, not under it.
  const W = Math.min(420, window.innerWidth - 24);
  const right = addr.sel && !covered ? window.innerWidth - Math.min(1140, Math.max(760, window.innerWidth - 400)) : window.innerWidth;
  const style = phone ? undefined : { left: Math.max(12, Math.min(list.x + 12, right - W - 12)), top: TOP, width: W, maxHeight: `min(520px, calc(100vh - ${TOP + FOOT + 12}px))` };
  return (
    <div
      className={`wlist${phone ? " sheet" : ""}`}
      role="dialog"
      aria-label={`${list.title} · ${list.sub}`}
      ref={box}
      tabIndex={-1}
      style={style}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.stopPropagation();
        close();
      }}
    >
      <div className="wl-head">
        <div>
          <b>{list.title}</b>
          <span>{list.sub}</span>
        </div>
        <button type="button" className="pill sm" onClick={close}>
          {t(lang, "close")}
          <span aria-hidden="true"> ×</span>
        </button>
      </div>
      {note && <p className="wl-note">{note}</p>}
      {list.works.length ? (
        <ol>
          {list.works.map((w) => (
            <li key={w.id}>
              <span className="n wl-y">{w.year}</span>
              <a href={href({ sel: w.id })}>
                <WorkTitle work={w} lang={lang} />
              </a>
              <span className="wl-a">{authorLine(w, lang)}</span>
              {after?.(w)}
            </li>
          ))}
        </ol>
      ) : (
        <p className="wl-note">{t(lang, filtersActive(addr.filters) ? "noneHere" : "noneAtAll")}</p>
      )}
    </div>
  );
}
