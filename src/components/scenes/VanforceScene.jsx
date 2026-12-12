import React from "react";
import { seg, easeOut } from "../../anim/helpers";
import { Check, Layer, Txt } from "./kit";

export const vanDuration = 15200;
export const vanPhases = [
  { label: "Capture", at: 0, note: "Orders arrive from the admin portal, the sales app and the customer app, and sit as confirmed, waiting for delivery." },
  { label: "Plan", at: 3200, note: "A delivery run for one route and date takes the orders in stop sequence. Load suggestions are auto-confirmed." },
  { label: "Dispatch", at: 6800, note: "The run moves Draft, Planned, Ready, Dispatched. Each step locks what can still change." },
  { label: "Deliver", at: 9000, note: "At each stop the rep delivers in full, cancels the lines that cannot ship, or records a failed delivery." },
  { label: "Settle", at: 12600, note: "Invoices cover what was actually delivered, payments are collected, and the failed order goes back to pending." },
];

const ROWS = [
  { code: "ORD-1041", name: "Corner Mart", lines: "4 lines" },
  { code: "ORD-1042", name: "Green Grocers", lines: "5 lines" },
  { code: "ORD-1043", name: "Hilltop Stores", lines: "3 lines" },
];
const SOURCES = ["Admin portal", "Sales app", "Customer app"];
const ROW_Y = [84, 166, 248];
const CONFIRM_AT = [700, 1400, 2100];
const ASSIGN_AT = [4300, 4800, 5300];
const OUTCOME_AT = [9600, 10700, 11800];
const INVOICE_AT = [13000, 13500];

function chip(i, t) {
  if (i < 2 && t >= INVOICE_AT[i]) return ["INVOICED", "fo"];
  if (i === 2 && t >= 13000) return ["RESCHEDULED", "fd"];
  if (t >= OUTCOME_AT[i]) return [["DELIVERED", "PARTIAL · 2 of 5 lines", "FAILED · shop closed"][i], i === 0 ? "fo" : "fh"];
  if (t >= 8600) return ["OUT FOR DELIVERY", "fk"];
  if (t >= ASSIGN_AT[i]) return [`ASSIGNED · stop ${i + 1}`, "fk"];
  if (t >= CONFIRM_AT[i] + 350) return ["CONFIRMED", "fd"];
  return null;
}

const FOOT = [
  [0, "Orders wait as confirmed until they are planned."],
  [3200, "Assigned orders keep their stop order."],
  [6800, "Quantities lock once the run is ready."],
  [9000, "Every outcome updates the order, not just the run."],
  [12600, "Failed deliveries return to the pending list."],
];

export default function VanforceScene({ t }) {
  const foot = FOOT.reduce((acc, [at, s]) => (t >= at ? s : acc), FOOT[0][1]);
  const steps = ["Draft", "Planned", "Ready", "Dispatched"];
  const stepAt = [6900, 7500, 8100, 8700];
  const completion = Math.round(
    100 * ((easeOut(seg(t, OUTCOME_AT[0], OUTCOME_AT[0] + 500)) * 1 + easeOut(seg(t, OUTCOME_AT[1], OUTCOME_AT[1] + 500)) * 0.6) / 3)
  );

  return (
    <g>
      {/* left column: the three orders, present all the way through */}
      {ROWS.map((r, i) => {
        const appear = easeOut(seg(t, CONFIRM_AT[i] - 300, CONFIRM_AT[i] + 250));
        const c = chip(i, t);
        const y = ROW_Y[i];
        return (
          <g key={r.code} opacity={appear} transform={`translate(${(1 - appear) * -24} 0)`}>
            <rect x="24" y={y} width="236" height="72" className="fp sl" strokeWidth="1.5" />
            <Txt x="38" y={y + 22} size="11" cls="fd">{r.code}</Txt>
            <Txt x="246" y={y + 22} size="11" cls="fd" anchor="end">{r.lines}</Txt>
            <Txt x="38" y={y + 42} size="14">{r.name}</Txt>
            {c && <Txt x="38" y={y + 62} size="11" cls={c[1]} weight={500}>{c[0]}</Txt>}
          </g>
        );
      })}
      <Txt x="24" y="350" size="12" cls="fd">{foot}</Txt>

      {/* right column: what the engine is doing in this phase */}
      <Layer t={t} a={0} b={3200}>
        <Txt x="282" y="98" size="12" cls="fd">Where orders come from</Txt>
        {SOURCES.map((s, i) => {
          const on = seg(t, CONFIRM_AT[i] - 300, CONFIRM_AT[i] + 100);
          return (
            <g key={s} opacity={0.35 + 0.65 * on}>
              <rect x="282" y={116 + i * 44} width="214" height="34" className="fp sl" strokeWidth="1.5" />
              <Txt x="296" y={138 + i * 44} size="13">{s}</Txt>
              <Txt x="482" y={138 + i * 44} size="11" cls="fo" anchor="end" opacity={on}>received</Txt>
            </g>
          );
        })}
        <Txt x="282" y="272" size="12" cls="fd">Codes and permissions are</Txt>
        <Txt x="282" y="290" size="12" cls="fd">generated server-side.</Txt>
      </Layer>

      <Layer t={t} a={3200} b={6800}>
        <rect x="282" y="84" width="214" height="236" className="fp sl" strokeWidth="1.5" />
        <Txt x="296" y="108" size="12" cls="fd">Delivery run</Txt>
        <Txt x="296" y="134" size="15">Route 4 · Tuesday</Txt>
        <line x1="296" x2="482" y1="152" y2="152" className="sl" strokeWidth="1.5" />
        {ROWS.map((r, i) => {
          const p = easeOut(seg(t, ASSIGN_AT[i] - 200, ASSIGN_AT[i] + 250));
          return (
            <g key={r.code} opacity={p} transform={`translate(0 ${(1 - p) * 8})`}>
              <circle cx="304" cy={178 + i * 30} r="10" className="fh" />
              <Txt x="304" y={182 + i * 30} size="11" cls="fb" anchor="middle" weight={500}>{i + 1}</Txt>
              <Txt x="324" y={182 + i * 30} size="13">{r.name}</Txt>
            </g>
          );
        })}
        <g opacity={seg(t, 5700, 6000)}>
          <Check x={303} y={278} progress={seg(t, 5700, 6000)} />
          <Txt x="320" y="283" size="12" cls="fo">Load auto-confirmed</Txt>
        </g>
      </Layer>

      <Layer t={t} a={6800} b={9000}>
        <Txt x="282" y="98" size="12" cls="fd">Run status</Txt>
        {steps.map((s, i) => {
          const on = t >= stepAt[i];
          const y = 124 + i * 48;
          return (
            <g key={s}>
              {i > 0 && <line x1="298" x2="298" y1={y - 38} y2={y - 8} className={on ? "sh" : "sl"} strokeWidth="2" />}
              <circle cx="298" cy={y} r="8" className={on ? "fh" : "fp"} stroke="var(--s-line)" strokeWidth="1.5" />
              <Txt x="320" y={y + 5} size="14" cls={on ? "fk" : "fd"}>{s}</Txt>
            </g>
          );
        })}
        <Txt x="496" y="221" size="11" cls="fd" anchor="end" opacity={seg(t, 8100, 8400)}>stock set aside</Txt>
      </Layer>

      <Layer t={t} a={9000} b={12600}>
        <Txt x="282" y="98" size="12" cls="fd">At the door</Txt>
        {[
          ["Stop 1", "Delivered in full", "fo"],
          ["Stop 2", "3 lines cancelled", "fh"],
          ["Stop 3", "Failed, reason saved", "fh"],
        ].map(([a, b, cls], i) => {
          const p = easeOut(seg(t, OUTCOME_AT[i], OUTCOME_AT[i] + 350));
          return (
            <g key={a} opacity={p} transform={`translate(0 ${(1 - p) * 8})`}>
              <rect x="282" y={112 + i * 50} width="214" height="42" className="fp sl" strokeWidth="1.5" />
              <Txt x="296" y={130 + i * 50} size="11" cls="fd">{a}</Txt>
              <Txt x="296" y={146 + i * 50} size="13" cls={cls}>{b}</Txt>
            </g>
          );
        })}
        <Txt x="282" y="284" size="12" cls="fd">Run completion</Txt>
        <Txt x="496" y="284" size="12" anchor="end">{completion}%</Txt>
        <rect x="282" y="294" width="214" height="8" className="fd2" />
        <rect x="282" y="294" width={(214 * completion) / 100} height="8" className="fo" />
      </Layer>

      <Layer t={t} a={12600}>
        <Txt x="282" y="98" size="12" cls="fd">Invoices</Txt>
        {[
          ["INV-2207", "6,200", INVOICE_AT[0]],
          ["INV-2208", "3,100", INVOICE_AT[1]],
        ].map(([n, amt, at], i) => {
          const p = easeOut(seg(t, at, at + 350));
          return (
            <g key={n} opacity={p} transform={`translate(0 ${(1 - p) * 8})`}>
              <rect x="282" y={112 + i * 46} width="214" height="38" className="fp sl" strokeWidth="1.5" />
              <Txt x="296" y={136 + i * 46} size="13">{n}</Txt>
              <Txt x="482" y={136 + i * 46} size="13" cls="fo" anchor="end">{amt}</Txt>
            </g>
          );
        })}
        <g opacity={seg(t, 13900, 14200)}>
          <Txt x="282" y="224" size="12" cls="fd">Collected</Txt>
          <Txt x="496" y="226" size="20" anchor="end" weight={500} cls="fo">9,300</Txt>
        </g>
        <g opacity={seg(t, 14400, 14700)}>
          <Check x={290} y={276} progress={seg(t, 14400, 14700)} />
          <Txt x="308" y="281" size="12" cls="fo">Synced to admin reports</Txt>
        </g>
      </Layer>
    </g>
  );
}
