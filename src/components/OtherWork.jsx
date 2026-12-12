import React from "react";
import Reveal from "./Reveal";

const repos = [
  ["panel-reader-backend", "A pipeline that imports comics, manga and PDFs, finds the panels, lets a person review them, and exports structured output. Go, SQLite, React, a Python AI service and Docker Compose."],
  ["Discount_Engine", "A small Go service that picks the best fixed or percentage discount for an order. Rule evaluation is kept apart from HTTP and covered by unit tests."],
  ["grpc-demo", "A learning project that walks through unary, server-streaming, client-streaming and bidirectional gRPC."],
];

export default function OtherWork() {
  return (
    <section className="section" id="other" aria-labelledby="other-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="other-title">Open source</h2>
          <p>Things I built on my own time. The code is public.</p>
        </Reveal>
        <ul className="repos">
          {repos.map(([name, text], index) => (
            <Reveal as="li" key={name} delay={index * 60}>
              <a href={`https://github.com/adil-mubarak/${name}`} target="_blank" rel="noreferrer">
                <h3>{name} <span aria-hidden="true">↗</span></h3>
                <p>{text}</p>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
