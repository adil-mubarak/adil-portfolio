import React from "react";

const stack = ["Go", "MySQL", "PostgreSQL", "Redis", "Docker"];

export default function ProfileCard() {
  return (
    <aside className="profile" aria-label="Adil at a glance">
      <div className="profile-top">
        <span className="profile-avatar" aria-hidden="true">AM</span>
        <div>
          <p className="profile-name">Adil Mubarak</p>
          <p className="profile-role">Backend developer at Texol</p>
        </div>
      </div>
      <dl className="profile-facts">
        <div><dt>Based in</dt><dd>Kerala, India</dd></div>
        <div><dt>At Texol</dt><dd>Writing Go since February 2025</dd></div>
        <div><dt>Working on</dt><dd>Vanforce, TSEEP and Entaura</dd></div>
        <div><dt>Side project</dt><dd>Panel Reader, a comic and manga reader</dd></div>
      </dl>
      <ul className="profile-stack" aria-label="Main tools">
        {stack.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </aside>
  );
}
