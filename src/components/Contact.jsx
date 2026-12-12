import React from "react";
import Reveal from "./Reveal";

const EMAIL = "aadilmubarake@gmail.com";

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal>
          <h2 id="contact-title">Got a backend that needs <span className="mark">building?</span></h2>
          <p className="contact-lede">I&apos;m looking for a Go or backend role with an international or remote team. Email is the quickest way to reach me.</p>
          <a className="contact-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="contact-links">
            <a href="https://www.linkedin.com/in/adil-mubarak/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/adil-mubarak" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="/cv.pdf" download>Download CV</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
