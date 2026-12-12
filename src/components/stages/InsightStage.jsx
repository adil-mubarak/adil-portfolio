import React from "react";
import Stage from "../Stage";

const bars = [
  ["North", 78],
  ["South", 52],
  ["East", 91],
  ["West", 36],
];

export default function InsightStage() {
  return (
    <Stage
      label="A question becomes a certified answer · illustrative data"
      description="A user asks for net sales by region. The agent picks a certified metric, the semantic layer writes the SQL, golden checks confirm the numbers, and the answer is drawn as a chart."
      total={5}
      interval={1150}
    >
      {(step) => (
        <div className="ins">
          <div className="ins-ask" data-on={step >= 1}>
            <span className="ins-who">You</span>
            <p>Net sales by region for last month?</p>
          </div>

          <div className="ins-row" data-on={step >= 2}>
            <span className="ins-step">1 · Agent picks from a closed vocabulary</span>
            <div className="ins-chips">
              <code>metric: net_sales</code>
              <code>by: region</code>
              <code>period: last_month</code>
            </div>
          </div>

          <div className="ins-row" data-on={step >= 3}>
            <span className="ins-step">2 · Semantic layer writes the SQL</span>
            <pre className="ins-sql">{`SELECT region, sum(net_sales)
FROM marts.sales
WHERE month = last_month
GROUP BY region`}</pre>
          </div>

          <div className="ins-row" data-on={step >= 4}>
            <span className="ins-step">3 · Checked against golden answers</span>
            <span className="ins-ok">Contracts, tests and golden checks passed</span>
          </div>

          <div className="ins-chart" data-on={step >= 5} aria-hidden="true">
            {bars.map(([name, value], i) => (
              <div className="ins-bar" key={name}>
                <i style={{ "--h": `${value}%`, "--d": `${i * 90}ms` }} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Stage>
  );
}
