import React from "react";
import RequestLog from "./RequestLog";
import { useChat } from "../hooks/useChat";

const ASK = ["What does Adil do?", "Tell me about the Vanforce order and delivery engine", "Is he open to remote roles?"];

export default function Hero() {
  const { askAbout, openAsk } = useChat();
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
              <button type="button" className="hero-ask" onClick={openAsk}>Ask my AI ↗</button>
              <a href="/cv.pdf" download>CV</a>
              <a href="https://github.com/adil-mubarak" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/adil-mubarak/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </p>
            <div className="try">
              <p>Try asking</p>
              <ul>
                {ASK.map((q) => <li key={q}><button type="button" onClick={() => askAbout(q)}>{q}</button></li>)}
              </ul>
            </div>
            <p className="hero-status"><span className="dot" aria-hidden="true" /> Open to remote and international teams</p>
          </div>
          <RequestLog />
        </div>
      </div>
    </section>
  );
}
