// The components of docs/visual-system.md, "Components", that the screens share.

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import type { AppWork } from "../data/app-data.ts";
import { displayTitle, isOriginalTitle, STANCE_INK, STANCE_TINT } from "../data/store.ts";
import { isRtl, usesSystemSans } from "../data/lang.ts";
import { label, localize, signed, STANCE_MEANING, t, untranslated, type Lang, type LocalizedText } from "../i18n.ts";
import { useApp } from "../state/app-state.tsx";
import { tipText } from "./Tooltip.tsx";

/** Content text in the reader's language; on the Portuguese page, English with a mark until translated. */
export function Loc({ text, lang }: { text: LocalizedText; lang: Lang }) {
  return (
    <>
      {localize(text, lang)}
      {untranslated(text, lang) && <Untranslated lang={lang} />}
    </>
  );
}

/** A label on a plain span is not read, so the mark says what it means in a visually hidden text. */
export function Untranslated({ lang }: { lang: Lang }) {
  return (
    <span className="untr" data-tip={t(lang, "untr")}>
      <span aria-hidden="true">EN</span>
      <span className="vh"> ({t(lang, "untr")})</span>
    </span>
  );
}

/** A title or a name in its own script: its language, its direction, the system font. */
export function Orig({ text, lang }: { text: string; lang?: string }) {
  return (
    <bdi lang={lang} dir={isRtl(text) ? "rtl" : undefined} className={usesSystemSans(text) ? "xs" : undefined}>
      {text}
    </bdi>
  );
}

/**
 * A work's title as the reader's language shows it. Without an English or a Brazilian title it is
 * the original, which then carries its language and direction.
 */
export function WorkTitle({ work, lang }: { work: AppWork; lang: Lang }) {
  const title = displayTitle(work, lang);
  return isOriginalTitle(work, title) && work.titleLang ? <Orig text={title} lang={work.titleLang} /> : <>{title}</>;
}

/** `decorative`: the title stands beside the cover, so a screen reader is not told it twice. */
export function Cover({ work, width, height, lang, big = false, decorative = false }: { work: AppWork; width: number; height: number; lang: Lang; big?: boolean; decorative?: boolean }) {
  const title = displayTitle(work, lang);
  if (work.cover)
    return <img className="cv" src={work.cover.src} width={width} height={height} alt={decorative ? "" : `${t(lang, "cover")}: ${title}`} loading={big ? undefined : "lazy"} />;
  const mini = width < 40;
  return (
    <div
      className={`cv ph${mini ? " mini" : ""}${big ? " big" : ""}`}
      style={{ width, height }}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${title} · ${t(lang, "noCover")}`}
      aria-hidden={decorative || undefined}
    >
      {mini ? <span>{[...title][0]}</span> : <WorkTitle work={work} lang={lang} />}
    </div>
  );
}

/** A panel section: a bold uppercase title under a thin rule; on the phone it folds. */
export function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  const { phone } = useApp();
  if (phone)
    return (
      <details className="ps" open id={id}>
        <summary>
          <h2>{title}</h2>
        </summary>
        {children}
      </details>
    );
  return (
    <section className="ps" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Three lines and "Read more" where the text runs longer, or where it hides more below it. */
export function Folded({ children, className = "tx", more, lang }: { children: ReactNode; className?: string; more?: ReactNode; lang: Lang }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  useLayoutEffect(() => {
    const p = ref.current;
    if (p && !open) setLong(p.scrollHeight > p.clientHeight + 1);
  }, [children, open]);
  return (
    <>
      <p ref={ref} className={`${className}${open ? "" : " cl"}`}>
        {children}
      </p>
      {open && more}
      {(long || more || open) && (
        <button type="button" className="more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {t(lang, open ? "less" : "more")}
        </button>
      )}
    </>
  );
}

/**
 * A text that tells the ending: hidden behind "Show" unless the reader shows all spoilers. "Show"
 * gives the focus to the text it reveals, so it is read and the focus is not lost.
 */
export function Spoiler({ children, lang }: { children: ReactNode; lang: Lang }) {
  const { spoilers } = useApp();
  const [shown, setShown] = useState(false);
  const revealed = useRef<HTMLDivElement>(null);
  const asked = useRef(false);
  useLayoutEffect(() => {
    if (shown && asked.current) {
      asked.current = false;
      revealed.current?.focus({ preventScroll: true });
    }
  }, [shown]);
  if (spoilers) return <>{children}</>;
  if (shown)
    return (
      <div ref={revealed} tabIndex={-1} className="sp-open">
        {children}
      </div>
    );
  return (
    <div className="st-h hatch">
      <button
        type="button"
        className="pill sm"
        onClick={() => {
          asked.current = true;
          setShown(true);
        }}
      >
        {t(lang, "show")}
      </button>
      <span className="spn">{t(lang, "spoilerNote")}</span>
    </div>
  );
}

const AXIS_NAME = { society: "societyAx", novum: "novumAx", horizon: "horizonAx" } as const;
const AXIS_SUB = { society: "societySub", novum: "novumSub", horizon: "horizonSub" } as const;

/** Five cells: the work's value in its full ink with its number, the others tinted; the ends named. */
export function StanceScale({ axis, value, lang, hidden = false, onShow, children }: {
  axis: "society" | "novum" | "horizon";
  value: number;
  lang: Lang;
  hidden?: boolean;
  onShow?: () => void;
  children?: ReactNode;
}) {
  const name = t(lang, AXIS_NAME[axis]);
  const meaning = STANCE_MEANING[axis][value + 2]?.[lang];
  return (
    <div className={`ax${hidden ? " sp" : ""}`}>
      <div className="axn">
        {name}
        <small>{t(lang, AXIS_SUB[axis])}</small>
      </div>
      <div className="cellwrap">
        <div className="cells" role="img" aria-label={hidden ? `${name}: ${t(lang, "hiddenOne")}` : meaning ? `${name}: ${signed(value)}, ${meaning}` : name}>
          {[-2, -1, 0, 1, 2].map((v) => (
            <i key={v} data-tip={tipText(`${name} ${signed(v)}`, STANCE_MEANING[axis][v + 2]![lang])} style={{ background: v === value ? STANCE_INK[v + 2] : STANCE_TINT[v + 2] }}>
              {v === value ? signed(v) : ""}
            </i>
          ))}
        </div>
        {hidden && (
          <button type="button" className="pill sm rv" onClick={onShow}>
            {t(lang, "show")}
          </button>
        )}
      </div>
      <div className="ends">
        <span>{label(lang, "stanceEnd", `${axis}0`)}</span>
        <span>{label(lang, "stanceEnd", `${axis}1`)}</span>
      </div>
      {children}
    </div>
  );
}

/** A work's stance on one axis as a small cell in its ink; a hidden horizon is hatched, an unknown ending a question mark. */
export function StanceValue({ v, hidden, unknown, lang }: { v: number; hidden?: boolean; unknown?: boolean; lang: Lang }) {
  if (hidden)
    return (
      <span className="stv hatch" role="img" aria-label={t(lang, "hiddenOne")}>
        ·
      </span>
    );
  if (unknown)
    return (
      <span className="stv unk" role="img" data-tip={t(lang, "unknownEnd")} aria-label={t(lang, "unknownEnding")}>
        ?
      </span>
    );
  return (
    <span className="stv n" style={{ background: STANCE_INK[v + 2] }}>
      {signed(v)}
    </span>
  );
}

/** Three small squares in the accent: a question's weight or a relevance score. */
export function Weights({ value, tip, aria }: { value: number; tip?: string; aria: string }) {
  return (
    <span className="wt3" role="img" aria-label={aria} data-tip={tip}>
      {[1, 2, 3].map((k) => (
        <i key={k} className={k <= value ? "on" : undefined} />
      ))}
    </span>
  );
}

/** A relation's strength, three bars. */
export function Strength({ value, lang }: { value: number; lang: Lang }) {
  const name = t(lang, "strength");
  return (
    <span className="str" role="img" aria-label={`${name} ${value}/3`} data-tip={tipText(name.charAt(0).toUpperCase() + name.slice(1), t(lang, "of3", value))}>
      {[1, 2, 3].map((k) => (
        <i key={k} className={k <= value ? "on" : undefined} />
      ))}
    </span>
  );
}

/** Symbols the fonts lack, drawn so they look the same everywhere. */
export function Glyph({ name, size = 12 }: { name: "both" | "diamond" | "caret" | "up" | "down" | "right"; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 12 12", "aria-hidden": true as const, style: { display: "inline-block", verticalAlign: "middle" } };
  if (name === "right")
    return (
      <svg {...common}>
        <path d="M1.5 6H10M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  if (name === "up" || name === "down")
    return (
      <svg {...common}>
        <path d={name === "up" ? "M6 10.5V2M2.5 5.5 6 2l3.5 3.5" : "M6 1.5V10M2.5 6.5 6 10l3.5-3.5"} fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  if (name === "both")
    return (
      <svg {...common} width={size * 1.6} viewBox="0 0 20 12">
        <path d="M1 6h18M5 2 1 6l4 4M15 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  if (name === "diamond")
    return (
      <svg {...common}>
        <path d="M6 0.8 11.2 6 6 11.2 0.8 6Z" fill="currentColor" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** The mark of provisional relevance (works since 2022): a hollow dashed dot, as on the timeline. */
export function ProvMark({ lang }: { lang: Lang }) {
  return (
    <svg className="provm" width="12" height="12" role="img" aria-label={t(lang, "prov")} data-tip={t(lang, "prov")}>
      <circle cx="6" cy="6" r="4.2" fill="#121a23" stroke="#e8edf2" strokeDasharray="1.6 1.2" />
    </svg>
  );
}

/** A dot for a level, as the timeline draws works. */
export function LevelDot({ level, ink }: { level: string; ink: string }) {
  const r = level === "core" ? 6 : level === "relevant" ? 4.5 : 3.2;
  return (
    <svg width="14" height="14" aria-hidden="true">
      <circle cx="7" cy="7" r={r} fill={ink} stroke={level === "core" ? "#e8edf2" : "none"} strokeWidth=".9" />
    </svg>
  );
}
