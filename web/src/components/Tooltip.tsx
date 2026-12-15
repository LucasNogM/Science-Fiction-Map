// One tooltip box for the page (docs/visual-system.md, "Tooltip"). Small marks carry their text in
// `data-tip`, as "title|line|line" (text between asterisks is set in italics); a chart registers
// the zone it covers and names what lies under the pointer. Mouse, touch and keyboard focus alike.

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/** `lang` tags a title in another script, so the browser picks its font. */
export type Tip = { title: string; lines?: string[]; lang?: string };
type Zone = { el: Element; at: (x: number, y: number, target: Element) => Tip | null; off?: () => void };

const zones = new Set<Zone>();

/**
 * Registers a chart: `at` gets the pointer position inside the element and returns its tooltip.
 * The element is checked after every render, so a chart drawn again (back from its data table) is
 * registered again.
 */
export function useTipZone(ref: RefObject<Element | null>, at: Zone["at"], off?: () => void) {
  const latest = useRef({ at, off });
  latest.current = { at, off };
  const zone = useRef<Zone | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (zone.current?.el === el) return;
    if (zone.current) zones.delete(zone.current);
    zone.current = el ? { el, at: (x, y, target) => latest.current.at(x, y, target), off: () => latest.current.off?.() } : null;
    if (zone.current) zones.add(zone.current);
  });
  useEffect(
    () => () => {
      if (zone.current) zones.delete(zone.current);
      zone.current = null;
    },
    [],
  );
}

/** The `data-tip` value for a title and lines. */
export function tipText(title: string, ...lines: (string | false | null | undefined)[]): string {
  return [title, ...lines.filter((l): l is string => !!l)].map((s) => s.replace(/\|/g, "/")).join("|");
}

const parse = (text: string): Tip => {
  const [title = "", ...lines] = text.split("|");
  return { title, lines };
};

function Italics({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))}
    </>
  );
}

export function TooltipLayer() {
  const [tip, setTip] = useState<{ tip: Tip; x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // What opened the tooltip: a focus that moves on closes only a tooltip a focus opened, so the
    // focus a tap gives the screen leaves the tooltip of the tapped work in place.
    let byFocus = false;
    const hide = () => {
      setTip(null);
      zones.forEach((z) => z.off?.());
    };
    const onPoint = (e: PointerEvent) => {
      byFocus = false;
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return hide();
      const marked = target.closest("[data-tip]");
      if (marked) {
        zones.forEach((z) => z.off?.());
        return setTip({ tip: parse(marked.getAttribute("data-tip") ?? ""), x: e.clientX, y: e.clientY });
      }
      for (const z of zones) {
        // Only what the chart itself shows: a table, a panel or a menu drawn over it has its own marks.
        if (!z.el.contains(target)) continue;
        const r = z.el.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) continue;
        const found = z.at(e.clientX - r.left, e.clientY - r.top, target);
        if (found) return setTip({ tip: found, x: e.clientX, y: e.clientY });
      }
      hide();
    };
    const onFocus = (e: FocusEvent) => {
      const marked = e.target instanceof Element ? e.target.closest("[data-tip]") : null;
      if (!marked) {
        if (byFocus) hide();
        return;
      }
      byFocus = true;
      const r = marked.getBoundingClientRect();
      setTip({ tip: parse(marked.getAttribute("data-tip") ?? ""), x: r.left, y: r.bottom });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !box.current || box.current.hidden) return;
      hide();
      e.preventDefault();
    };
    document.addEventListener("pointermove", onPoint);
    document.addEventListener("pointerdown", onPoint);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("scroll", hide, true);
    return () => {
      document.removeEventListener("pointermove", onPoint);
      document.removeEventListener("pointerdown", onPoint);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("scroll", hide, true);
    };
  }, []);

  // Beside the pointer, flipped to stay inside the window; placed before it is painted.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || !tip) return;
    let x = tip.x + 16;
    let y = tip.y + 16;
    if (x + el.offsetWidth > window.innerWidth - 6) x = Math.max(4, tip.x - 16 - el.offsetWidth);
    if (y + el.offsetHeight > window.innerHeight - 6) y = Math.max(4, tip.y - 16 - el.offsetHeight);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }, [tip]);

  return (
    <div ref={box} className="tip" role="tooltip" hidden={!tip}>
      {tip && (
        <>
          <b>
            {tip.tip.lang ? (
              <span lang={tip.tip.lang} dir="auto">
                {tip.tip.title}
              </span>
            ) : (
              <Italics text={tip.tip.title} />
            )}
          </b>
          {tip.tip.lines?.map((line, i) => (
            <span key={i}>
              <Italics text={line} />
            </span>
          ))}
        </>
      )}
    </div>
  );
}
