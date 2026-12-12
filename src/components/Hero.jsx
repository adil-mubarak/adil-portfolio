import React from "react";
import RequestLog from "./RequestLog";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <p className="hero-kicker">Adil Mubarak · Backend developer · Kerala, India</p>
        <h1 id="hero-title">
          Here&apos;s how the software I build <span className="mark">works.</span>
        </h1>
        <div className="hero-row">
          <div className="hero-copy">
            <p className="lede">
              I write Go at Texol, on a distribution platform (orders, deliveries and field sales), an assessment
              platform, and on an AI analytics product called Entaura. Six systems below, each
              explained as a short animation.
            </p>
            <p className="hero-links">
              <a className="btn" href="#work">See how they work ↓</a>
              <a href="/cv.pdf" download>CV</a>
              <a href="https://github.com/adil-mubarak" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/adil-mubarak/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </p>
            <p className="hero-status"><span className="dot" aria-hidden="true" /> Open to remote and international teams</p>
          </div>
          <RequestLog />
        </div>
      </div>
    </section>
  );
}
