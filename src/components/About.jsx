import React from "react";
import Reveal from "./Reveal";

const facts = [
  ["Based in", "Kerala, India"],
  ["Role", "Backend developer, Go"],
  ["At Texol", "Since February 2025"],
  ["Side project", "Panel Reader"],
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="about-title">About me</h2>
        </Reveal>
        <Reveal className="about">
          <div className="about-copy">
            <p className="about-lede">
              I&apos;m Adil, a backend developer from Kerala, India.
            </p>
            <p>
              Since February 2025 I&apos;ve been writing Go at Texol. I work on a distribution platform, an assessment
              platform and an AI analytics product, and I build independent projects like Panel Reader in my own time.
            </p>
            <p>
              I care about backends that stay correct when things go wrong: clear contracts, safe writes and failures
              you can see.
            </p>
            <p className="about-links">
              <a href="#approach">How I work</a>
              <a href="#contact">Get in touch</a>
            </p>
          </div>
          <dl className="about-facts">
            {facts.map(([term, text]) => (
              <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
