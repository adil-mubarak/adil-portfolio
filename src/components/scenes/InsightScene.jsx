import React from "react";
import { seg, easeOut, typed, glyph, lerp } from "../../anim/helpers";
import { AREA, Check, Layer, Panel, Spinner, Txt } from "./kit";

export const insightDuration = 12600;
export const insightPhases = [
  { label: "Ask", at: 0, note: "A question in plain words. No SQL, no table names." },
  { label: "Choose", at: 2300, note: "The agent can only pick certified metrics, dimensions and periods from a closed list. It can't invent one or touch raw tables." },
  { label: "Compile", at: 4900, note: "A semantic layer, not the model, writes the SQL from the parts that were chosen." },
  { label: "Verify", at: 7100, note: "A build must pass contracts, tests and golden checks before the live data slot switches over." },
  { label: "Answer", at: 9200, note: "The chart is drawn from the query result, so the numbers are never model-written." },
];

const QUESTION = "Net sales by region for last month?";
const COLUMNS = [
  { title: "METRIC", items: ["net_sales", "gross_margin", "returns_rate", "order_count", "stock_days"], pick: 0, at: 3000 },
  { title: "DIMENSION", items: ["region", "product", "customer", "salesperson"], pick: 0, at: 3600 },
  { title: "PERIOD", items: ["last_month", "this_quarter", "ytd"], pick: 0, at: 4200 },
];
const SQL = ["SELECT region,", "  sum(net_sales)", "FROM marts.sales", "WHERE month = last_month", "GROUP BY region"];
const CHECKS = ["Contracts", "dbt tests", "Schema check", "Golden checks"];
const BARS = [
  { name: "North", v: 78.4 },
  { name: "South", v: 51.9 },
  { name: "East", v: 91.2 },
  { name: "West", v: 36.3 },
];

function SqlLine({ text }) {
  const parts = text.split(/(SELECT|FROM|WHERE|GROUP BY)/);
  return parts.map((part, i) => (/^(SELECT|FROM|WHERE|GROUP BY)$/.test(part) ? <tspan key={i} className="fh">{part}</tspan> : <tspan key={i}>{part}</tspan>));
}

export default function InsightScene({ t }) {
  const q = typed(QUESTION, seg(t, 300, 1700));
  const caretOn = Math.floor(t / 450) % 2 === 0 && t < 2200;

  // Compile: type SQL across all lines
  const total = SQL.join("").length;
  const shown = Math.floor(seg(t, 5300, 6700) * total);
  let left = shown;
  const sqlLines = SQL.map((line) => {
    const take = Math.max(0, Math.min(line.length, left));
    left -= line.length;
    return line.slice(0, take);
  });
  const strike = seg(t, 6400, 6900);

  const switched = easeOut(seg(t, 8700, 9000));

  return (
    <g>
      {/* 1 Ask */}
      <Layer t={t} a={0} b={2300}>
        <Panel x={AREA.x} y={92} w={AREA.w} h={250} />
        <Txt x={40} y={118} size={12} cls="fd">Insight · Sales knowledge base</Txt>
        <rect x="116" y="146" width="364" height="48" className="bubble" />
        <Txt x="132" y="176" size="15">{q}</Txt>
        {caretOn && <rect x={132 + q.length * glyph(15)} y="162" width="2" height="18" className="fh" />}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={46 + i * 14} cy="240" r="3.5" className="fd" opacity={seg(t, 1700, 1900) * (0.35 + 0.65 * Math.abs(Math.sin(t / 220 - i * 0.8)))} />
        ))}
        <Txt x="100" y="244" size="13" cls="fd" opacity={seg(t, 1700, 2000)}>Choosing certified metrics…</Txt>
      </Layer>

      {/* 2 Choose */}
      <Layer t={t} a={2300} b={4900}>
        {COLUMNS.map((col, c) => {
          const x = 24 + c * 162;
          const picked = seg(t, col.at, col.at + 260);
          return (
            <g key={col.title}>
              <Txt x={x} y={102} size={12} cls="fd">{col.title}</Txt>
              {col.items.map((item, i) => {
                const y = 114 + i * 36;
                const isPick = i === col.pick;
                const dim = isPick ? 1 : 1 - 0.55 * picked;
                return (
                  <g key={item} opacity={dim}>
                    <rect x={x} y={y} width="148" height="30" className="fp sl" strokeWidth="1.5" />
                    {isPick && <rect x={x} y={y} width="148" height="30" className="fh" opacity={picked} />}
                    <Txt x={x + 12} y={y + 20} size={13} cls={isPick && picked > 0.5 ? "fb" : "fk"}>{item}</Txt>
                  </g>
                );
              })}
            </g>
          );
        })}
        <Txt x="24" y="346" size="13" cls="fd" opacity={seg(t, 4300, 4700)}>Closed vocabulary. The agent picks, it can&apos;t invent.</Txt>
      </Layer>

      {/* 3 Compile */}
      <Layer t={t} a={4900} b={7100}>
        {["net_sales", "region", "last_month"].map((chip, i) => (
          <g key={chip} opacity={seg(t, 5000 + i * 120, 5250 + i * 120)} transform={`translate(0 ${lerp(8, 0, easeOut(seg(t, 5000 + i * 120, 5300 + i * 120)))})`}>
            <rect x="24" y={104 + i * 40} width="132" height="30" className="fp sh" strokeWidth="1.5" />
            <Txt x="38" y={124 + i * 40} size="13">{chip}</Txt>
          </g>
        ))}
        <path d="M160 154 L194 154" className="sd" strokeWidth="1.5" fill="none" strokeDasharray="4 4" pathLength="1" strokeDashoffset={1 - seg(t, 5200, 5500)} />
        <Panel x={200} y={92} w={296} h={196} />
        <Txt x="214" y="114" size="12" cls="fd">semantic layer writes this</Txt>
        {sqlLines.map((line, i) => (
          <Txt key={i} x="214" y={146 + i * 26} size="14"><SqlLine text={line} /></Txt>
        ))}
        <Txt x="24" y="320" size="12" cls="fd">Not this</Txt>
        <Txt x="24" y="342" size="14" cls="fd">text-to-SQL on raw tables</Txt>
        <line x1="24" x2={24 + 25 * glyph(14) * strike} y1="338" y2="338" className="sh" strokeWidth="2.4" />
      </Layer>

      {/* 4 Verify */}
      <Layer t={t} a={7100} b={9200}>
        {CHECKS.map((name, i) => {
          const start = 7300 + i * 400;
          const done = seg(t, start + 300, start + 520);
          const y = 118 + i * 52;
          return (
            <g key={name} opacity={seg(t, start - 100, start + 100)}>
              <rect x="24" y={y - 24} width="270" height="40" className="fp sl" strokeWidth="1.5" />
              {done < 1 ? <Spinner x={48} y={y - 4} t={t} /> : <Check x={48} y={y - 4} progress={done} />}
              <Txt x="70" y={y + 1} size="14">{name}</Txt>
              <Txt x="282" y={y + 1} size="12" cls={done >= 1 ? "fo" : "fd"} anchor="end">{done >= 1 ? "passed" : "running"}</Txt>
            </g>
          );
        })}
        <Txt x="326" y="100" size="12" cls="fd">Data slots</Txt>
        <rect x="326" y="112" width="170" height="82" className="fp" strokeWidth="2" stroke={switched > 0.5 ? "var(--s-line)" : "var(--s-ok)"} />
        <Txt x="340" y="138" size="14">marts_a</Txt>
        <Txt x="340" y="160" size="12" cls={switched > 0.5 ? "fd" : "fo"}>{switched > 0.5 ? "previous" : "live"}</Txt>
        <rect x="326" y="212" width="170" height="82" className="fp" strokeWidth="2" strokeDasharray={switched > 0.5 ? undefined : "5 4"} stroke={switched > 0.5 ? "var(--s-ok)" : "var(--s-dim)"} />
        <Txt x="340" y="238" size="14">marts_b</Txt>
        <Txt x="340" y="260" size="12" cls={switched > 0.5 ? "fo" : "fd"}>{switched > 0.5 ? "live" : "new build"}</Txt>
        <path d="M411 198 L411 208" className="sh" strokeWidth="2" fill="none" opacity={seg(t, 8500, 8700)} />
        <Txt x="24" y="350" size="13" cls="fd" opacity={seg(t, 8700, 9000)}>Users only ever see a build that passed.</Txt>
      </Layer>

      {/* 5 Answer */}
      <Layer t={t} a={9200}>
        <Txt x="24" y="96" size="13" cls="fd">Net sales by region · last month · thousands</Txt>
        <line x1="24" x2="496" y1="340" y2="340" className="sl" strokeWidth="1.5" />
        {BARS.map((bar, i) => {
          const p = easeOut(seg(t, 9400 + i * 140, 10200 + i * 140));
          const h = bar.v * 2.25 * p;
          const cx = 83 + i * 118;
          const hot = bar.name === "East";
          return (
            <g key={bar.name}>
              <rect x={cx - 34} y={340 - h} width="68" height={h} className={hot ? "fh" : "fd2"} />
              <Txt x={cx} y={340 - h - 8} size="14" anchor="middle" cls={hot ? "fh" : "fk"} opacity={seg(t, 9500 + i * 140, 9900 + i * 140)}>{(bar.v * p).toFixed(1)}</Txt>
              <Txt x={cx} y="360" size="13" anchor="middle" cls="fd">{bar.name}</Txt>
            </g>
          );
        })}
        <Txt x="24" y="394" size="15" cls="fk">{typed("East led last month with 91.2k.", seg(t, 10700, 11700))}</Txt>
      </Layer>
    </g>
  );
}
