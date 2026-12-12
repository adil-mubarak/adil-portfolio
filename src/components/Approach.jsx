import React from "react";
import Reveal from "./Reveal";

const principles = [
  ["Agree on the contract first.", "Inputs, outputs, failure modes and who owns what. Most bugs I fix later were an unclear contract earlier."],
  ["Protect the data.", "Validate at the edge, wrap multi-step changes in transactions, and make writes safe to retry."],
  ["Make failure visible.", "Structured errors, timeouts, bounded work and useful logs beat a silent half-success."],
  ["Leave it easy to run.", "Tests, a short setup guide and simple boundaries, so the next person isn't afraid to change it."],
];

export default function Approach() {
  return (
    <section className="section" id="approach" aria-labelledby="approach-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="approach-title">How I work</h2>
        </Reveal>
        <ol className="principles">
          {principles.map(([title, text], index) => (
            <Reveal as="li" key={title} delay={index * 60}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
