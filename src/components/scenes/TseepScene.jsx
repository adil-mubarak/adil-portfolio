import React from "react";
import { seg, easeOut, easeInOut, typed, lerp } from "../../anim/helpers";
import { Layer, Panel, Txt } from "./kit";

export const tseepDuration = 14200;
export const tseepPhases = [
  { label: "Invite", at: 0, note: "An organization shares an entry link. The token is encrypted, and one-time codes are rate-limited per IP." },
  { label: "Assess", at: 3100, note: "The candidate answers multiple-choice questions, one at a time." },
  { label: "Score", at: 6500, note: "Answers roll up into a score for each area of ability." },
  { label: "Compare", at: 9100, note: "For an organization, many candidates are consolidated into one weighted view." },
  { label: "Report", at: 11300, note: "A PDF report is generated and one credit is deducted from the organization's balance." },
];

const AXES = ["Logic", "Reasoning", "Memory", "Problem solving", "Language"];
const CX = 260;
const CY = 238;
const R = 112;
const pt = (i, k) => {
  const a = ((-90 + (360 / AXES.length) * i) * Math.PI) / 180;
  return [CX + Math.cos(a) * R * k, CY + Math.sin(a) * R * k];
};
const ptAt = (cx, cy, r, i, k) => {
  const a = ((-90 + (360 / AXES.length) * i) * Math.PI) / 180;
  return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k];
};
const polyAt = (cx, cy, r, vals, p = 1) => vals.map((v, i) => ptAt(cx, cy, r, i, v * p).map((n) => n.toFixed(1)).join(",")).join(" ");
const poly = (vals, p = 1) => polyAt(CX, CY, R, vals, p);
const ME = [0.72, 0.92, 0.58, 0.8, 0.66];
const OTHERS = [
  [0.55, 0.7, 0.8, 0.6, 0.72],
  [0.82, 0.64, 0.5, 0.72, 0.58],
  [0.6, 0.78, 0.66, 0.9, 0.5],
];
const WEIGHTS = [1, 1.5, 1, 1.25, 1]; // Reasoning and Problem solving count more in the consolidated view
const CONSOLIDATED = ME.map((v, i) => {
  const all = [v, ...OTHERS.map((o) => o[i])];
  const w = WEIGHTS[i];
  return Math.min(0.98, (all.reduce((a, b) => a + b, 0) / all.length) * (0.9 + 0.1 * w));
});
const OPTIONS = [["A", "28"], ["B", "30"], ["C", "32"], ["D", "36"]];

function Radar({ labelOp = 1, hotIndex = -1 }) {
  return (
    <g>
      {[0.25, 0.5, 0.75, 1].map((k) => <polygon key={k} points={poly(AXES.map(() => k))} fill="none" className="sl" strokeWidth="1" />)}
      {AXES.map((name, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.2);
        return (
          <g key={name}>
            <line x1={CX} y1={CY} x2={x} y2={y} className="sl" strokeWidth="1" />
            <Txt x={lx} y={ly + 4} size="12" anchor={Math.abs(lx - CX) < 8 ? "middle" : lx > CX ? "start" : "end"} cls={i === hotIndex ? "fh" : "fd"} weight={i === hotIndex ? 500 : 400} opacity={labelOp}>{name}</Txt>
          </g>
        );
      })}
    </g>
  );
}

export default function TseepScene({ t }) {
  // Invite
  const url = typed("tseep.org/entry/••••••••••", seg(t, 300, 1300));
  const digits = Math.floor(seg(t, 1500, 2500) * 6 + 0.0001);
  const wait = 1 - seg(t, 2300, 3000);

  // Assess
  const slide = easeInOut(seg(t, 5300, 5800));
  const picked = seg(t, 4300, 4600);
  const answered = t < 5300 ? 7 : 8;

  // Score
  const mine = ME.map((v, i) => v * easeOut(seg(t, 6800 + i * 220, 7500 + i * 220)));

  // Compare
  const others = seg(t, 9300, 9900);
  const consolidated = easeOut(seg(t, 10000, 10700));

  // Report
  const page = easeOut(seg(t, 11500, 12200));
  const credits = Math.round(lerp(120, 119, easeOut(seg(t, 12700, 13100))));

  return (
    <g>
      {/* 1 Invite */}
      <Layer t={t} a={0} b={3100}>
        <Panel x={24} y={92} w={472} h={58} />
        <Txt x="40" y="127" size="15">{url}</Txt>
        <rect x="448" y="108" width="34" height="26" className="fh" />
        <Txt x="465" y="126" size="11" cls="fb" anchor="middle" weight={500}>copy</Txt>
        <Txt x="24" y="182" size="12" cls="fd" opacity={seg(t, 1200, 1500)}>Candidate opens the link and enters the code sent to their phone</Txt>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={96 + i * 54} y="206" width="44" height="56" className="fp" stroke={i === digits ? "var(--s-hot)" : "var(--s-line)"} strokeWidth="2" />
            {i < digits && <circle cx={118 + i * 54} cy="234" r="5" className="fk" />}
          </g>
        ))}
        <rect x="24" y="300" width="472" height="62" className="fp sl" strokeWidth="1.5" opacity={seg(t, 2000, 2300)} />
        <Txt x="40" y="326" size="13" opacity={seg(t, 2000, 2300)}>Next code from this IP in</Txt>
        <rect x="40" y="338" width="440" height="6" className="fd2" opacity={seg(t, 2000, 2300)} />
        <rect x="40" y="338" width={440 * wait} height="6" className="fh" opacity={seg(t, 2000, 2300)} />
        <Txt x="480" y="326" size="13" cls="fh" anchor="end" opacity={seg(t, 2000, 2300)}>{Math.max(0, Math.ceil(wait * 60))}s</Txt>
      </Layer>

      {/* 2 Assess */}
      <Layer t={t} a={3100} b={6500}>
        <g transform={`translate(${-slide * 40} 0)`} opacity={1 - slide}>
          <Panel x={24} y={92} w={472} h={218} />
          <Txt x="40" y="120" size="12" cls="fd">Question {answered}</Txt>
          <Txt x="40" y="154" size="16">Which number completes the pattern?</Txt>
          <Txt x="40" y="182" size="18" cls="fk" weight={500}>2, 6, 12, 20, ?</Txt>
          {OPTIONS.map(([k, v], i) => {
            const x = 40 + (i % 2) * 226;
            const y = 204 + Math.floor(i / 2) * 48;
            const hit = i === 1 ? picked : 0;
            return (
              <g key={k} opacity={seg(t, 3400 + i * 120, 3700 + i * 120)}>
                <rect x={x} y={y} width="214" height="38" className="fp sl" strokeWidth="1.5" />
                {hit > 0 && <rect x={x} y={y} width="214" height="38" className="fh" opacity={hit} />}
                <Txt x={x + 14} y={y + 25} size="14" cls={hit > 0.5 ? "fb" : "fh"} weight={500}>{k}</Txt>
                <Txt x={x + 42} y={y + 25} size="15" cls={hit > 0.5 ? "fb" : "fk"}>{v}</Txt>
              </g>
            );
          })}
        </g>
        {slide > 0 && (
          <g transform={`translate(${(1 - slide) * 40} 0)`} opacity={slide}>
            <Panel x={24} y={92} w={472} h={218} />
            <Txt x="40" y="120" size="12" cls="fd">Question 8</Txt>
            <rect x="40" y="140" width="320" height="8" className="fd2" />
            <rect x="40" y="160" width="250" height="8" className="fd2" />
          </g>
        )}
        <Txt x="24" y="346" size="13" cls="fd">Progress</Txt>
        <rect x="24" y="356" width="400" height="8" className="fd2" />
        <rect x="24" y="356" width={400 * (answered / 40)} height="8" className="fh" />
        <Txt x="496" y="364" size="14" anchor="end">{answered} / 40</Txt>
      </Layer>

      {/* 3 Score  + 4 Compare share the radar */}
      <Layer t={t} a={6500} b={11300}>
        <Radar hotIndex={t > 8000 ? 1 : -1} />
        {OTHERS.map((o, i) => (
          <polygon key={i} points={poly(o, easeOut(others))} fill="none" className="sd" strokeWidth="1.6" strokeDasharray="4 4" opacity={others * (1 - 0.6 * consolidated)} />
        ))}
        <polygon points={poly(mine)} className="fh" opacity={0.2 * (1 - consolidated)} />
        <polygon points={poly(mine)} fill="none" className="sh" strokeWidth="2.4" strokeLinejoin="round" opacity={1 - consolidated * 0.7} />
        {t > 7400 && ME.map((v, i) => {
          const p = easeOut(seg(t, 6800 + i * 220, 7500 + i * 220));
          const [x, y] = pt(i, v * p);
          return <circle key={i} cx={x} cy={y} r="4.5" className="fh" />;
        })}
        {t > 9100 && (
          <g opacity={consolidated}>
            <polygon points={poly(CONSOLIDATED, consolidated)} className="fo" opacity="0.2" />
            <polygon points={poly(CONSOLIDATED, consolidated)} fill="none" className="so" strokeWidth="3" strokeLinejoin="round" />
          </g>
        )}
        <g opacity={seg(t, 7600, 8000) * (1 - seg(t, 9100, 9300))}>
          <Txt x="24" y="100" size="13" cls="fh">One candidate</Txt>
          <Txt x="24" y="118" size="12" cls="fd">Strongest: Reasoning</Txt>
        </g>
        <g opacity={seg(t, 9300, 9700)}>
          <Txt x="24" y="100" size="13" cls="fd">4 candidates</Txt>
          <Txt x="24" y="118" size="12" cls="fd">dashed = individuals</Txt>
        </g>
        <g opacity={seg(t, 10200, 10700)}>
          <Txt x="496" y="100" size="13" cls="fo" anchor="end">Consolidated</Txt>
          <Txt x="496" y="118" size="12" cls="fd" anchor="end">weighted by area</Txt>
        </g>
      </Layer>

      {/* 5 Report */}
      <Layer t={t} a={11300}>
        <g transform={`translate(0 ${lerp(30, 0, page)})`} opacity={page}>
          <rect x="130" y="84" width="190" height="304" className="fk" />
          <rect x="146" y="100" width="90" height="10" className="fb" />
          <rect x="146" y="118" width="54" height="5" className="fd2b" />
          {[0.5, 1].map((k) => <polygon key={k} points={polyAt(225, 198, 52, AXES.map(() => k))} fill="none" className="sdb" strokeWidth="1" />)}
          <polygon points={polyAt(225, 198, 52, CONSOLIDATED)} className="fo" opacity="0.4" />
          <polygon points={polyAt(225, 198, 52, CONSOLIDATED)} fill="none" className="sob" strokeWidth="2" strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="146" y={286 + i * 22} width={150 - i * 22} height="6" className="fd2b" />)}
          <Txt x="146" y="276" size="12" cls="fb" weight={500}>Strongest: Reasoning</Txt>
        </g>
        <g opacity={seg(t, 12300, 12600)}>
          <rect x="344" y="96" width="152" height="86" className="fp sl" strokeWidth="1.5" />
          <Txt x="358" y="120" size="12" cls="fd">Organization credits</Txt>
          <Txt x="358" y="160" size="34" weight={500}>{credits}</Txt>
          <Txt x="486" y="160" size="13" cls="fh" anchor="end" opacity={seg(t, 12700, 12900)}>−1</Txt>
        </g>
        <g opacity={seg(t, 12900, 13200)}>
          <rect x="344" y="200" width="152" height="40" className="fo" />
          <Txt x="420" y="225" size="14" cls="fb" anchor="middle" weight={500}>PDF ready ✓</Txt>
        </g>
      </Layer>
    </g>
  );
}
