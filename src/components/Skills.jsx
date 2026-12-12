import React from "react";
import Reveal from "./Reveal";

const groups = [
  ["Languages", "Go, SQL, a working knowledge of Python and TypeScript"],
  ["Backend", "REST APIs, Chi, validation, Swagger and OpenAPI, testing"],
  ["Data", "MySQL, Redis, PostgreSQL, schema design, query optimization, Goose migrations"],
  ["Security", "JWT, bcrypt, OTP expiry, token blacklisting, scoped permissions, payment webhooks"],
  ["Delivery", "Docker, Docker Compose, Git, GitHub, GitLab, Linux"],
];

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="skills-title">Skills</h2>
        </Reveal>
        <Reveal as="dl" className="skills">
          {groups.map(([term, text]) => (
            <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
