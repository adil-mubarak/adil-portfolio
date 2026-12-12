import React from "react";
import { seg, easeOut, easeInOut, lerp } from "../../anim/helpers";
import { Check, Layer, Panel, Txt } from "./kit";

export const panelDuration = 14000;
export const panelPhases = [
  { label: "Import", at: 0, note: "Import a CBZ, CBR or PDF and say what it is. The type sets the reading direction." },
  { label: "Detect", at: 2700, note: "A model finds the panels. A structural gutter detector recovers any it missed and reports the counts." },
  { label: "Review", at: 6100, note: "Quality warnings flag odd frames. You split, merge and approve, and approved pages can export as YOLO or COCO." },
  { label: "Read", at: 9300, note: "The guided reader steps frame to frame, zooming and panning in reading order." },
];

// One manga page in page units (190 x 270). Reading order is right to left.
const PW = 190;
const PH = 270;
const P = {
  A: { x: 104, y: 6, w: 80, h: 92, tint: "pa1", conf: "0.97", art: "face" },
  B: { x: 6, y: 6, w: 94, h: 50, tint: "pa2", conf: "0.94", art: "bars" },
  C: { x: 6, y: 60, w: 94, h: 38, tint: "pa3", conf: "0.91", art: "face" },
  D: { x: 6, y: 104, w: 178, h: 70, tint: "pa2", conf: "0.98", art: "burst" },
  D1: { x: 96, y: 104, w: 88, h: 70, tint: "pa2", conf: "0.95", art: "burst" },
  D2: { x: 6, y: 104, w: 86, h: 70, tint: "pa1", conf: "0.96", art: "bars" },
  F: { x: 96, y: 180, w: 88, h: 40, tint: "pa3", conf: "0.93", art: "face" },
  G: { x: 96, y: 224, w: 88, h: 40, tint: "pa1", conf: null, art: "bars" },
  E: { x: 6, y: 180, w: 84, h: 84, tint: "pa2", conf: "0.96", art: "burst" },
};
const BEFORE = ["A", "B", "C", "D", "F", "G", "E"];
const AFTER = ["A", "B", "C", "D1", "D2", "F", "G", "E"];

function Art({ p }) {
  const cx = p.x + p.w / 2;
  const cy = p.y + p.h / 2;
  const r = Math.min(p.w, p.h) * 0.24;
  if (p.art === "face") {
    return (
      <g className="pas">
        <circle cx={cx} cy={cy} r={r} />
        <rect x={cx - r * 0.6} y={cy + r + 3} width={r * 1.2} height={r * 0.9} />
      </g>
    );
  }
  if (p.art === "burst") {
    return (
      <g className="pas" strokeWidth="1.6" stroke="var(--s-art)" fill="none">
        {Array.from({ length: 9 }).map((_, i) => {
          const a = (i / 9) * Math.PI * 2;
          return <line key={i} x1={cx + Math.cos(a) * r * 0.7} y1={cy + Math.sin(a) * r * 0.7} x2={cx + Math.cos(a) * Math.min(p.w, p.h) * 0.46} y2={cy + Math.sin(a) * Math.min(p.w, p.h) * 0.46} />;
        })}
        <circle cx={cx} cy={cy} r={r * 0.55} className="pas" stroke="none" />
      </g>
    );
  }
  return (
    <g className="pas">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={p.x + 8 + i * (p.w / 4.4)} y={p.y + p.h - 12 - (i % 2 ? 18 : 30)} width={p.w / 6} height={(i % 2 ? 18 : 30)} />)}
    </g>
  );
}

function PageArt({ ids }) {
  return (
    <g>
      <rect x="0" y="0" width={PW} height={PH} className="paper" />
      {ids.map((id) => (
        <g key={id}>
          <rect x={P[id].x} y={P[id].y} width={P[id].w} height={P[id].h} className={P[id].tint} />
          <Art p={P[id]} />
        </g>
      ))}
    </g>
  );
}

const centerOf = (id) => [P[id].x + P[id].w / 2, P[id].y + P[id].h / 2];

function Boxes({ t, ids, order, show, scanAt, recoveredAt = 1e9, split = false, scale }) {
  return (
    <g>
      {ids.map((id) => {
        const p = P[id];
        const appear = scanAt ? seg(t, scanAt(id), scanAt(id) + 220) : 1;
        const rec = id === "G";
        const o = rec ? seg(t, recoveredAt, recoveredAt + 260) : appear;
        if (o <= 0 || !show) return null;
        const num = order.indexOf(id) + 1;
        const [cx, cy] = centerOf(id);
        return (
          <g key={id} opacity={o}>
            <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="none" className={rec ? "so" : "sh"} strokeWidth="2.2" strokeDasharray={rec ? "6 4" : undefined} vectorEffect="non-scaling-stroke" />
            <g transform={`translate(${p.x} ${p.y}) scale(${1 / scale})`}>
              <rect x="0" y="-16" width={rec ? 74 : 38} height="16" className={rec ? "fo" : "fh"} />
              <Txt x="5" y="-4" size="11" cls="fb" weight={500}>{rec ? "structural" : p.conf}</Txt>
            </g>
            {num > 0 && (
              <g transform={`translate(${cx} ${cy}) scale(${1 / scale})`} opacity={seg(t, 4500, 4800)}>
                <circle r="11" className="fk" />
                <Txt x="0" y="4" size="12" cls="fb" anchor="middle" weight={500}>{num}</Txt>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

export default function PanelScene({ t }) {
  // Import
  const chip = easeOut(seg(t, 200, 800));
  const pickManga = seg(t, 1500, 1750);
  const thumbs = easeOut(seg(t, 1900, 2500));

  // Detect / Review share the page
  const S = 1.16;
  const PX = 58;
  const PY = 84;
  const scanY = lerp(0, PH, seg(t, 2900, 4400));
  const scanAt = (id) => 2900 + (P[id].y / PH) * 1500;
  const split = t > 7600;
  const ids = split ? ["A", "B", "C", "D1", "D2", "F", "G", "E"] : ["A", "B", "C", "D", "F", "G", "E"];
  const order = split ? AFTER : BEFORE;
  const cut = easeInOut(seg(t, 7100, 7600));

  // Read: camera
  const VP = { x: 24, y: 84, w: 472, h: 276 };
  const frames = ["A", "B", "C", "D1"];
  const arrive = [9900, 11000, 12100, 13200];
  const camFor = (id) => {
    const p = P[id];
    const s = Math.min(VP.w / (p.w * 1.1), VP.h / (p.h * 1.12), 3.4);
    return { cx: p.x + p.w / 2, cy: p.y + p.h / 2, s };
  };
  const whole = { cx: PW / 2, cy: PH / 2, s: Math.min(VP.h / (PH * 1.04), VP.w / PW) };
  let cam = whole;
  let frameNo = 0;
  if (t >= 9400) {
    const stops = [whole, ...frames.map(camFor)];
    const times = [9400, ...arrive];
    let i = 0;
    for (let k = 0; k < times.length - 1; k += 1) if (t >= times[k]) i = k;
    const a = stops[i];
    const b = stops[i + 1];
    const e = easeInOut(seg(t, times[i], times[i] + 700));
    cam = { cx: lerp(a.cx, b.cx, e), cy: lerp(a.cy, b.cy, e), s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), e)) };
    frameNo = t >= arrive[arrive.length - 1] ? frames.length : Math.min(frames.length, i + (e > 0.5 ? 1 : 0));
  }
  frameNo = Math.max(frameNo, t >= 9900 ? 1 : 0);
  const activeId = frames[Math.max(0, frameNo - 1)];

  return (
    <g>
      {/* 1 Import */}
      <Layer t={t} a={0} b={2700}>
        <g transform={`translate(${lerp(-60, 0, chip)} 0)`} opacity={chip}>
          <rect x="24" y="92" width="228" height="46" className="fp sk" strokeWidth="1.6" />
          <Txt x="40" y="112" size="14">issue-04.cbz</Txt>
          <Txt x="40" y="129" size="11" cls="fd">comic book archive</Txt>
        </g>
        {[
          ["Comic", "left to right  →", 0],
          ["Manga", "right to left  ←", 1],
          ["Webtoon", "vertical  ↓", 2],
        ].map(([name, dir, i]) => {
          const y = 170 + i * 52;
          const on = i === 1 ? pickManga : 0;
          return (
            <g key={name} opacity={seg(t, 900 + i * 120, 1150 + i * 120)}>
              <rect x="24" y={y} width="228" height="42" className="fp sl" strokeWidth="1.5" />
              {on > 0 && <rect x="24" y={y} width="228" height="42" className="fh" opacity={on} />}
              <Txt x="40" y={y + 26} size="14" cls={on > 0.5 ? "fb" : "fk"} weight={500}>{name}</Txt>
              <Txt x="236" y={y + 26} size="12" cls={on > 0.5 ? "fb" : "fd"} anchor="end">{dir}</Txt>
            </g>
          );
        })}
        {[2, 1, 0].map((k) => (
          <g key={k} opacity={thumbs} transform={`translate(${lerp(300, 330 + k * 26, thumbs)} ${lerp(120, 104 + k * 14, thumbs)}) scale(0.5)`}>
            <PageArt ids={BEFORE} />
          </g>
        ))}
        <Txt x="330" y="296" size="12" cls="fd" opacity={thumbs}>pages extracted</Txt>
        <Txt x="24" y="352" size="12" cls="fd" opacity={seg(t, 1800, 2100)}>Reading direction: right to left</Txt>
      </Layer>

      {/* 2 + 3 Detect and Review */}
      <Layer t={t} a={2700} b={9300}>
        <g transform={`translate(${PX} ${PY}) scale(${S})`}>
          <PageArt ids={ids} />
          {/* scan */}
          {t < 4700 && (
            <g opacity={seg(t, 2800, 2950) * (1 - seg(t, 4400, 4700))}>
              <rect x="0" y={scanY - 12} width={PW} height="12" className="fh" opacity="0.28" />
              <line x1="-6" x2={PW + 6} y1={scanY} y2={scanY} className="sh" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </g>
          )}
          <Boxes t={t} ids={ids} order={order} show scanAt={t < 6100 ? scanAt : null} recoveredAt={5100} scale={S} />
          {/* split cut line */}
          {t > 7000 && t < 7700 && (
            <line x1="94" x2="94" y1={P.D.y - 4} y2={P.D.y + lerp(0, P.D.h + 8, cut)} className="sk" strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
          )}
          {/* warning */}
          {t > 6300 && !split && (
            <g transform={`translate(${P.D.x + P.D.w - 8} ${P.D.y + 10}) scale(${1 / S})`} opacity={seg(t, 6300, 6550)}>
              <path d="M0 -12 L12 10 L-12 10 Z" className="fk" />
              <Txt x="0" y="7" size="13" cls="fb" anchor="middle" weight={700}>!</Txt>
            </g>
          )}
        </g>

        {/* right-hand panel */}
        <Panel x={300} y={84} w={196} h={313} />
        <g opacity={1 - seg(t, 6100, 6300)}>
          <Txt x="314" y="110" size="12" cls="fd">Detection</Txt>
          <g opacity={seg(t, 4600, 4900)}>
            <Txt x="314" y="146" size="26" weight={500}>6</Txt>
            <Txt x="346" y="146" size="13" cls="fd">found by the model</Txt>
          </g>
          <g opacity={seg(t, 5300, 5600)}>
            <Txt x="314" y="190" size="26" weight={500} cls="fo">+1</Txt>
            <Txt x="352" y="190" size="13" cls="fd">recovered</Txt>
            <Txt x="314" y="212" size="12" cls="fd">by the structural</Txt>
            <Txt x="314" y="228" size="12" cls="fd">gutter detector</Txt>
          </g>
        </g>
        <g opacity={seg(t, 6200, 6500)}>
          <Txt x="314" y="110" size="12" cls="fd">Review</Txt>
          <g opacity={!split ? seg(t, 6400, 6700) : 0}>
            <path d="M322 134 L332 152 L312 152 Z" className="fk" />
            <Txt x="344" y="146" size="13">Frame 4 may hold</Txt>
            <Txt x="344" y="163" size="13">two panels</Txt>
          </g>
          <g opacity={split ? seg(t, 7650, 7900) : 0}>
            <Check x={322} y={146} progress={seg(t, 7650, 7900)} />
            <Txt x="344" y="150" size="13" cls="fo">Split into 4 and 5</Txt>
          </g>
          {[["Split", 6850, 7600], ["Merge", 0, 0], ["Approve", 8200, 8500]].map(([label, on, off], i) => {
            const y = 196 + i * 40;
            const lit = on ? seg(t, on, on + 200) * (label === "Split" ? 1 - seg(t, off, off + 200) : 1) : 0;
            return (
              <g key={label}>
                <rect x="314" y={y} width="168" height="30" className="fp sl" strokeWidth="1.5" />
                {lit > 0 && <rect x="314" y={y} width="168" height="30" className={label === "Approve" ? "fo" : "fh"} opacity={lit} />}
                <Txt x="398" y={y + 20} size="13" anchor="middle" cls={lit > 0.5 ? "fb" : "fk"} weight={500}>{label}</Txt>
              </g>
            );
          })}
          <g opacity={seg(t, 8600, 8900)}>
            <Txt x="314" y="344" size="12" cls="fo">Approved</Txt>
            <Txt x="314" y="364" size="12" cls="fd">Export: YOLO · COCO</Txt>
          </g>
        </g>
      </Layer>

      {/* 4 Read */}
      <Layer t={t} a={9300}>
        <defs>
          <clipPath id="pr-vp"><rect x={VP.x} y={VP.y} width={VP.w} height={VP.h} /></clipPath>
        </defs>
        <rect x={VP.x} y={VP.y} width={VP.w} height={VP.h} className="fp sk" strokeWidth="1.8" />
        <g clipPath="url(#pr-vp)">
          <g transform={`translate(${VP.x + VP.w / 2} ${VP.y + VP.h / 2}) scale(${cam.s}) translate(${-cam.cx} ${-cam.cy})`}>
            <PageArt ids={["A", "B", "C", "D1", "D2", "F", "G", "E"]} />
            <rect x={P[activeId].x} y={P[activeId].y} width={P[activeId].w} height={P[activeId].h} fill="none" className="sh" strokeWidth="2.4" vectorEffect="non-scaling-stroke" opacity={frameNo > 0 ? 1 : 0} />
          </g>
        </g>
        <Txt x="24" y="386" size="13" cls="fk">Frame {Math.max(frameNo, 1)} / 8</Txt>
        <Txt x="140" y="386" size="12" cls="fd">right to left</Txt>
        <Txt x="496" y="386" size="12" cls="fd" anchor="end">transition: normal · zoom 25–500%</Txt>
      </Layer>
    </g>
  );
}
