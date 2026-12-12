import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Approach from "./components/Approach";
import OtherWork from "./components/OtherWork";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";
import ScrollProgress from "./components/ScrollProgress";
import ChatDock from "./components/ChatDialog";
import { ChatProvider } from "./hooks/useChat";

function App() {
  useReveal();

  return (
    <ChatProvider>
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Approach />
        <OtherWork />
        <Contact />
      </main>
      <Footer />
      <ChatDock />
    </div>
    </ChatProvider>
  );
}

export default App;
