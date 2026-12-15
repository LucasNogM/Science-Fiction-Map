// The stance gaps (docs/interface.md, "Gaps"): every theme's works on each axis, split by sign
// (below 0, at 0, above 0), against all the works, whose bar stands on top and whose splits run down
// each column as dotted guides; the themes in their groups, one family at a time (the novum codes or
// the questions). A stance gap, a sign that chance would give the theme in 3 works or more and that
// it takes in 1 or none, is outlined where all the works would put the sign. A bar of fewer than 3
// works is hatched. Everything over the works that pass the filters. The horizon tells endings, so
// its column stays covered while the spoilers are hidden, as on the stance screen. Its data table
// lists every count, the keyboard's way to the works; in one column, one axis at a time.

import { useLayoutEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactElement } from "react";

import { tipText } from "../../components/Tooltip.tsx";
import type { WorkListOpen } from "../../components/WorkList.tsx";
import type { AppWork } from "../../data/app-data.ts";
import type { Axis } from "../../data/app-metrics.ts";
import { stanceSignsOf, themesOf, type Signs, type StanceGap } from "../../data/live.ts";
import { DATA, GROUP_INK, STANCE_GAP_INK, STANCE_INK } from "../../data/store.ts";
import { formatNumber, label, localize, t, type Lang } from "../../i18n.ts";
import { useApp } from "../../state/app-state.tsx";
import { useScreenWidth } from "../river/River.tsx";
import { r1 } from "../timeline/geometry.ts";

type OpenList = (l: WorkListOpen & { axis?: Axis }) => void;
type Family = "novum" | "question";

const AXES = ["society", "novum", "horizon"] as const;
const AXIS_NAME = { society: "societyAx", novum: "novumAx", horizon: "horizonAx" } as const;
/** The three signs in the stance inks of the work panel: its −2, its 0 and its +2. */
export const SIGN_INK = [STANCE_INK[0]!, STANCE_INK[2]!, STANCE_INK[4]!];
const GAP_INK = STANCE_GAP_INK;

const name = (c: string, lang: Lang) => localize(DATA.codes[c]?.label ?? { en: c }, lang);
const nWorks = (n: number, lang: Lang) => (n === 1 ? t(lang, "oneWork") : t(lang, "nWorks", formatNumber(n, lang)));
const pct = (v: number, lang: Lang) => `${formatNumber(Math.round(v * 100), lang)}%`;
const total = (s: Signs) => s[0] + s[1] + s[2];

/** A sign on an axis in words: "below 0 (Dystopia)", "0, neither side". */
export function signLabel(axis: Axis, sign: -1 | 0 | 1, lang: Lang) {
  if (sign === 0) return t(lang, "gpSign0");
  return t(lang, sign < 0 ? "gpSignNeg" : "gpSignPos", label(lang, "stanceEnd", `${axis}${sign < 0 ? 0 : 1}`));
}

/** The works with a theme that take a sign on an axis, the unknown endings left out, as the metrics count them. */
export const worksOfSign = (works: AppWork[], code: string, axis: Axis, sign: -1 | 0 | 1) =>
  works.filter((w) => themesOf(w).has(code) && !(axis === "horizon" && w.stance.horizonUnknown) && Math.sign(w.stance[axis]) === sign);

/** The groups of a family with their codes, in the codebook's order. */
const groupsOf = (family: Family) =>
  DATA.groups.filter((g) => g.family === family).map((g) => ({ g, codes: Object.keys(DATA.codes).filter((c) => DATA.codes[c]!.group === g.id) })).filter((x) => x.codes.length);

const gapKey = (code: string, axis: Axis, sign: number) => `${code}|${axis}|${sign}`;

export function StanceSigns({ gaps, onPick, column, lang }: { gaps: StanceGap[]; onPick: OpenList; column: boolean; lang: Lang }) {
  const { passing, phone, spoilers, setSpoilers } = useApp();
  const [family, setFamily] = useState<Family>("novum");
  const [one, setOne] = useState<Axis>("society");
  const [table, setTable] = useState(false);
  const signs = useMemo(() => stanceSignsOf(passing), [passing]);
  const gapOf = useMemo(() => new Map(gaps.map((g) => [gapKey(g.code, g.axis, g.sign), g])), [gaps]);
  const groups = useMemo(() => groupsOf(family), [family]);
  // The gaps shown: those of the horizon wait with it for the spoilers, so that their number tells no ending.
  const inFamily = gaps.filter((g) => DATA.codes[g.code]?.family === family && (spoilers || g.axis !== "horizon")).length;
  const axes: readonly Axis[] = useMemo(() => (column ? [one] : AXES), [column, one]);
  const head = (
    <>
      <div className="gp-tools">
        <div className="ctl" role="group" aria-label={t(lang, "gpFamT")}>
          <span className="ctl-l" aria-hidden="true">
            {t(lang, "gpFamT")}
          </span>
          <div className="seg">
            {(["novum", "question"] as const).map((f) => (
              <button key={f} type="button" aria-pressed={family === f} onClick={() => setFamily(f)}>
                {t(lang, f === "novum" ? "gpFamNovum" : "gpFamQuestion")}
              </button>
            ))}
          </div>
        </div>
        {column && !table && (
          <label className="st-pick">
            <span className="ctl-l">{t(lang, "axisL")}</span>
            <select className="fselect" value={one} onChange={(e) => setOne(e.target.value as Axis)}>
              {AXES.map((a) => (
                <option key={a} value={a}>
                  {t(lang, AXIS_NAME[a])}
                </option>
              ))}
            </select>
          </label>
        )}
        <button type="button" className="pill" onClick={() => setTable(!table)}>
          {t(lang, table ? "chartView" : "dataTable")}
        </button>
      </div>
      <h2 className="gp-famhead">
        {t(lang, family === "novum" ? "gpFamNovum" : "gpFamQuestion")}
        <span>{t(lang, family === "novum" ? "gpFamNovumSub" : "gpFamQuestionSub")}</span>
        <span>{inFamily === 0 ? t(lang, "gpGapsNone") : inFamily === 1 ? t(lang, "gpGapsOne") : t(lang, "gpGapsN", formatNumber(inFamily, lang))}</span>
      </h2>
    </>
  );
  const pick = (code: string, axis: Axis, sign: -1 | 0 | 1, x: number, y: number) => {
    const works = worksOfSign(passing, code, axis, sign);
    if (!works.length) return;
    onPick({ title: name(code, lang), sub: `${t(lang, AXIS_NAME[axis])} · ${signLabel(axis, sign, lang)} · ${nWorks(works.length, lang)}`, works, x, y, axis });
  };
  return (
    <>
      {head}
      {table ? (
        <SignTable groups={groups} signs={signs} gapOf={gapOf} spoilers={spoilers} pick={pick} lang={lang} />
      ) : (
        <SignChart groups={groups} family={family} axes={axes} signs={signs} gapOf={gapOf} spoilers={spoilers} showSpoilers={() => setSpoilers(true)} phone={phone} pick={pick} lang={lang} />
      )}
    </>
  );
}

type Pick = (code: string, axis: Axis, sign: -1 | 0 | 1, x: number, y: number) => void;
type Groups = ReturnType<typeof groupsOf>;
type SignData = ReturnType<typeof stanceSignsOf>;

function SignChart({ groups, family, axes, signs, gapOf, spoilers, showSpoilers, phone, pick, lang }: {
  groups: Groups;
  family: Family;
  axes: readonly Axis[];
  signs: SignData;
  gapOf: Map<string, StanceGap>;
  spoilers: boolean;
  showSpoilers: () => void;
  phone: boolean;
  pick: Pick;
  lang: Lang;
}) {
  const sw = useScreenWidth();
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setRoom(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const W = Math.max(300, Math.min(room || sw - (phone ? 32 : 96), 1840));
  // In one column the name stands over its bar, which then takes the whole width.
  const stacked = axes.length === 1;
  const nameW = stacked ? 0 : W < 1400 ? 250 : 300;
  const nW = stacked ? 0 : 36;
  const gap = 36;
  const lead = stacked ? 18 : nameW + nW + 16;
  const ax0 = (i: number) => lead + i * (axW + gap);
  const axW = Math.floor((W - lead - gap * (axes.length - 1)) / axes.length);
  const rowH = stacked ? 34 : 16;
  const barH = stacked ? 12 : 10;
  const groupH = 26;
  const covered = (axis: Axis) => axis === "horizon" && !spoilers;

  const { parts, guides, H } = useMemo(() => {
    const parts: ReactElement[] = [];
    // The heads: each axis, its two ends in the inks of their signs.
    axes.forEach((axis, i) => {
      const x = ax0(i);
      parts.push(
        <g key={`h${axis}`}>
          <text x={r1(x + axW / 2)} y={13} className="t13 i1" fontWeight={700} textAnchor="middle">
            {t(lang, AXIS_NAME[axis])}
          </text>
          <text x={x} y={30} className="t12" fill={SIGN_INK[0]}>
            {label(lang, "stanceEnd", `${axis}0`)}
          </text>
          <text x={x + axW} y={30} className="t12" fill={SIGN_INK[2]} textAnchor="end">
            {label(lang, "stanceEnd", `${axis}1`)}
          </text>
        </g>,
      );
    });
    // All the works, the bar every theme is read against.
    let y = 40;
    parts.push(
      <text key="all" x={0} y={y + 10} className="t13 i2" fontWeight={700}>
        {t(lang, "gpAllWorks")}
      </text>,
    );
    // In one column the name stands over the bar here too.
    if (stacked) y += 16;
    axes.forEach((axis, i) => {
      if (covered(axis)) return;
      const all = signs.all[axis];
      const tot = total(all) || 1;
      let x = ax0(i);
      all.forEach((v, k) => {
        const w = (v / tot) * axW;
        if (w > 0) parts.push(<rect key={`a${axis}${k}`} x={r1(x)} y={y} width={r1(Math.max(0, w - 1))} height={barH + 3} fill={SIGN_INK[k]} />);
        x += w;
      });
    });
    y += barH + 13;
    const bodyTop = y;
    for (const { g, codes } of groups) {
      y += 6;
      parts.push(
        <g key={`g${g.id}`}>
          <rect x={0} y={y + 5} width={10} height={10} fill={family === "novum" ? GROUP_INK[g.id] : "#8d9aa8"} />
          <text x={18} y={y + 14} className="t12 i2 gp-gh">
            {localize(g.label, lang)}
          </text>
          <line x1={0} x2={W} y1={y + groupH - 4} y2={y + groupH - 4} stroke="rgba(232,237,242,.12)" />
        </g>,
      );
      y += groupH;
      for (const code of codes) {
        const own = signs.themes.get(code);
        const n = own ? total(own.society) : 0;
        parts.push(
          stacked ? (
            <text key={`n${code}`} x={18} y={y + 13} className="t13 i1">
              {name(code, lang)} <tspan className="n i3">{formatNumber(n, lang)}</tspan>
            </text>
          ) : (
            <g key={`n${code}`}>
              <text x={18} y={y + rowH - 4} className="t13 i1">
                {name(code, lang)}
              </text>
              <text x={nameW + nW} y={y + rowH - 4} className="t13 n i3" textAnchor="end">
                {formatNumber(n, lang)}
              </text>
            </g>
          ),
        );
        axes.forEach((axis, i) => {
          if (covered(axis)) return;
          const s: Signs = own?.[axis] ?? [0, 0, 0];
          const tot = total(s);
          const all = signs.all[axis];
          const allTot = total(all) || 1;
          const by = stacked ? y + 18 : y + (rowH - barH) / 2;
          const gapsHere = ([-1, 0, 1] as const).map((sg) => gapOf.get(gapKey(code, axis, sg)));
          const tip = tipText(
            `${name(code, lang)} · ${t(lang, AXIS_NAME[axis])}`,
            ...([-1, 0, 1] as const).map((sg, k) => `${signLabel(axis, sg, lang)}: ${nWorks(s[k]!, lang)}${tot ? ` (${pct(s[k]! / tot, lang)})` : ""}`),
            `${t(lang, "gpAllWorks")}: ${all.map((v) => pct(v / allTot, lang)).join(" · ")}`,
            ...gapsHere.map((gp) => gp && t(lang, "gpStanceGapTip", formatNumber(gp.expected, lang, 1), formatNumber(gp.observed, lang))),
            tot < 3 && t(lang, "trFewShort"),
            t(lang, "gpBarClick"),
          );
          const seg: ReactElement[] = [];
          let x = ax0(i);
          s.forEach((v, k) => {
            const w = tot ? (v / tot) * axW : 0;
            if (w > 0) seg.push(<rect key={k} data-s={k} x={r1(x)} y={r1(by)} width={r1(Math.max(0, w - 1))} height={barH} fill={SIGN_INK[k]} fillOpacity={0.9} />);
            x += w;
          });
          // Too few works to read the bar: the one mark for it, a hatch.
          if (tot > 0 && tot < 3) seg.push(<rect key="few" x={ax0(i)} y={r1(by)} width={axW} height={barH} fill="url(#hatchDark)" pointerEvents="none" />);
          // A gap: the sign that chance would bring, outlined where all the works put it.
          gapsHere.forEach((gp, k) => {
            if (!gp) return;
            const gx = ax0(i) + (all.slice(0, k).reduce((a, b) => a + b, 0) / allTot) * axW;
            // Over a halo of the ground, so that the dashes show on the orange, the grey and the blue alike.
            const box = { x: r1(gx + 1), y: r1(by - 2), width: r1(Math.max(4, (all[k]! / allTot) * axW - 2)), height: barH + 4 };
            seg.push(
              <g key={`gap${k}`} data-s={k}>
                <rect {...box} fill="none" stroke="#121a23" strokeWidth={4.5} />
                <rect {...box} fill="none" stroke={GAP_INK} strokeWidth={2.5} strokeDasharray="6 3" />
              </g>,
            );
          });
          // The whole row of the column answers the pointer, even where the bar is short.
          parts.push(
            <g key={`b${code}${axis}`} data-tip={tip} data-code={code} data-axis={axis} style={{ cursor: "pointer" }}>
              <rect x={ax0(i)} y={stacked ? by - 3 : y} width={axW} height={stacked ? barH + 6 : rowH} fill="rgba(0,0,0,0)" />
              {seg}
            </g>,
          );
        });
        y += rowH;
      }
    }
    // All the works' splits carried down each column, over the bars.
    const guides: ReactElement[] = [];
    axes.forEach((axis, i) => {
      if (covered(axis)) return;
      const all = signs.all[axis];
      const tot = total(all) || 1;
      let acc = 0;
      for (let k = 0; k < 2; k++) {
        acc += all[k]!;
        const x = r1(ax0(i) + (acc / tot) * axW - 0.5);
        guides.push(<line key={`gd${axis}${k}`} x1={x} x2={x} y1={bodyTop - 8} y2={y} stroke="#e8edf2" strokeOpacity={0.55} strokeDasharray="1 2" pointerEvents="none" />);
      }
    });
    return { parts, guides, H: y + 4, bodyTop };
    // The layout follows its inputs; ax0 and covered read them.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups, family, axes, signs, gapOf, spoilers, W, nameW, axW, rowH, barH, stacked, lang]);

  const onClick = (e: ReactMouseEvent<SVGSVGElement>) => {
    const target = e.target as Element;
    const bar = target.closest("[data-code]");
    if (!bar) return;
    const code = bar.getAttribute("data-code")!;
    const axis = bar.getAttribute("data-axis") as Axis;
    const s = target.closest("[data-s]")?.getAttribute("data-s");
    // A click beside the bar lists the works of the sign the theme takes most.
    const own = signs.themes.get(code)?.[axis] ?? [0, 0, 0];
    const k = s !== null && s !== undefined ? Number(s) : own.indexOf(Math.max(...own));
    pick(code, axis, (k - 1) as -1 | 0 | 1, e.clientX, e.clientY);
  };
  const hz = axes.indexOf("horizon");
  return (
    <div className="gp-signs" ref={box}>
      <svg width={W} height={H} role="img" aria-label={t(lang, "gpSignsL")} onClick={onClick}>
        {parts}
        {guides}
      </svg>
      {hz >= 0 && covered("horizon") && (
        <div className="st-cover hatch gp-cover" style={{ left: ax0(hz), top: 36, width: axW, height: H - 36 }}>
          <p>{t(lang, "horizonHidden")}</p>
          <button type="button" className="pill" onClick={showSpoilers}>
            {t(lang, "showSpoilers")}
          </button>
        </div>
      )}
    </div>
  );
}

/** Every count of the chart, each listing its works: the keyboard's way to them; the gaps marked. */
function SignTable({ groups, signs, gapOf, spoilers, pick, lang }: { groups: Groups; signs: SignData; gapOf: Map<string, StanceGap>; spoilers: boolean; pick: Pick; lang: Lang }) {
  // Eleven columns run past a phone: the table scrolls sideways in a region of its own, not the page.
  return (
    <div className="gp-tscroll" role="region" tabIndex={0} aria-label={t(lang, "gpSignsTable")}>
      <table className="dtab gp-table gp-signt">
        <caption className="vh">{t(lang, "gpSignsTable")}</caption>
        <thead>
          <tr>
            <th scope="col" rowSpan={2}>
              {t(lang, "themeCol")}
            </th>
            <th scope="col" rowSpan={2}>
              {t(lang, "worksTab")}
            </th>
            {AXES.map((axis) => (
              <th key={axis} scope="colgroup" colSpan={3}>
                {t(lang, AXIS_NAME[axis])}
              </th>
            ))}
          </tr>
          <tr>
            {AXES.flatMap((axis) =>
              ([-1, 0, 1] as const).map((sg) => (
                <th key={`${axis}${sg}`} scope="col" className="n">
                  {sg < 0 ? "−" : sg > 0 ? "+" : "0"}
                  <span className="vh"> {signLabel(axis, sg, lang)}</span>
                </th>
              )),
            )}
          </tr>
        </thead>
        {groups.map(({ g, codes }) => (
          <tbody key={g.id}>
            <tr className="gp-grow">
              <th scope="rowgroup" colSpan={11}>
                {localize(g.label, lang)}
              </th>
            </tr>
            {codes.map((code) => {
              const own = signs.themes.get(code);
              return (
                <tr key={code}>
                  <th scope="row">{name(code, lang)}</th>
                  <td className="n">{formatNumber(own ? total(own.society) : 0, lang)}</td>
                  {AXES.flatMap((axis) =>
                    ([-1, 0, 1] as const).map((sg, k) => {
                      const v = own?.[axis][k] ?? 0;
                      const gp = gapOf.get(gapKey(code, axis, sg));
                      const hidden = axis === "horizon" && !spoilers;
                      return (
                        <td key={`${axis}${sg}`} className={`n${gp && !hidden ? " gp-gapc" : ""}`}>
                          {hidden ? (
                            <>
                              <span className="stv hatch" aria-hidden="true">
                                ·
                              </span>
                              <span className="vh">{t(lang, "spoilerNote")}</span>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="lnk n"
                              disabled={!v}
                              aria-label={`${name(code, lang)}, ${t(lang, AXIS_NAME[axis])}, ${signLabel(axis, sg, lang)}: ${nWorks(v, lang)}${gp ? `, ${t(lang, "gpStanceGapTip", formatNumber(gp.expected, lang, 1), formatNumber(gp.observed, lang))}` : ""}`}
                              onClick={(e) => {
                                const r = e.currentTarget.getBoundingClientRect();
                                pick(code, axis, sg, r.right, r.top);
                              }}
                            >
                              {formatNumber(v, lang)}
                            </button>
                          )}
                        </td>
                      );
                    }),
                  )}
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </div>
  );
}
