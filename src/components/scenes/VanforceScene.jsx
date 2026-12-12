import React from "react";
import { seg, easeOut, easeInOut, lerp, along } from "../../anim/helpers";
import { Layer, Panel, Txt } from "./kit";

export const vanDuration = 13400;
export const vanPhases = [
  { label: "Plan", at: 0, note: "A supervisor assigns a route: customers in visit order." },
  { label: "Visit", at: 2600, note: "The rep captures each order on the phone. Van stock drops by lot as each one is confirmed." },
  { label: "Collect", at: 8400, note: "Payments are collected at the door and recorded against the customer." },
  { label: "Sync", at: 10400, note: "The day syncs to the backend and shows up in the admin portal reports." },
];

const DEPOT = [52, 366];
const STOPS = [
  { p: [96, 280], name: "Customer 1" },
  { p: [186, 172], name: "Customer 2" },
  { p: [262, 262], name: "Customer 3" },
];
const ROUTE = [DEPOT, ...STOPS.map((s) => s.p), [306, 100]];
const ROUTE_SHOWN = [DEPOT, ...STOPS.map((s) => s.p)];
// Time windows for the truck: [leg start, leg end, dwell end]
const LEGS = [
  [2700, 3400, 4600],
  [4600, 5300, 6500],
  [6500, 7200, 8300],
];
const STOCK = [
  { sku: "Cola 24pk", lot: "L-2208", levels: [100, 76, 58, 40] },
  { sku: "Water 12pk", lot: "L-2191", levels: [100, 88, 70, 62] },
  { sku: "Juice 6pk", lot: "L-2240", levels: [100, 94, 80, 56] },
];

function truckAt(t) {
  // Returns position along ROUTE_SHOWN as 0..1 progress for the truck.
  const n = ROUTE_SHOWN.length - 1;
  if (t < LEGS[0][0]) return 0;
  for (let i = 0; i < LEGS.length; i += 1) {
    const [a, b, c] = LEGS[i];
    if (t < b) return (i + easeInOut(seg(t, a, b))) / n;
    if (t < c) return (i + 1) / n;
  }
  return 1;
}

export default function VanforceScene({ t }) {
  const draw = easeInOut(seg(t, 300, 1800));
  const truck = along(ROUTE_SHOWN, truckAt(t));
  const visited = LEGS.map(([, b]) => t >= b + 100);
  const orders = visited.filter(Boolean).length;
  const level = (s) => {
    // stock level interpolated at each dwell
    const k = LEGS.map(([, b]) => easeOut(seg(t, b + 150, b + 700)));
    return s.levels[0] + k.reduce((acc, p, i) => acc + (s.levels[i + 1] - s.levels[i]) * p, 0);
  };
  const collected = Math.round(
    [6200, 4800, 7400].reduce((sum, amt, i) => sum + amt * easeOut(seg(t, 8600 + i * 450, 9000 + i * 450)), 0)
  );
  const synced = t > 11900;

  return (
    <g>
      {/* map */}
      <rect x="24" y="76" width="300" height="324" className="fp sl" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={`h${i}`} x1="24" x2="324" y1={106 + i * 52} y2={106 + i * 52} className="sl" strokeWidth="1" opacity="0.45" />)}
      {[0, 1, 2, 3, 4].map((i) => <line key={`v${i}`} x1={64 + i * 62} x2={64 + i * 62} y1="76" y2="400" className="sl" strokeWidth="1" opacity="0.45" />)}

      <path
        d={`M${ROUTE_SHOWN.map((p) => p.join(" ")).join(" L")}`}
        fill="none" className="sh" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"
        pathLength="1" strokeDasharray="1" strokeDashoffset={1 - draw}
      />
      <rect x={DEPOT[0] - 9} y={DEPOT[1] - 9} width="18" height="18" className="fk" />
      <Txt x={DEPOT[0] + 16} y={DEPOT[1] + 5} size="12" cls="fd">Depot</Txt>

      {STOPS.map((s, i) => {
        const here = visited[i];
        const pop = easeOut(seg(t, LEGS[i][1] + 100, LEGS[i][1] + 450));
        const showOrder = t > LEGS[i][1] && t < (i < LEGS.length - 1 ? LEGS[i + 1][0] + 200 : 8400);
        return (
          <g key={s.name} opacity={seg(t, 700 + i * 260, 1100 + i * 260)}>
            <circle cx={s.p[0]} cy={s.p[1]} r="11" className={here ? "fo" : "fp"} stroke={here ? "var(--s-ok)" : "var(--s-dim)"} strokeWidth="2" />
            <Txt x={s.p[0]} y={s.p[1] + 4} size="11" anchor="middle" cls={here ? "fb" : "fk"} weight={500}>{i + 1}</Txt>
            <Txt x={s.p[0] + (s.p[0] > 220 ? -18 : 18)} y={s.p[1] + 28} size="11" cls="fd" anchor={s.p[0] > 220 ? "end" : "start"}>{s.name}</Txt>
            {showOrder && (
              <g opacity={pop} transform={`translate(${s.p[0] > 220 ? s.p[0] - 128 : s.p[0] + 16} ${s.p[1] - 40 + (1 - pop) * 8})`}>
                <rect width="112" height="24" className="fo" />
                <Txt x="56" y="16" size="11" cls="fb" anchor="middle" weight={500}>order confirmed</Txt>
              </g>
            )}
          </g>
        );
      })}

      {/* truck */}
      <g transform={`translate(${truck[0]} ${truck[1]})`} opacity={seg(t, 1800, 2200)}>
        <rect x="-15" y="-10" width="21" height="16" className="fk" />
        <rect x="8" y="-5" width="10" height="11" className="fk" />
        <circle cx="-8" cy="8" r="3.4" className="fp" stroke="var(--s-ink)" strokeWidth="2" />
        <circle cx="11" cy="8" r="3.4" className="fp" stroke="var(--s-ink)" strokeWidth="2" />
      </g>

      {/* HUD: stock + counters */}
      <Layer t={t} a={2200} b={10400}>
        <Panel x={340} y={76} w={156} h={324} />
        <Txt x="354" y="100" size="12" cls="fd">Van stock</Txt>
        {STOCK.map((s, i) => {
          const lv = level(s);
          const y = 118 + i * 58;
          return (
            <g key={s.sku}>
              <Txt x="354" y={y + 6} size="12">{s.sku}</Txt>
              <Txt x="484" y={y + 6} size="11" cls="fd" anchor="end">{s.lot}</Txt>
              <rect x="354" y={y + 14} width="128" height="8" className="fd2" />
              <rect x="354" y={y + 14} width={(128 * lv) / 100} height="8" className={lv < 50 ? "fh" : "fo"} />
            </g>
          );
        })}
        <line x1="354" x2="482" y1="296" y2="296" className="sl" strokeWidth="1.5" />
        <Txt x="354" y="320" size="12" cls="fd">Orders</Txt>
        <Txt x="482" y="322" size="26" anchor="end" weight={500}>{orders}</Txt>
        <Txt x="354" y="352" size="12" cls="fd">Collected</Txt>
        <Txt x="482" y="386" size="26" anchor="end" weight={500} cls={t > 8600 ? "fo" : "fd"}>{collected.toLocaleString("en-US")}</Txt>
      </Layer>

      {/* receipts during collect */}
      <Layer t={t} a={8400} b={10400}>
        {[0, 1, 2].map((i) => {
          const p = easeOut(seg(t, 8600 + i * 450, 9000 + i * 450));
          return (
            <g key={i} opacity={p} transform={`translate(${STOPS[i].p[0] > 220 ? STOPS[i].p[0] - 128 : STOPS[i].p[0] + 16} ${STOPS[i].p[1] - 40 + (1 - p) * 8})`}>
              <rect width="112" height="24" className="fh" />
              <Txt x="56" y="16" size="11" cls="fb" anchor="middle" weight={500}>paid · receipt</Txt>
            </g>
          );
        })}
      </Layer>

      {/* sync */}
      <Layer t={t} a={10400}>
        <Panel x={340} y={76} w={156} h={324} strokeCls={synced ? "so" : "sl"} />
        <Txt x="354" y="100" size="12" cls="fd">Admin portal</Txt>
        <Txt x="354" y="126" size="14" cls={synced ? "fo" : "fh"} weight={500}>{synced ? "✓ Synced" : `Syncing ${orders} orders`}</Txt>
        {[0, 1, 2, 3].map((i) => {
          const h = [88, 62, 104, 48][i] * easeOut(seg(t, 11900 + i * 140, 12600 + i * 140));
          return <rect key={i} x={356 + i * 32} y={340 - h} width="22" height={h} className={i === 2 ? "fh" : "fd2"} />;
        })}
        <line x1="354" x2="482" y1="340" y2="340" className="sl" strokeWidth="1.5" />
        <Txt x="354" y="366" size="12" cls="fd">Sales by customer</Txt>
        <Txt x="354" y="388" size="12" cls="fd" opacity={seg(t, 12300, 12700)}>Collections · stock · orders</Txt>
        {[0, 1, 2, 3, 4].map((k) => {
          const p = (t * 0.0007 + k * 0.2) % 1;
          const from = truck;
          const x = lerp(from[0], 340, p);
          const y = lerp(from[1], 110, p);
          return <rect key={k} x={x - 4} y={y - 4} width="8" height="8" className="fh" opacity={(synced ? 0 : Math.sin(p * Math.PI)) * seg(t, 10500, 10800)} />;
        })}
      </Layer>
    </g>
  );
}
