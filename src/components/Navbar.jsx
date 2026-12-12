import React, { useEffect, useState } from "react";
import { useActiveSection } from "../hooks/useReveal";
import { useChat } from "../hooks/useChat";

const NAV_LINKS = [
  ["About", "about"],
  ["Work", "work"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Approach", "approach"],
  ["Contact", "contact"],
];
const SECTION_IDS = NAV_LINKS.map(([, id]) => id);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { openAsk } = useChat();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    window.localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav-wrap" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Adil Mubarak, back to top">Adil Mubarak</a>

        <div className="nav-links">
          {NAV_LINKS.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>
          ))}
        </div>

        <div className="nav-actions">
          <button className="nav-ask" type="button" onClick={openAsk}>Ask AI</button>
          <button className="text-button" type="button" onClick={toggleTheme} aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}>
            {isDark ? "Light" : "Dark"}
          </button>
          <button className="text-button menu-button" type="button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-controls="mobile-navigation">
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      <div id="mobile-navigation" className="mobile-nav" hidden={!isOpen}>
        {NAV_LINKS.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setIsOpen(false)}>{label}</a>
        ))}
      </div>
    </header>
  );
}
