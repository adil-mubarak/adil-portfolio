import React from "react";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <p className="hero-meta">Adil Mubarak · Backend developer · Kerala, India</p>
        <h1 id="hero-title">
          I build the backend that <em>SaaS products</em> run&nbsp;on.
        </h1>
        <div className="hero-foot">
          <p className="hero-lede">
            I write Go at Texol. Since February 2025 I&apos;ve worked on three products
            that are used every day: an analytics assistant, a field-sales platform and an
            assessment platform. Below is what each one does and the part I built.
          </p>
          <div className="hero-links">
            <a className="link-strong" href="#work">See the work ↓</a>
            <a href="/cv.pdf" download>Download CV</a>
            <a href="https://github.com/adil-mubarak" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/adil-mubarak/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <p className="hero-status"><span className="dot" aria-hidden="true" /> Open to remote and international teams</p>
      </div>
    </section>
  );
}
