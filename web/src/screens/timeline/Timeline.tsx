// The timeline screen: the desktop chart, as wide as the room beside the work panel, or the phone's,
// where the years run down the page, the eras are chapters and the lanes are columns.

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";

import { ControlBar, Legend } from "../../components/Controls.tsx";
import { useTipZone } from "../../components/Tooltip.tsx";
import { DATA, ERAS, WORKS } from "../../data/store.ts";
import { localize, t } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { SCREEN_INFO } from "../screens.ts";
import { bandOf, bands } from "./bands.ts";
import { DataTable } from "./DataTable.tsx";
import { WHOLE_MIX } from "./mix.ts";
import { r1, swarm, textWidth, wrap, type SwarmItem } from "./geometry.ts";
import { EVENT_PRIORITY, relationTo, TimelineDesktop, workTip } from "./TimelineDesktop.tsx";
import type { AppWork } from "../../data/app-data.ts";

/** The chart keeps a height of 880 px with the header and the footer; a shorter window scrolls. */
const MIN_HEIGHT = 880 - 48 - 36;

function HowTo() {
  const { addr } = useApp();
  const lang = addr.lang;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div className="howto" ref={box}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t(lang, "howTo")}
      </button>
      {open && (
        <div className="howto-box" role="dialog" aria-label={t(lang, "howTo")}>
          {(["howTo1", "howTo2", "howTo3", "howTo4"] as const).map((k) => (
            <p key={k}>{t(lang, k)}</p>
          ))}
        </div>
      )}
    </div>
  );
}

function Footer({ narrow, phone = false }: { narrow: boolean; phone?: boolean }) {
  const { addr, href } = useApp();
  return (
    <Legend kind="timeline" arcs={!phone} levels={!narrow}>
      {!narrow && (
        <>
          <HowTo />
          <a href={href({ screen: "method", sub: null, sel: null })}>{t(addr.lang, "method")}</a>
        </>
      )}
    </Legend>
  );
}

function Desktop() {
  const { addr } = useApp();
  const box = useRef<HTMLElement>(null);
  const narrow = !!addr.sel;
  // The room and the narrow layout are measured together, before the page is painted: opening the
  // panel draws the chart once, at its new width, and a measure that finds the same size changes nothing.
  const [size, setSize] = useState<{ w: number; h: number; narrow: boolean } | null>(null);
  const narrowNow = useRef(narrow);
  narrowNow.current = narrow;
  const measure = useRef(() => {});
  measure.current = () => {
    const el = box.current;
    if (!el) return;
    const w = Math.floor(el.clientWidth);
    const h = Math.max(MIN_HEIGHT, Math.floor(el.clientHeight));
    const n = narrowNow.current;
    setSize((s) => (s && s.w === w && s.h === h && s.narrow === n ? s : { w, h, narrow: n }));
  };
  useLayoutEffect(() => measure.current(), [narrow]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(() => measure.current());
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <main id="main" className="screen tl" ref={box} tabIndex={-1} data-screen="timeline" style={{ minHeight: MIN_HEIGHT }}>
        <h1 className="vh">{SCREEN_INFO.timeline.name[addr.lang]}</h1>
        {size && size.w > 200 && <TimelineDesktop width={size.w} height={size.h} narrow={size.narrow} />}
      </main>
      <Footer narrow={narrow} />
    </>
  );
}

const PHONE_RADIUS = { core: 4.6, relevant: 3.1, context: 2.1 } as const;

function Phone() {
  const { addr, go, href, passing, selected } = useApp();
  const lang = addr.lang;
  const by = addr.by;
  const [table, setTable] = useState(false);
  const uid = useId();
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  const svg = useRef<SVGSVGElement>(null);
  const hover = useRef<SVGCircleElement>(null);
  const laneList = useMemo(() => bands(by, lang), [by, lang]);
  const passingIds = useMemo(() => new Set(passing.map((x) => x.id)), [passing]);
  const rel = useMemo(() => relationTo(selected), [selected]);

  const geo = useMemo(() => {
    const gx = 40;
    const cw = (w - gx - 4) / laneList.length;
    const col = new Map(laneList.map((b, i) => [b.id, gx + cw * i + cw / 2]));
    const chapters = ERAS.map((e, i, all) => ({
      e,
      a: e.start,
      b: i < all.length - 1 ? all[i + 1]!.start - 1 : 2026,
      last: i === all.length - 1,
      ln: wrap(localize(e.name, lang), w - 24, 13, "sans", 700),
      gy: 0,
      bh: 0,
      y0: 0,
      h: 0,
    }));
    let y = 40;
    chapters.forEach((o, i) => {
      o.gy = y;
      o.bh = 24 + o.ln.length * 16;
      y += o.bh + 4;
      const n = WORKS.filter((k) => k.year >= o.a && k.year <= o.b).length;
      o.h = i ? Math.round(2 * (o.b - o.a + 1) + 0.8 * n) : 124;
      o.y0 = y;
      y += o.h;
    });
    const Y = (yr: number) => {
      const o = chapters.find((q) => yr <= q.b) ?? chapters[chapters.length - 1]!;
      const f = o === chapters[0] ? (yr < 1500 ? ((yr - 160) / 1340) * 0.2 : 0.2 + ((yr - 1500) / (o.b + 1 - 1500)) * 0.8) : (yr - o.a + 0.5) / (o.b - o.a + 1);
      return o.y0 + 8 + f * (o.h - 16);
    };
    const items: (SwarmItem & { w: AppWork; x: number; y: number })[] = WORKS.map((k) => ({
      key: k.id,
      w: k,
      t: Y(k.year),
      c: col.get(bandOf(k, by)) ?? gx,
      hw: cw / 2 - 2,
      r: PHONE_RADIUS[k.level as keyof typeof PHONE_RADIUS] ?? PHONE_RADIUS.context,
      x: 0,
      y: 0,
    }));
    const order: Record<string, number> = { core: 0, relevant: 1, context: 2 };
    items.sort((a, b) => (order[a.w.level] ?? 3) - (order[b.w.level] ?? 3) || a.w.year - b.w.year || a.key.localeCompare(b.key));
    swarm(items, 1.1);
    for (const it of items) {
      it.x = it.c + it.o!;
      it.y = it.t;
    }
    return { gx, cw, chapters, Y, items, height: Math.round(y + 12) };
  }, [w, laneList, lang, by]);

  const near = (mx: number, my: number, lim: number) => {
    let best: (typeof geo.items)[number] | null = null;
    let bd = Infinity;
    for (const it of geo.items) {
      const d = (it.x - mx) ** 2 + (it.y - my) ** 2;
      if (d < bd) [bd, best] = [d, it];
    }
    return best && bd <= Math.max(lim * lim, (best.r + 4) ** 2) ? best : null;
  };
  const setHover = (it: (typeof geo.items)[number] | null) => {
    const c = hover.current;
    if (!c) return;
    c.setAttribute("cx", String(it ? r1(it.x) : 0));
    c.setAttribute("cy", String(it ? r1(it.y) : 0));
    c.setAttribute("r", String(it ? r1(it.r + 3.5) : 0));
  };
  useTipZone(
    svg,
    (mx, my) => {
      setHover(null);
      const it = near(mx, my, 10);
      if (it) {
        setHover(it);
        const tip = workTip(it.w, lang, laneList.find((b) => b.id === bandOf(it.w, by))?.name ?? "", rel, selected?.id ?? null, null, !passingIds.has(it.w.id));
        return { ...tip, lines: [...(tip.lines ?? []), t(lang, "tapAgain")] };
      }
      if (mx < geo.gx + 16) {
        let ev: (typeof DATA.events)[number] | null = null;
        let bd = 9;
        for (const e of DATA.events) {
          const d = Math.abs(geo.Y(e.year) - my);
          if (d < bd) [bd, ev] = [d, e];
        }
        if (ev) return { title: localize(ev.label, lang), lines: [String(ev.year)] };
      }
      return null;
    },
    () => setHover(null),
  );
  // A finger covers several dots: the first tap shows the work under it (its ring and its tooltip),
  // a second tap on the same work opens it. A mouse opens it at once.
  const armed = useRef<string | null>(null);
  const onClick = (e: ReactMouseEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const it = near(e.clientX - r.left, e.clientY - r.top, 10);
    if (!it) {
      armed.current = null;
      return;
    }
    const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
    if (mouse || armed.current === it.w.id) {
      armed.current = null;
      go({ sel: it.w.id });
    } else armed.current = it.w.id;
  };
  const bandName = useCallback((x: AppWork) => laneList.find((b) => b.id === bandOf(x, by))?.name ?? "", [laneList, by]);
  const selHref = useCallback((id: string) => href({ sel: id }), [href]);
  const tableWorks = useMemo(() => (table ? WORKS.filter((x) => passingIds.has(x.id)) : []), [table, passingIds]);

  const { gx, cw, chapters, Y, items, height } = geo;
  const used: number[] = [];
  const evLabels = EVENT_PRIORITY.map((id) => DATA.events.find((e) => e.id === id)).filter((e): e is (typeof DATA.events)[number] => !!e);
  return (
    <>
      <ControlBar>
        <div className="ctl" role="group" aria-labelledby={`${uid}-by`}>
          <span className="ctl-l" id={`${uid}-by`}>
            {t(lang, "colourBy")}
          </span>
          <div className="seg">
            <button type="button" aria-pressed={by === "group"} onClick={() => go({ by: "group" }, { replace: true })}>
              {t(lang, "byGroup")}
            </button>
            <button type="button" aria-pressed={by === "tradition"} onClick={() => go({ by: "tradition" }, { replace: true })}>
              {t(lang, "byTrad")}
            </button>
          </div>
        </div>
        <button type="button" className="pill" onClick={() => setTable(!table)}>
          {t(lang, table ? "chartView" : "dataTable")}
        </button>
      </ControlBar>
      <main id="main" className="screen tl-phone" tabIndex={-1} data-screen="timeline">
        <h1 className="vh">{SCREEN_INFO.timeline.name[lang]}</h1>
        <div className="ph-intro">
          <div className="sec">{t(lang, "perYear")}</div>
          <div className="sub">{t(lang, "phoneSub")}</div>
        </div>
        {table && (
          <div className="tl-table ph">
            <DataTable works={tableWorks} lang={lang} bandName={bandName} href={selHref} range={null} mix={WHOLE_MIX} />
          </div>
        )}
        <svg ref={svg} width={w} height={height} role="img" aria-label={t(lang, "tlLabel", passing.length, WORKS.length)} onClick={onClick} style={table ? { display: "none" } : undefined}>
          {chapters.map((o, i) => (i % 2 === 0 ? <rect key={`bg${i}`} x={gx} y={o.y0} width={r1(w - gx)} height={o.h} fill="rgba(232,237,242,.035)" /> : null))}
          {laneList.map((b, i) => (i ? <line key={`col${i}`} x1={r1(gx + cw * i)} x2={r1(gx + cw * i)} y1={36} y2={height} stroke="rgba(232,237,242,.1)" /> : null))}
          {DATA.events.map((e) => (
            <circle key={`ev${e.id}`} cx={gx + 4} cy={r1(Y(e.year))} r={2.6} fill="#121a23" stroke="#e8edf2" />
          ))}
          {evLabels.map((e) => {
            const yy = Y(e.year);
            const ls = wrap(`${e.year} ${localize(e.label, lang)}`, Math.min(236, w - gx - 60), 12);
            if (ls.length > 2 || used.some((q) => Math.abs(q - yy) < 40)) return null;
            used.push(yy);
            return (
              <g key={`evl${e.id}`}>
                <line x1={gx + 8} x2={w} y1={r1(yy)} y2={r1(yy)} stroke="#8d9aa8" strokeDasharray="1 3" />
                {ls.map((l, j) => (
                  <text key={j} x={w - 4} y={r1(yy - 5 - (ls.length - 1 - j) * 14)} textAnchor="end" className="t12 i2 halo">
                    {j ? (
                      l
                    ) : (
                      <>
                        <tspan className="n" fill="#e8edf2" fontWeight={700}>
                          {l.slice(0, String(e.year).length)}
                        </tspan>
                        {l.slice(String(e.year).length)}
                      </>
                    )}
                  </text>
                ))}
              </g>
            );
          })}
          {[...items].reverse().map((o) => {
            const ink = laneList.find((b) => b.id === bandOf(o.w, by))?.ink ?? "#b3bfcb";
            const on = passingIds.has(o.w.id);
            return o.w.provisional ? (
              <circle key={o.key} data-w={o.key} cx={r1(o.x)} cy={r1(o.y)} r={o.r} fill="#121a23" stroke={ink} strokeWidth={1.1} strokeDasharray="1.6 1.2" strokeOpacity={on ? 1 : 0.3} />
            ) : (
              <circle key={o.key} data-w={o.key} cx={r1(o.x)} cy={r1(o.y)} r={o.r} fill={ink} fillOpacity={on ? 1 : 0.22} stroke={o.w.level === "core" ? "#e8edf2" : undefined} strokeWidth={o.w.level === "core" ? 0.9 : undefined} />
            );
          })}
          {laneList.map((b, i) => {
            const x0 = gx + cw * i;
            return (
              <g key={`head${b.id}`}>
                <rect x={r1(x0 + 4)} y={6} width={r1(cw - 8)} height={5} fill={b.ink} />
                <text x={r1(x0 + cw / 2)} y={28} textAnchor="middle" className="t12 n i1" fontWeight={700}>
                  {textWidth(b.short, 12, "num", 700) <= cw - 2 ? b.short : b.short.slice(0, 4)}
                </text>
              </g>
            );
          })}
          {chapters.map((o, i) => {
            let ys: number[] = [];
            if (!i) ys = [160, 1500, 1700];
            else {
              const ppy = (o.h - 16) / (o.b - o.a + 1);
              const st = [5, 10, 20, 25, 50].find((q) => q * ppy >= 26) ?? 50;
              for (let yr = Math.ceil(o.a / st) * st; yr <= Math.min(o.b, 2025); yr += st) ys.push(yr);
            }
            return (
              <g key={`ch${i}`}>
                <rect x={0} y={o.gy} width={w} height={o.bh} fill="#1f2a36" />
                <text x={12} y={o.gy + 16} className="t12 n i3">
                  {o.last ? `${t(lang, "since")} ${o.a}` : `${o.a}–${o.b}`}
                </text>
                {o.ln.map((l, k) => (
                  <text key={k} x={12} y={o.gy + 33 + k * 16} className="t13 i1" fontWeight={700}>
                    {l}
                  </text>
                ))}
                {ys.map((yr) => {
                  const yy = r1(Y(yr));
                  return (
                    <g key={yr}>
                      <line x1={gx - 4} x2={gx} y1={yy} y2={yy} stroke="rgba(232,237,242,.45)" />
                      <text x={gx - 6} y={r1(yy + 4)} textAnchor="end" className="t12 n i2">
                        {yr}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
          <circle ref={hover} cx={0} cy={0} r={0} fill="none" stroke="#e8edf2" strokeWidth={1.6} pointerEvents="none" />
        </svg>
      </main>
      <Footer narrow={false} phone />
    </>
  );
}

export function Timeline() {
  const { phone } = useApp();
  return phone ? <Phone /> : <Desktop />;
}
