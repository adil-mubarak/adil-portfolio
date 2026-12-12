import React from "react";
import { seg } from "../../anim/helpers";

/** Drawing area inside the 520 x 420 screen, below the pipeline strip. */
export const AREA = { x: 24, y: 76, w: 472, h: 324 };

/** Shows its children only inside [a, b], with a short fade at each end. */
export function Layer({ t, a, b = 1e9, fi = 320, fo = 260, children }) {
  const o = Math.min(seg(t, a, a + fi), 1 - seg(t, b - fo, b));
  if (o <= 0.002) return null;
  return <g opacity={o}>{children}</g>;
}

export function Txt({ x, y, size = 14, cls = "fk", anchor = "start", weight = 400, opacity = 1, children }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} textAnchor={anchor} opacity={opacity} className={`t ${cls}`}>
      {children}
    </text>
  );
}

/** The strip of phase markers along the top of every screen. */
export function Pipeline({ phases, t, duration }) {
  const n = phases.length;
  const x0 = 38;
  const x1 = 482;
  const xs = phases.map((_, i) => x0 + ((x1 - x0) * i) / (n - 1));
  let progress = 0;
  phases.forEach((p, i) => {
    const end = i + 1 < n ? phases[i + 1].at : duration;
    if (t >= p.at) progress = i + seg(t, p.at, end);
  });
  const fill = Math.min(progress, n - 1);
  const px = x0 + ((x1 - x0) * fill) / (n - 1);
  return (
    <g>
      <line x1={x0} x2={x1} y1="34" y2="34" className="sl" strokeWidth="2" />
      <line x1={x0} x2={px} y1="34" y2="34" className="sh" strokeWidth="2" />
      {phases.map((p, i) => {
        const reached = t >= p.at;
        return (
          <g key={p.label}>
            <circle cx={xs[i]} cy="34" r={reached ? 6 : 4.5} className={reached ? "fh" : "fp"} stroke="var(--s-line)" strokeWidth="1.5" />
            <Txt x={xs[i]} y="20" size="12" cls={reached ? "fk" : "fd"} anchor="middle">{p.label}</Txt>
          </g>
        );
      })}
    </g>
  );
}

/** A rounded-corner-free panel used all over the scenes. */
export function Panel({ x, y, w, h, cls = "", dashed = false, strokeCls = "sl" }) {
  return <rect x={x} y={y} width={w} height={h} className={`fp ${strokeCls} ${cls}`} strokeWidth="1.5" strokeDasharray={dashed ? "5 4" : undefined} />;
}

export function Check({ x, y, size = 8, cls = "so", progress = 1 }) {
  const s = size;
  const d = `M${x - s * 0.9} ${y} L${x - s * 0.25} ${y + s * 0.7} L${x + s} ${y - s * 0.7}`;
  return <path d={d} fill="none" className={cls} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} />;
}

export function Spinner({ x, y, r = 8, t }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${(t * 0.45) % 360})`}>
      <circle r={r} fill="none" className="sl" strokeWidth="2" />
      <path d={`M0 ${-r} A${r} ${r} 0 0 1 ${r} 0`} fill="none" className="sh" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}
