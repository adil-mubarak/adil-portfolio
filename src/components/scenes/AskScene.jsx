import React from "react";
import { seg, easeOut, easeInOut, typed, lerp } from "../../anim/helpers";
import { Layer, Panel, Txt } from "./kit";

export const askDuration = 12800;
export const askPhases = [
  { label: "Upload", at: 0, note: "A team uploads a file to a knowledge base. Access is checked, so only people with a grant can ever get its evidence." },
  { label: "Chunk", at: 2400, note: "Ask parses the file and splits it into passages small enough to search." },
  { label: "Embed", at: 5100, note: "Each passage becomes 3,072 numbers, so passages with similar meaning end up close together." },
  { label: "Search", at: 7400, note: "A question is embedded the same way and the nearest passages are found." },
  { label: "Cite", at: 10200, note: "Ask returns evidence only. Insight writes the answer and keeps each citation linked to its source." },
];

const LINE_W = [112, 118, 92, 116, 104, 118, 76, 114, 110, 98, 118, 86, 116, 66];
const GROUPS = [
  { from: 0, to: 3, cls: "fh", stroke: "sh" },
  { from: 4, to: 7, cls: "fo", stroke: "so" },
  { from: 8, to: 10, cls: "fk", stroke: "sk" },
  { from: 11, to: 13, cls: "fd", stroke: "sd" },
];
const OURS = [
  { x: 320, y: 215 },
  { x: 360, y: 252 },
  { x: 298, y: 264 },
  { x: 388, y: 206 },
];
const OTHERS = [
  [110, 172], [152, 150], [138, 204],
  [112, 296], [168, 318], [96, 332],
  [428, 128], [452, 168], [190, 236],
];
const QUERY = { x: 336, y: 238 };
const NEAREST = [0, 1, 2];
const SCORES = ["0.86", "0.84", "0.79"];
const QTEXT = "Can I return an opened item?";
const ANSWER = ["Opened items can be returned within", "30 days if they are undamaged [1][2]."];

function DocIcon({ x, y, s = 1, lines = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 H86 L110 24 V140 H0 Z" className="fp sk" strokeWidth={1.6 / s} />
      <path d="M86 0 V24 H110" fill="none" className="sk" strokeWidth={1.6 / s} />
      {lines && [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="14" y={40 + i * 15} width={i % 3 === 2 ? 52 : 80} height="4" className="fd2" />)}
    </g>
  );
}

export default function AskScene({ t }) {
  // Upload
  const drop = easeOut(seg(t, 200, 1000));
  const move = easeInOut(seg(t, 1100, 1900));
  const dx = lerp(60, 322, move);
  const dy = lerp(lerp(84, 140, drop), 196, move);
  const ds = lerp(1, 0.55, move);

  // Chunk
  const scan = seg(t, 2600, 3700);
  const scanY = 92 + scan * 296;

  // Embed / search
  const q = typed(QTEXT, seg(t, 7600, 8500));
  const ring = easeOut(seg(t, 8700, 9400));
  const link = seg(t, 9400, 9900);
  const dimOthers = 1 - 0.65 * seg(t, 9400, 9800);

  return (
    <g>
      {/* 1 Upload */}
      <Layer t={t} a={0} b={2400}>
        <Panel x={280} y={116} w={216} h={210} dashed />
        <Txt x="296" y="144" size="13" cls="fd">Support knowledge base</Txt>
        <DocIcon x={dx} y={dy} s={ds} />
        <Txt x={dx + 55 * ds} y={dy + 160 * ds} size="13" anchor="middle" cls="fk" opacity={1 - move}>returns-policy.pdf</Txt>
        <g opacity={seg(t, 1900, 2200)}>
          <Txt x="24" y="360" size="14" cls="fo">✓ grant: Support team</Txt>
          <Txt x="24" y="382" size="12" cls="fd">Checked again on every search.</Txt>
        </g>
      </Layer>

      {/* 2 Chunk */}
      <Layer t={t} a={2400} b={5100}>
        <rect x="40" y="88" width="150" height="304" className="fp sk" strokeWidth="1.6" />
        {LINE_W.map((w, i) => {
          const y = 108 + i * 20;
          const g = GROUPS.find((gr) => i >= gr.from && i <= gr.to);
          const reached = scanY > y;
          return <rect key={i} x="54" y={y} width={w} height="5" className={reached ? g.cls : "fd2"} />;
        })}
        <rect x="40" y={scanY - 12} width="150" height="24" className="fh" opacity={0.22 * (1 - seg(t, 3600, 3800))} />
        <line x1="40" x2="190" y1={scanY} y2={scanY} className="sh" strokeWidth="2" opacity={1 - seg(t, 3600, 3800)} />
        {GROUPS.map((g, i) => {
          const a = 3800 + i * 220;
          const p = easeOut(seg(t, a, a + 500));
          const y = 92 + i * 76;
          return (
            <g key={i} opacity={p} transform={`translate(${lerp(-24, 0, p)} 0)`}>
              <path d={`M196 ${108 + g.from * 20 + 2} C 226 ${108 + g.from * 20}, 226 ${y + 26}, 252 ${y + 26}`} fill="none" className={g.stroke} strokeWidth="1.5" strokeDasharray="4 4" />
              <rect x="256" y={y} width="240" height="60" className={`fp ${g.stroke}`} strokeWidth="1.8" />
              <Txt x="270" y={y + 22} size="13">passage {i + 1}</Txt>
              <rect x="270" y={y + 32} width={150 - i * 10} height="4" className="fd2" />
              <rect x="270" y={y + 42} width={112 + i * 8} height="4" className="fd2" />
            </g>
          );
        })}
        <Txt x="24" y="404" size="12" cls="fd" opacity={seg(t, 4300, 4800)}>Page and position are kept with each passage.</Txt>
      </Layer>

      {/* 3 + 4 meaning space */}
      <Layer t={t} a={5100} b={10200}>
        <Panel x={24} y={80} w={472} h={270} strokeCls="sl" />
        <Txt x="38" y="102" size="12" cls="fd">Meaning space</Txt>
        <Txt x="38" y="120" size="12" cls="fd" opacity={0.8}>one dot per passage · 3,072 numbers each</Txt>
        {OTHERS.map(([x, y], i) => {
          const p = easeOut(seg(t, 5400 + i * 70, 6000 + i * 70));
          return <circle key={i} cx={lerp(40, x, p)} cy={lerp(230, y, p)} r="5" className="fd" opacity={p * dimOthers} />;
        })}
        {OURS.map((d, i) => {
          const p = easeOut(seg(t, 5500 + i * 160, 6200 + i * 160));
          const near = NEAREST.includes(i);
          const hit = near ? seg(t, 9400, 9800) : 0;
          return (
            <g key={i} opacity={p * (near || t < 9400 ? 1 : 1 - 0.6 * seg(t, 9400, 9800))}>
              <circle cx={lerp(40, d.x, p)} cy={lerp(230, d.y, p)} r={5.5 + hit * 2} className="fh" />
              {NEAREST.includes(i) && (
                <Txt x={d.x + (i === 2 ? -10 : 12)} y={d.y + (i === 2 ? 24 : -10)} size="12" cls="fk" anchor={i === 2 ? "end" : "start"} opacity={seg(t, 9700, 10000)}>{SCORES[i]}</Txt>
              )}
            </g>
          );
        })}
        <Txt x="484" y="196" size="12" cls="fd" anchor="end" opacity={seg(t, 6600, 7000) * dimOthers}>other files</Txt>
        <Txt x="300" y="318" size="12" cls="fh" opacity={seg(t, 6600, 7000)}>returns-policy.pdf</Txt>

        {t > 8600 && (
          <g>
            <circle cx={QUERY.x} cy={QUERY.y} r={64 * ring} fill="none" className="sk" strokeWidth="1.4" strokeDasharray="4 4" opacity={0.7} />
            {NEAREST.map((i) => (
              <line key={i} x1={QUERY.x} y1={QUERY.y} x2={lerp(QUERY.x, OURS[i].x, link)} y2={lerp(QUERY.y, OURS[i].y, link)} className="sk" strokeWidth="1.6" />
            ))}
            <circle cx={QUERY.x} cy={QUERY.y} r="7" className="fb" stroke="var(--s-ink)" strokeWidth="2.4" opacity={seg(t, 8600, 8800)} />
          </g>
        )}

        <rect x="24" y="362" width="472" height="34" className="fp sl" strokeWidth="1.5" opacity={seg(t, 7500, 7700)} />
        <Txt x="38" y="384" size="14" cls="fk" opacity={seg(t, 7500, 7700)}>{q}</Txt>
      </Layer>

      {/* 5 Cite */}
      <Layer t={t} a={10200}>
        {["page 4", "page 5", "page 4"].map((page, i) => {
          const a = 10300 + i * 180;
          const p = easeOut(seg(t, a, a + 420));
          const y = 88 + i * 64;
          return (
            <g key={i} opacity={p} transform={`translate(0 ${lerp(10, 0, p)})`}>
              <rect x="24" y={y} width="472" height="54" className="fp sl" strokeWidth="1.5" />
              <Txt x="38" y={y + 22} size="13" cls="fh" weight={500}>[{i + 1}]</Txt>
              <Txt x="70" y={y + 22} size="13">returns-policy.pdf · {page}</Txt>
              <Txt x="482" y={y + 22} size="13" cls="fo" anchor="end">{SCORES[i]}</Txt>
              <rect x="70" y={y + 34} width={300 - i * 40} height="4" className="fd2" />
            </g>
          );
        })}
        <Txt x="24" y="306" size="12" cls="fd" opacity={seg(t, 11000, 11300)}>Ask sends evidence only. Insight writes this:</Txt>
        <rect x="24" y="316" width="472" height="78" className="fp sh" strokeWidth="1.5" opacity={seg(t, 11000, 11300)} />
        <Txt x="40" y="346" size="14">{typed(ANSWER[0], seg(t, 11300, 11900))}</Txt>
        <Txt x="40" y="372" size="14">{typed(ANSWER[1], seg(t, 11900, 12400))}</Txt>
      </Layer>
    </g>
  );
}
