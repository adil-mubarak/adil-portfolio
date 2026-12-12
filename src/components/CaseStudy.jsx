import React from "react";
import Reveal from "./Reveal";

/** One project: a big name, the story on the left, and its animated screen on the right. */
export default function CaseStudy({ id, kind, name, tagline, intro, built, stack, link, children }) {
  return (
    <Reveal as="article" className="case" id={id} aria-labelledby={`${id}-title`}>
      <header className="case-head">
        <h3 id={`${id}-title`}>{name}</h3>
        <p className="case-kind">{kind}</p>
      </header>
      <div className="case-body">
        <div className="case-text">
          <p className="case-tagline">{tagline}</p>
          <p className="case-intro">{intro}</p>
          <h4>What I built</h4>
          <ul className="case-built">
            {built.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="case-stack"><span>Built with</span> {stack}</p>
          {link && <a className="case-link" href={link} target="_blank" rel="noreferrer">View the code on GitHub ↗</a>}
        </div>
        <div className="case-stage">{children}</div>
      </div>
    </Reveal>
  );
}
