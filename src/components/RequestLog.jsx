import React, { useEffect, useState } from "react";

// Sample traffic from the kinds of systems described below. Statuses are the point:
// a good backend answers "no" clearly.
const LINES = [
  ["POST", "/v1/purchase-orders", 201, 41, ""],
  ["GET", "/v1/reports/consolidated", 200, 118, ""],
  ["POST", "/v1/otp/send", 429, 3, "retry in 60s"],
  ["PUT", "/v1/targets/812", 409, 22, "overlaps target"],
  ["POST", "/webhooks/payments", 200, 57, ""],
  ["GET", "/api/kbs/7/documents", 403, 6, "no grant"],
  ["POST", "/v1/goods-receipts", 201, 63, ""],
  ["GET", "/v1/stock/lots", 200, 34, ""],
  ["POST", "/v1/monitors", 201, 88, ""],
];
const VISIBLE = 7;

const pick = (start) => Array.from({ length: VISIBLE }, (_, i) => LINES[(start + i) % LINES.length]);

export default function RequestLog() {
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => {
      if (!document.hidden) setStart((s) => s + 1);
    }, 1300);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="log" role="img" aria-label="Sample backend request log with status codes">
      <p className="log-title">Request log <span>sample</span></p>
      <ol>
        {pick(start).map(([method, path, code, ms, why], i) => (
          <li key={start + i} className={code >= 400 ? "is-bad" : ""} style={{ "--i": i }}>
            <b>{method}</b>
            <span className="log-path">{path}</span>
            <em>{code}</em>
            <small>{why || `${ms}ms`}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}
