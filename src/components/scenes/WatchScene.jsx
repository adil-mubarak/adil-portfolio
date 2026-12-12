import React from "react";
import { seg, easeOut, typed, lerp, glyph } from "../../anim/helpers";
import { Check, Layer, Panel, Txt } from "./kit";

export const watchDuration = 13400;
export const watchPhases = [
  { label: "Describe", at: 0, note: "You write the rule in plain words. Watch turns it into a monitor and checks that the metric really exists." },
  { label: "Sync", at: 3100, note: "Records land in Watch on a schedule through Airbyte, so each check reads fresh data." },
  { label: "Track", at: 5600, note: "On every run the metric is evaluated against the rule." },
  { label: "Explain", at: 8700, note: "An LLM explains what changed, and any document it cites is verified as evidence." },
  { label: "Notify", at: 11000, note: "The alert fans out to the chosen channels. Mobile push is filtered to people who still have access." },
];

const RULE = "Tell me when the return rate goes above 8%.";
const VALUES = [5.2, 5.0, 5.6, 5.4, 6.1, 6.0, 6.6, 7.0, 7.4, 7.1, 7.9, 8.4, 9.1, 9.4];
const X0 = 48;
const X1 = 484;
const yOf = (v) => 352 - v * 21;
const xOf = (i) => lerp(X0, X1, i / (VALUES.length - 1));
const CROSS = 10 + (8 - 7.9) / (8.4 - 7.9); // fractional index where it passes 8%
const EXPLAIN = ["Returns rose on 3 SKUs, all from one", "supplier. Most reasons cite damaged packaging."];
const CHANNELS = ["Slack", "Telegram", "Email", "Webhook"];
const PEOPLE = [
  { i: "AK", ok: true },
  { i: "RM", ok: true },
  { i: "TS", ok: false },
];

function pathUpTo(progress) {
  // progress is in index units (0..13)
  const pts = [];
  for (let i = 0; i <= Math.floor(progress); i += 1) pts.push([xOf(i), yOf(VALUES[i])]);
  const f = progress - Math.floor(progress);
  if (f > 0 && Math.floor(progress) < VALUES.length - 1) {
    const i = Math.floor(progress);
    pts.push([lerp(xOf(i), xOf(i + 1), f), lerp(yOf(VALUES[i]), yOf(VALUES[i + 1]), f)]);
  }
  return pts;
}
const toD = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");

export default function WatchScene({ t }) {
  const rule = typed(RULE, seg(t, 250, 1700));
  const move = seg(t, 5800, 8300) * (VALUES.length - 1);
  const pts = pathUpTo(move);
  const cross = pathUpTo(Math.min(move, CROSS));
  const crossPt = [lerp(xOf(10), xOf(11), CROSS - 10), yOf(8)];
  const after = move > CROSS ? [crossPt, ...pts.filter((p) => p[0] > crossPt[0])] : [];
  const lastPt = pts[pts.length - 1];
  const breach = seg(t, 5800 + (CROSS / 13) * 2500 - 100, 5800 + (CROSS / 13) * 2500 + 250);
  const ci = Math.min(13, Math.floor(move));
  const value = lerp(VALUES[ci], VALUES[Math.min(13, ci + 1)], move - ci);

  const fan = seg(t, 11300, 12000);
  const gate = seg(t, 11900, 12400);

  return (
    <g>
      {/* 1 Describe */}
      <Layer t={t} a={0} b={3100}>
        <rect x="24" y="90" width="472" height="46" className="bubble" />
        <Txt x="40" y="119" size="15">{rule}</Txt>
        {Math.floor(t / 450) % 2 === 0 && t < 1900 && <rect x={40 + rule.length * glyph(15)} y="105" width="2" height="18" className="fh" />}
        <Panel x={24} y={156} w={472} h={196} />
        <Txt x="40" y="180" size="12" cls="fd">Monitor</Txt>
        {[
          ["Metric", "returns_rate", 1900, true],
          ["Condition", "above 8%", 2200, false],
          ["Checked", "on every sync", 2500, false],
          ["Notify", "#ops, Telegram", 2800, false],
        ].map(([k, v, at, tick], i) => (
          <g key={k} opacity={seg(t, at, at + 220)}>
            <Txt x="40" y={212 + i * 34} size="13" cls="fd">{k}</Txt>
            <Txt x="150" y={212 + i * 34} size="14">{v}</Txt>
            {tick && (
              <g opacity={seg(t, at + 250, at + 450)}>
                <Check x={400} y={208 + i * 34} progress={seg(t, at + 250, at + 500)} />
                <Txt x="416" y={212 + i * 34} size="12" cls="fo">metric exists</Txt>
              </g>
            )}
          </g>
        ))}
      </Layer>

      {/* 2 Sync */}
      <Layer t={t} a={3100} b={5600}>
        {[
          [24, "Database"],
          [200, "Airbyte"],
          [376, "Watch"],
        ].map(([x, name], i) => (
          <g key={name}>
            <Panel x={x} y={164} w={120} h={92} strokeCls={i === 2 ? "sh" : "sl"} />
            <Txt x={x + 60} y={216} size="14" anchor="middle">{name}</Txt>
          </g>
        ))}
        {[144, 320].map((x, li) => (
          <g key={x}>
            <line x1={x} x2={x + 56} y1="210" y2="210" className="sd" strokeWidth="1.5" strokeDasharray="4 4" />
            {[0, 1, 2, 3].map((k) => {
              const p = ((t * 0.00085 + k * 0.25 + li * 0.12) % 1);
              return <rect key={k} x={x + p * 52} y="205" width="9" height="9" className="fh" opacity={Math.sin(p * Math.PI)} />;
            })}
          </g>
        ))}
        <Txt x="172" y="290" size="12" cls="fd" anchor="middle">sync</Txt>
        <Txt x="348" y="290" size="12" cls="fd" anchor="middle">records</Txt>
        <Txt x="436" y="286" size="13" cls="fo" anchor="middle" opacity={seg(t, 4700, 5000)}>✓ up to date</Txt>
      </Layer>

      {/* 3 Track */}
      <Layer t={t} a={5600} b={8700}>
        <Txt x="24" y="86" size="13" cls="fd">returns_rate · daily</Txt>
        {[0, 4, 8, 12].map((v) => (
          <g key={v}>
            <line x1={X0} x2={X1} y1={yOf(v)} y2={yOf(v)} className="sl" strokeWidth="1" opacity="0.6" />
            <Txt x="40" y={yOf(v) + 4} size="11" cls="fd" anchor="end">{v}%</Txt>
          </g>
        ))}
        <line x1={X0} x2={X1} y1={yOf(8)} y2={yOf(8)} className="sh" strokeWidth="1.6" strokeDasharray="6 5" />
        <Txt x={X0 + 6} y={yOf(8) - 7} size="12" cls="fh">rule: above 8%</Txt>
        {cross.length > 1 && <path d={toD(cross)} fill="none" className="sk" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />}
        {after.length > 1 && <path d={toD(after)} fill="none" className="sh" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />}
        {lastPt && <circle cx={lastPt[0]} cy={lastPt[1]} r="5" className={move > CROSS ? "fh" : "fk"} />}
        {breach > 0 && (
          <g>
            <circle cx={crossPt[0]} cy={crossPt[1]} r={10 + 14 * ((t / 900) % 1)} fill="none" className="sh" strokeWidth="2" opacity={breach * (1 - ((t / 900) % 1))} />
            <circle cx={crossPt[0]} cy={crossPt[1]} r="5" className="fh" opacity={breach} />
          </g>
        )}
        <Txt x={lastPt ? Math.min(lastPt[0] + 10, 440) : 0} y={lastPt ? lastPt[1] - 12 : 0} size="14" cls={move > CROSS ? "fh" : "fk"} weight={500}>{value.toFixed(1)}%</Txt>
      </Layer>

      {/* 4 Explain */}
      <Layer t={t} a={8700} b={11000}>
        <Panel x={24} y={92} w={472} h={236} strokeCls="sh" />
        <rect x="24" y="92" width="472" height="34" className="fh" />
        <Txt x="40" y="115" size="14" cls="fb" weight={500}>Alert · returns_rate is 9.4%, rule is 8%</Txt>
        <Txt x="40" y="154" size="12" cls="fd">What changed</Txt>
        <Txt x="40" y="182" size="15">{typed(EXPLAIN[0], seg(t, 9000, 9800))}</Txt>
        <Txt x="40" y="208" size="15">{typed(EXPLAIN[1], seg(t, 9800, 10500))}</Txt>
        <g opacity={seg(t, 10000, 10300)}>
          <Txt x="40" y="244" size="12" cls="fd">Evidence</Txt>
          <rect x="40" y="254" width="250" height="32" className="fp sl" strokeWidth="1.5" />
          <Txt x="52" y="275" size="13">qc-report.pdf · page 2</Txt>
          
          <g opacity={seg(t, 10400, 10700)}>
            <Check x={324} y={270} progress={seg(t, 10400, 10700)} />
            <Txt x="340" y="275" size="13" cls="fo">verified</Txt>
          </g>
        </g>
      </Layer>

      {/* 5 Notify */}
      <Layer t={t} a={11000}>
        <rect x="24" y="190" width="84" height="48" className="fh" />
        <Txt x="66" y="219" size="14" cls="fb" anchor="middle" weight={500}>Alert</Txt>
        {CHANNELS.map((c, i) => {
          const y = 96 + i * 40;
          const k = seg(t, 11300 + i * 120, 11300 + i * 120 + 500);
          return (
            <g key={c} opacity={k}>
              <path d={`M108 214 C 150 214, 150 ${y + 15}, 200 ${y + 15}`} fill="none" className="sh" strokeWidth="1.5" strokeDasharray="1" pathLength="1" strokeDashoffset={1 - easeOut(k)} />
              <rect x="200" y={y} width="108" height="30" className="fp sl" strokeWidth="1.5" />
              <Txt x="254" y={y + 20} size="13" anchor="middle">{c}</Txt>
            </g>
          );
        })}
        <g opacity={fan}>
          <path d="M108 214 C 150 214, 150 316, 200 316" fill="none" className="sh" strokeWidth="1.5" />
          <rect x="200" y="301" width="108" height="30" className="fp sl" strokeWidth="1.5" />
          <Txt x="254" y="321" size="13" anchor="middle">Mobile push</Txt>
          <rect x="328" y="296" width="48" height="40" className="fp sk" strokeWidth="1.8" />
          <Txt x="352" y="314" size="11" anchor="middle" cls="fd">access</Txt>
          <Txt x="352" y="328" size="11" anchor="middle" cls="fd">check</Txt>
          <line x1="308" x2="328" y1="316" y2="316" className="sh" strokeWidth="1.5" />
        </g>
        {PEOPLE.map((p, i) => {
          const y = 270 + i * 40;
          const k = gate;
          return (
            <g key={p.i} opacity={k}>
              <path d={`M376 316 C 400 316, 400 ${y} , 420 ${y}`} fill="none" className={p.ok ? "so" : "sd"} strokeWidth="1.6" strokeDasharray={p.ok ? undefined : "4 4"} />
              <circle cx="440" cy={y} r="15" className={p.ok ? "fp so" : "fp sd"} strokeWidth="1.8" />
              <Txt x="440" y={y + 4} size="11" anchor="middle" cls={p.ok ? "fk" : "fd"}>{p.i}</Txt>
              <Txt x="468" y={y + 4} size="14" cls={p.ok ? "fo" : "fh"}>{p.ok ? "✓" : "✕"}</Txt>
            </g>
          );
        })}
        <Txt x="24" y="396" size="12" cls="fd" opacity={seg(t, 12500, 12800)}>TS lost access to this knowledge base, so no push.</Txt>
      </Layer>
    </g>
  );
}
