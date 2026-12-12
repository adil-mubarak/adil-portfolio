import React from "react";
import Reveal from "./Reveal";

const points = [
  ["Go services", "Layered REST APIs with repository and service boundaries across Vanforce and TSEEP, including Vanforce's order and delivery engine."],
  ["Data you can trust", "Reusable MySQL queries, migrations, transactions, and rules like overlap validation and parent-child limits."],
  ["Tenant safety", "Organization boundaries, scoped role permissions and access checks that fail closed."],
  ["Money and integrations", "Payment webhooks, referrals, exports, and external HTTP and JSON services with timeouts and retries."],
  ["Background work", "Schedulers for reminders, attendance and renewals, load and sales suggestions, plus Redis caching and rate limiting."],
  ["Entaura", "Access control, monitor creation, and the Ask and Watch integrations in an LLM-backed analytics product."],
];

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="experience-title">Experience</h2>
        </Reveal>
        <Reveal className="job">
          <div className="job-side">
            <h3>Backend Developer</h3>
            <p>Texol</p>
            <time dateTime="2025-02">February 2025 to present</time>
          </div>
          <div className="job-main">
            <p className="job-lede">
              Go backends for two SaaS products, plus an LLM-backed analytics platform in Python and React.
            </p>
            <dl className="job-points">
              {points.map(([term, text]) => (
                <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
