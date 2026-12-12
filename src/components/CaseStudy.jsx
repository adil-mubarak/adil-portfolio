import React from "react";
import Reveal from "./Reveal";

/** One project: story on the left, an animated walkthrough on the right. */
export default function CaseStudy({ id, kind, name, tagline, intro, built, stack, builtLabel = "What I built", children }) {
  return (
    <Reveal as="article" className="case" id={id} aria-labelledby={`${id}-title`}>
      <div className="case-text">
        <p className="case-kind">{kind}</p>
        <h3 id={`${id}-title`}>{name}</h3>
        <p className="case-tagline">{tagline}</p>
        <p className="case-intro">{intro}</p>
        <h4>{builtLabel}</h4>
        <ul className="case-built">
          {built.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="case-stack"><span>Built with</span> {stack}</p>
      </div>
      <div className="case-stage">{children}</div>
    </Reveal>
  );
}
