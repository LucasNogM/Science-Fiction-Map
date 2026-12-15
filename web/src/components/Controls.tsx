// The controls every screen shares (docs/visual-system.md, "Controls" and "Footer legend"): the
// count of works that pass the filters, the filters themselves, the spoiler switch, and the legend
// of the screen's marks.

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { chanceInk, chanceOpacity, DATA, STANCE_GAP_INK, GROUP_INK, MODE_INK, MODES, MOVEMENT_COUNT, MOVEMENTS, NOVUM_GROUPS, PRIMARY_COUNT, STANCE_INK, SUBGENRE_COUNT, WORKS } from "../data/store.ts";
import { formatNumber, label, localize, t, type Lang } from "../i18n.ts";
import { useApp } from "../state/app-state.tsx";
import { filtersActive, LEVELS, NO_FILTERS, type Filters, type LevelId } from "../state/address.ts";

const FIRST_YEAR = WORKS[0]?.year ?? 0;
const LAST_YEAR = WORKS.at(-1)?.year ?? 0;
const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
const TRADITIONS = Object.keys(DATA.traditions).filter((id) => PRIMARY_COUNT.has(id));

export function Count() {
  const { addr, passing } = useApp();
  return (
    <span className="cnt" aria-live="polite">
      <b className="n">{formatNumber(passing.length, addr.lang)}</b> {t(addr.lang, "countRest", formatNumber(WORKS.length, addr.lang))}
    </span>
  );
}

function Chip({ on, onClick, children, ink, label: name }: { on?: boolean; onClick: () => void; children: ReactNode; ink?: string; label?: string }) {
  return (
    <button type="button" className="chip" aria-pressed={on} aria-label={name} onClick={onClick}>
      {ink && <i style={{ background: ink }} />}
      {children}
    </button>
  );
}

function YearRange({ f, set, lang }: { f: Filters; set: (f: Filters) => void; lang: Lang }) {
  const [from, setFrom] = useState(String(f.y?.[0] ?? FIRST_YEAR));
  const [to, setTo] = useState(String(f.y?.[1] ?? LAST_YEAR));
  const show = (y: [number, number] | null) => {
    setFrom(String(y?.[0] ?? FIRST_YEAR));
    setTo(String(y?.[1] ?? LAST_YEAR));
  };
  useEffect(() => show(f.y), [f.y]);
  // A year outside the map's span is brought inside it; a field left empty goes back to its end.
  const commit = () => {
    const clamp = (s: string, fallback: number) => {
      const n = Math.round(Number(s));
      return s.trim() === "" || !Number.isFinite(n) ? fallback : Math.min(LAST_YEAR, Math.max(FIRST_YEAR, n));
    };
    const a = clamp(from, FIRST_YEAR);
    const b = clamp(to, LAST_YEAR);
    const y: [number, number] | null = a <= FIRST_YEAR && b >= LAST_YEAR ? null : [Math.min(a, b), Math.max(a, b)];
    show(y);
    set({ ...f, y });
  };
  const input = (value: string, onChange: (v: string) => void, name: string) => (
    <input type="number" inputMode="numeric" min={FIRST_YEAR} max={LAST_YEAR} value={value} aria-label={`${t(lang, "years")}: ${name}`} onChange={(e) => onChange(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === "Enter" && commit()} />
  );
  return (
    <div className="fyears">
      {t(lang, "from")} {input(from, setFrom, t(lang, "from"))} {t(lang, "to")} {input(to, setTo, t(lang, "to"))}
    </div>
  );
}

/**
 * The filters. As a panel it opens from the Filters button and takes the focus; `inline`, it is
 * always open beside a screen's chart, a region of the page that takes nothing and needs no close.
 */
function FilterPanel({ onClose, extra, inline = false }: { onClose?: () => void; extra?: ReactNode; inline?: boolean }) {
  const { addr, go } = useApp();
  const lang = addr.lang;
  const f = addr.filters;
  const set = (filters: Filters) => go({ filters }, { replace: true });
  const questionGroups = DATA.groups.filter((g) => g.family === "question");
  const box = useRef<HTMLDivElement>(null);
  // The focus goes into the panel when it opens.
  useEffect(() => {
    if (!inline) box.current?.querySelector<HTMLElement>("button:not(:disabled), input, select")?.focus();
  }, [inline]);
  return (
    <div className={`fpanel${inline ? " inline" : ""}`} role={inline ? "region" : "dialog"} aria-label={t(lang, "filters")} ref={box}>
      {inline && <h2 className="sec">{t(lang, "filters")}</h2>}
      {extra && <div className="frow fextra">{extra}</div>}
      <div className="frow fpair">
        <div>
          <span className="sec">{t(lang, "level")}</span>
          <div className="chips" role="group" aria-label={t(lang, "level")}>
            {LEVELS.map((lv: LevelId) => (
              <Chip key={lv} on={f.lv.includes(lv)} onClick={() => set({ ...f, lv: toggle(f.lv, lv).length === LEVELS.length ? [] : toggle(f.lv, lv) })}>
                {label(lang, "level", lv)}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <span className="sec">{t(lang, "years")}</span>
          <YearRange f={f} set={set} lang={lang} />
        </div>
      </div>
      {/* The novum groups: what is new in the work's world; each work's main novum sets its lane and its colour. */}
      <div className="frow">
        <span className="sec">{t(lang, "group")}</span>
        <div className="chips" role="group" aria-label={t(lang, "group")}>
          {NOVUM_GROUPS.map((g) => (
            <Chip key={g.id} ink={GROUP_INK[g.id]} on={f.g.includes(g.id)} onClick={() => set({ ...f, g: toggle(f.g, g.id) })}>
              {localize(g.label, lang)}
            </Chip>
          ))}
        </div>
      </div>
      {/* The question groups: what the work discusses, a dimension of its own, with no lane or colour. */}
      <div className="frow">
        <span className="sec">{t(lang, "questionGroup")}</span>
        <div className="chips" role="group" aria-label={t(lang, "questionGroup")}>
          {questionGroups.map((g) => (
            <Chip key={g.id} on={f.g.includes(g.id)} onClick={() => set({ ...f, g: toggle(f.g, g.id) })}>
              {localize(g.label, lang)}
            </Chip>
          ))}
        </div>
      </div>
      {f.c.length > 0 && (
        <div className="frow">
          <span className="sec">{t(lang, "codesFilter")}</span>
          <div className="chips" role="group" aria-label={t(lang, "codesFilter")}>
            {f.c.map((c) => {
              const name = DATA.codes[c] ? localize(DATA.codes[c].label, lang) : c;
              return (
                <Chip key={c} label={t(lang, "removeFilter", name)} onClick={() => set({ ...f, c: f.c.filter((x) => x !== c) })}>
                  {name} ×
                </Chip>
              );
            })}
          </div>
        </div>
      )}
      <div className="frow">
        <span className="sec">{t(lang, "tradition")}</span>
        <div className="chips" role="group" aria-label={t(lang, "tradition")}>
          {TRADITIONS.map((id) => (
            <Chip key={id} on={f.t.includes(id)} onClick={() => set({ ...f, t: toggle(f.t, id) })}>
              {localize(DATA.traditions[id]!.name, lang)} <span className="n">{PRIMARY_COUNT.get(id)}</span>
            </Chip>
          ))}
        </div>
      </div>
      <div className="frow">
        <span className="sec">{t(lang, "movement")}</span>
        <select className="fselect" value={f.m ?? ""} aria-label={t(lang, "movement")} onChange={(e) => set({ ...f, m: e.target.value || null })}>
          <option value="">{t(lang, "anyMovement")}</option>
          {MOVEMENTS.filter((m) => MOVEMENT_COUNT.has(m.id)).map((m) => (
            <option key={m.id} value={m.id}>
              {localize(m.name, lang)} ({MOVEMENT_COUNT.get(m.id)})
            </option>
          ))}
        </select>
      </div>
      <div className="frow">
        <span className="sec">{t(lang, "subgenres")}</span>
        <div className="chips" role="group" aria-label={t(lang, "subgenres")}>
          {DATA.subgenres
            .filter((s) => SUBGENRE_COUNT.has(s.id))
            .map((s) => (
              <Chip key={s.id} on={f.sg.includes(s.id)} onClick={() => set({ ...f, sg: toggle(f.sg, s.id) })}>
                {localize(s.name, lang)} <span className="n">{SUBGENRE_COUNT.get(s.id)}</span>
              </Chip>
            ))}
        </div>
      </div>
      <div className="frow">
        <span className="sec">{t(lang, "authorsSec")}</span>
        <div className="chips" role="group" aria-label={t(lang, "authorsSec")}>
          <Chip on={f.w} onClick={() => set({ ...f, w: !f.w })}>
            {t(lang, "woman")}
          </Chip>
        </div>
      </div>
      <div className="frow" style={{ display: "flex", gap: 12 }}>
        {/* In red, apart from the filters it clears. */}
        <button type="button" className="pill danger" disabled={!filtersActive(f)} onClick={() => set(NO_FILTERS)}>
          {t(lang, "clearFilters")}
        </button>
        {!inline && (
          <button type="button" className="pill" onClick={onClose}>
            {t(lang, "close")}
          </button>
        )}
      </div>
    </div>
  );
}

/** The filters always open, in a column beside a chart that leaves the room for it. */
export function FilterSidebar() {
  return <FilterPanel inline />;
}

/** The filters; `extra` holds the screen's controls that fold into it on a narrow window. */
export function FiltersButton({ extra }: { extra?: ReactNode } = {}) {
  const { addr } = useApp();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const n = filtersActive(addr.filters);
  useEffect(() => {
    const away = (e: PointerEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, []);
  // Closed from inside (Close, Esc), the panel gives the focus back to its button; Esc closes only
  // the panel, not the work panel behind it.
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  return (
    <div
      ref={box}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        e.stopPropagation();
        close();
      }}
    >
      <button type="button" className="pill" ref={button} aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
        {t(addr.lang, "filters")}
        {n > 0 && (
          <>
            <span className="badge" aria-hidden="true">
              {n}
            </span>
            <span className="vh">{`, ${t(addr.lang, "activeN", n)}`}</span>
          </>
        )}
      </button>
      {open && <FilterPanel onClose={close} extra={extra} />}
    </div>
  );
}

export function SpoilerSwitch() {
  const { addr, spoilers, setSpoilers } = useApp();
  const lang = addr.lang;
  const id = useId();
  return (
    <div className="ctl" role="group" aria-labelledby={id}>
      <span className="ctl-l" id={id}>
        {t(lang, "spoilers")}
      </span>
      <div className="seg">
        <button type="button" aria-pressed={!spoilers} onClick={() => setSpoilers(false)}>
          {t(lang, "hidden")}
        </button>
        <button type="button" aria-pressed={spoilers} onClick={() => setSpoilers(true)}>
          {t(lang, "shown")}
        </button>
      </div>
    </div>
  );
}

/** The row under the header: the count, the filters, the spoilers, then the screen's own controls. */
/**
 * `spoilers` is false on a screen that shows no spoiler, such as the theme river; `filters` is false
 * where the screen shows the filters open beside its chart.
 */
export function ControlBar({ children, spoilers = true, filters = true }: { children?: ReactNode; spoilers?: boolean; filters?: boolean }) {
  const { phone } = useApp();
  return (
    <div className={phone ? "ph-row" : "ctlbar"}>
      <Count />
      {filters && <FiltersButton />}
      {spoilers && <SpoilerSwitch />}
      {children}
    </div>
  );
}

// --- Footer legend -----------------------------------------------------------------------------

const dot = (r: number, attrs: Record<string, string | number>) => (
  <svg width={2 * r + 2} height={2 * r + 2} aria-hidden="true">
    <circle cx={r + 1} cy={r + 1} r={r} {...attrs} />
  </svg>
);

/** "plain": a screen with no marks of its own. */
export type LegendKind = "timeline" | "river" | "stance" | "stanceAll" | "catalog" | "lineage" | "events" | "tropes" | "gaps" | "stanceGaps" | "traditions" | "plain" | "other";

/**
 * The marks of the screen, and only those it draws. `arcs` is false where the screen draws no
 * relation arcs (the phone's timeline), `levels` where there is no room for the level sizes (the
 * timeline beside the panel); `few` where the stance shows its cells of fewer than 3 works.
 */
export function Legend({ kind, arcs = true, levels = true, few = false, map = false, children }: { kind: LegendKind; arcs?: boolean; levels?: boolean; few?: boolean; map?: boolean; children?: ReactNode }) {
  const { addr } = useApp();
  const lang = addr.lang;
  const windows = kind === "timeline" || kind === "river" || kind === "other";
  const cutMark = windows || kind === "stance" || kind === "stanceAll" || kind === "tropes";
  return (
    <footer className="foot">
      {kind === "catalog" && (
        <>
          <span className="lg">
            <span className="stv hatch" aria-hidden="true">
              ·
            </span>
            {t(lang, "spoilerNote")}
          </span>
          <span className="lg">
            <span className="stv unk" aria-hidden="true">
              ?
            </span>
            {t(lang, "unknownEnding")}
          </span>
        </>
      )}
      {kind === "traditions" && (
        <>
          {map && (
            <span className="lg">
              {dot(5, { fill: "#e8edf2", fillOpacity: 0.55, stroke: "#121a23" })}
              {t(lang, "tdKeyCountry")}
            </span>
          )}
          {map && few && (
            <span className="lg">
              {dot(5, { fill: "#ece3d0", fillOpacity: 0.85, stroke: "#121a23" })}
              {t(lang, "tdKeyPicked")}
            </span>
          )}
          <span className="lg">
            <svg width="30" height="12" aria-hidden="true">
              <rect x="6" y="1" width="18" height="10" fill={STANCE_INK[3]} />
              <line x1="6" x2="6" y1="0" y2="12" stroke="rgba(232,237,242,.45)" />
            </svg>
            {t(lang, "tdKeyMean")}
          </span>
        </>
      )}
      {kind === "gaps" && map && (
        <>
          <span className="lg">
            <svg width="36" height="12" aria-hidden="true">
              {[1 / 3, 1 / 2, 2 / 3].map((r, i) => (
                <rect key={r} x={i * 12} y="0" width="12" height="12" fill={chanceInk(r)} fillOpacity={chanceOpacity(r)} />
              ))}
            </svg>
            {t(lang, "gpKeyLess")}
          </span>
          <span className="lg">
            <svg width="36" height="12" aria-hidden="true">
              {[1.5, 3, 10].map((r, i) => (
                <rect key={r} x={i * 12} y="0" width="12" height="12" fill={chanceInk(r)} fillOpacity={chanceOpacity(r)} />
              ))}
            </svg>
            {t(lang, "gpKeyMore")}
          </span>
          <span className="lg">
            <svg width="12" height="12" aria-hidden="true">
              <rect x=".5" y=".5" width="11" height="11" fill="none" stroke="rgba(141,154,168,.85)" strokeDasharray="2 2" />
            </svg>
            {t(lang, "gpKeyNone")}
          </span>
        </>
      )}
      {kind === "stanceAll" && (
        // All the works on the three axes: the lines are named above the chart; a dot over too few works is hatched.
        <span className="lg">
          <svg width="16" height="12" aria-hidden="true">
            <rect width="16" height="12" fill="#c9d1d9" />
            <rect width="16" height="12" fill="url(#hatchDark)" />
          </svg>
          {t(lang, "trFewShort")}
        </span>
      )}
      {kind === "stanceGaps" && (
        <>
          {[0, 2, 4].map((k, i) => (
            <span key={k} className="lg">
              <svg width="12" height="12" aria-hidden="true">
                <rect width="12" height="12" fill={STANCE_INK[k]} />
              </svg>
              {t(lang, i === 0 ? "sgKeyNeg" : i === 1 ? "gpSign0" : "sgKeyPos")}
            </span>
          ))}
          <span className="lg">
            <svg width="26" height="16" aria-hidden="true">
              <rect x="0" y="3" width="26" height="10" fill={STANCE_INK[0]} />
              <rect x="2.5" y="2.5" width="21" height="11" fill="none" stroke="#121a23" strokeWidth="4.5" />
              <rect x="2.5" y="2.5" width="21" height="11" fill="none" stroke={STANCE_GAP_INK} strokeWidth="2.5" strokeDasharray="6 3" />
            </svg>
            {t(lang, "sgKeyGap")}
          </span>
          <span className="lg">
            <svg width="8" height="14" aria-hidden="true">
              <line x1="4" x2="4" y1="1" y2="13" stroke="#e8edf2" strokeOpacity=".55" strokeDasharray="1 2" />
            </svg>
            {t(lang, "sgKeyGuide")}
          </span>
          <span className="lg">
            <svg width="16" height="12" aria-hidden="true">
              <rect width="16" height="12" fill="#c9d1d9" />
              <rect width="16" height="12" fill="url(#hatchDark)" />
            </svg>
            {t(lang, "trFewShort")}
          </span>
        </>
      )}
      {kind === "tropes" && (
        <>
          {MODES.map((m) => (
            <span key={m} className="lg">
              <svg width="12" height="12" aria-hidden="true">
                <rect width="12" height="12" fill={MODE_INK[m]} />
              </svg>
              {label(lang, "mode", m)}
            </span>
          ))}
          <span className="lg">
            <svg width="16" height="12" aria-hidden="true">
              <rect width="16" height="12" fill="#a9b4bf" />
              <rect width="16" height="12" fill="url(#hatchDark)" />
            </svg>
            {t(lang, "trFewShort")}
          </span>
          <span className="lg">
            <svg width="8" height="14" aria-hidden="true">
              <line x1="4" x2="4" y1="1" y2="13" stroke="#b3bfcb" strokeWidth="1" />
            </svg>
            {t(lang, "trFirstKey")}
          </span>
        </>
      )}
      {kind === "events" && (
        <>
          {map && (
            <>
              <span className="lg">
                <svg width="8" height="14" aria-hidden="true">
                  <line x1="4" x2="4" y1="1" y2="13" stroke="#e8edf2" strokeWidth="2" />
                </svg>
                {t(lang, "evKeyEvent")}
              </span>
              <span className="lg">
                {dot(2.6, { fill: "#e8edf2" })}
                {t(lang, "evBefore")}
              </span>
              <span className="lg">
                {dot(2.6, { fill: "#8d9aa8" })}
                {t(lang, "evAfter")}
              </span>
              <span className="lg">
                <svg width="30" height="12" aria-hidden="true">
                  <circle cx="6" cy="6" r="4.6" fill="none" stroke="#b3bfcb" strokeWidth="1.4" />
                  <line x1="11" x2="29" y1="10" y2="10" stroke="#8d9aa8" strokeDasharray="2 2" />
                </svg>
                {t(lang, "evKeyEarliest")}
              </span>
              <span className="lg">
                <svg width="10" height="10" aria-hidden="true">
                  <path d="M5 1.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#e8edf2" />
                </svg>
                {t(lang, "evNamed")}
              </span>
              <span className="lg">
                {dot(4, { fill: "#121a23", stroke: "#e8edf2", strokeDasharray: "1.6 1.2" })}
                {t(lang, "prov")}
              </span>
            </>
          )}
          <span className="lg">
            <span className="ev-key thin n" aria-hidden="true">
              12%
            </span>
            {t(lang, "thin")}
          </span>
          <span className="lg">
            <span className="ev-key cutv n" aria-hidden="true">
              12%
            </span>
            {t(lang, "cut")}
          </span>
        </>
      )}
      {kind === "lineage" && (
        <>
          {map && (
            <span className="lg">
              {dot(5, { fill: "#ece3d0" })}
              {t(lang, "lnCurrent")}
            </span>
          )}
          <span className="lg">
            {dot(4, { fill: "#121a23", stroke: "#e8edf2", strokeDasharray: "1.6 1.2" })}
            {t(lang, "prov")}
          </span>
        </>
      )}
      {kind === "stance" && (
        <>
          <span className="lg">
            <svg width="60" height="12" aria-hidden="true">
              {STANCE_INK.map((c, i) => (
                <rect key={c} x={i * 12} y="0" width="12" height="12" fill={c} />
              ))}
            </svg>
            {t(lang, "stanceKey")}
          </span>
          {few && (
            <span className="lg">
              <svg width="16" height="12" aria-hidden="true">
                <rect x="0" y="0" width="16" height="12" fill={STANCE_INK[2]} />
                <rect x="0" y="0" width="16" height="12" fill="url(#hatchDark)" />
              </svg>
              {t(lang, "fewKey")}
            </span>
          )}
          <span className="lg">
            <svg width="16" height="12" aria-hidden="true">
              <rect x=".5" y=".5" width="15" height="11" fill="none" stroke="#8d9aa8" strokeDasharray="2 2" />
            </svg>
            {t(lang, "noWorksKey")}
          </span>
        </>
      )}
      {kind === "timeline" && levels && (
        <>
          <span className="lg">
            {dot(5.2, { fill: "#b3bfcb", stroke: "#e8edf2", strokeWidth: 0.9 })}
            {label(lang, "level", "core")}
          </span>
          <span className="lg">
            {dot(3.5, { fill: "#b3bfcb" })}
            {label(lang, "level", "relevant")}
          </span>
          <span className="lg">
            {dot(2.3, { fill: "#b3bfcb" })}
            {label(lang, "level", "context")}
          </span>
        </>
      )}
      {(kind === "timeline" || kind === "catalog" || kind === "other") && (
        <span className="lg">
          {dot(4, { fill: "#121a23", stroke: "#e8edf2", strokeDasharray: "1.6 1.2" })}
          {t(lang, "prov")}
        </span>
      )}
      {kind === "timeline" && arcs && (
        <span className="lg">
          <svg width="24" height="12" aria-hidden="true">
            <path d="M2 11q10 -12 20 0" fill="none" stroke="#ece3d0" strokeWidth="1.6" />
          </svg>
          {t(lang, "arcKey")}
        </span>
      )}
      {windows && (
        <span className="lg">
          <svg width="16" height="11" aria-hidden="true">
            <rect x=".5" y=".5" width="15" height="10" fill="url(#hatch)" stroke="#b3bfcb" />
          </svg>
          {t(lang, "thin")}
        </span>
      )}
      {cutMark && (
        <span className="lg">
          <svg width="8" height="14" aria-hidden="true">
            <line x1="4" x2="4" y1="1" y2="13" stroke="#e8edf2" strokeWidth="1.5" strokeDasharray="1 3" strokeLinecap="round" />
          </svg>
          {t(lang, "cut")}
        </span>
      )}
      {kind === "river" && (
        <>
          <span className="lg">
            <svg width="22" height="12" aria-hidden="true">
              <rect x="0" y="2" width="22" height="8" fill="#c9d1d9" fillOpacity=".3" />
              <line x1="0" x2="22" y1="6" y2="6" stroke="#c9d1d9" strokeWidth="2.5" />
            </svg>
            {t(lang, "interval")}
          </span>
          <span className="lg">
            <svg width="26" height="12" aria-hidden="true">
              <path d="M6 1l5 5-5 5-5-5Z" fill="#e8edf2" />
              <path d="M20 1l5 5-5 5-5-5Z" fill="#121a23" stroke="#e8edf2" strokeWidth="1.2" />
            </svg>
            {t(lang, "peakKey")}
          </span>
        </>
      )}
      {/* The timeline and the catalog have no robustness mark; the theme river and the other charts do. */}
      {(kind === "river" || kind === "stance" || kind === "other") && (
        <span className="lg">
          <b className="nr">≈</b>
          {t(lang, "notRobust")}
        </span>
      )}
      {children && (
        <>
          <span className="sp" />
          {children}
        </>
      )}
    </footer>
  );
}

/** The patterns the marks share, defined once for the page. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#ece3d0" strokeWidth="1.3" strokeOpacity=".75" />
        </pattern>
        {/* The same hatch in the ground's ink, for marks on the light stance cells. */}
        <pattern id="hatchDark" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#121a23" strokeWidth="1.6" strokeOpacity=".55" />
        </pattern>
      </defs>
    </svg>
  );
}
