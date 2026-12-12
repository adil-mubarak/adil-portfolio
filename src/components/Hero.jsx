import React from "react";
import ProfileCard from "./ProfileCard";
import { useChat } from "../hooks/useChat";

const ASK = ["What does Adil do?", "Tell me about the Vanforce order and delivery engine", "Which technologies does Adil use?"];

export default function Hero() {
  const { askAbout, openAsk } = useChat();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <p className="hero-kicker">Adil Mubarak · Backend developer · Kerala, India</p>
        <h1 id="hero-title">
          Hi, I&apos;m Adil. I build <span className="mark">backends in Go.</span>
        </h1>
        <div className="hero-row">
          <div className="hero-copy">
            <p className="lede">
              I&apos;m a backend developer from Kerala, India, writing Go at Texol on a distribution platform, an
              assessment platform and an AI analytics product. Below, six of the systems I&apos;ve worked on each
              play as a short animation.
            </p>
            <p className="hero-links">
              <a className="btn" href="#work">See my work ↓</a>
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
          </div>
          <ProfileCard />
        </div>
      </div>
    </section>
  );
}
