import React from "react";
import Stage from "../Stage";

const stops = [
  { x: 44, y: 150, label: "Stop 1" },
  { x: 128, y: 70, label: "Stop 2" },
  { x: 220, y: 128, label: "Stop 3" },
  { x: 312, y: 46, label: "Stop 4" },
];
const route = stops.map((s, i) => `${i === 0 ? "M" : "L"}${s.x} ${s.y}`).join(" ");
const stock = [100, 76, 54, 33, 33];
const orders = [0, 1, 2, 3, 3];

export default function VanforceStage() {
  return (
    <Stage
      label="A van-sales day, end to end · illustrative"
      description="A salesperson follows a route, captures an order at each stop, van stock drops in real time, and the day syncs to the backend."
      total={6}
      interval={1050}
    >
      {(step) => {
        const at = Math.min(Math.max(step - 1, 0), 3);
        const stockNow = stock[Math.min(Math.max(step - 1, 0), 4)];
        const ordersNow = orders[Math.min(Math.max(step - 1, 0), 4)];
        return (
          <div className="van">
            <svg viewBox="0 0 356 190" className="van-svg">
              <path d={route} pathLength="1" className="van-route" data-on={step >= 1} />
              {stops.map((stop, i) => (
                <g key={stop.label} className="van-stop" data-on={step >= 1} data-done={step >= i + 2}>
                  <circle cx={stop.x} cy={stop.y} r="9" className="van-stop-ring" />
                  <circle cx={stop.x} cy={stop.y} r="3.5" className="van-stop-dot" />
                  <text x={stop.x} y={stop.y + 24} textAnchor="middle">{stop.label}</text>
                </g>
              ))}
              {stops.map((stop, i) => (
                <g key={`o-${stop.label}`} className="van-order" data-on={step >= i + 2} transform={`translate(${i === stops.length - 1 ? stop.x - 64 : stop.x + 12},${stop.y - 26})`}>
                  <rect width="52" height="17" rx="2" />
                  <text x="26" y="12" textAnchor="middle">order ✓</text>
                </g>
              ))}
              <g className="van-truck" data-on={step >= 1} style={{ transform: `translate(${stops[at].x}px, ${stops[at].y - 2}px) scale(1.35)` }}>
                <rect x="-11" y="-7" width="16" height="12" rx="2" />
                <rect x="6" y="-3" width="7" height="8" rx="1.5" />
                <circle cx="-5" cy="7" r="2.5" />
                <circle cx="8" cy="7" r="2.5" />
              </g>
            </svg>

            <div className="van-panel">
              <div className="van-meter">
                <span>Van stock</span>
                <div className="van-track"><i style={{ width: `${stockNow}%` }} /></div>
                <b>{stockNow}%</b>
              </div>
              <div className="van-kpis">
                <div><b>{ordersNow}</b><span>orders captured</span></div>
                <div data-on={step >= 6}><b>{step >= 6 ? "Synced" : "Queued"}</b><span>to the backend</span></div>
              </div>
            </div>
          </div>
        );
      }}
    </Stage>
  );
}
