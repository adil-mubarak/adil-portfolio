import React, { useEffect, useRef } from "react";
import ChatPanel from "./ChatPanel";
import { useChat } from "../hooks/useChat";

/** The chat widget: a launcher button bottom-right that opens a docked panel (a sheet on phones). */
export default function ChatDock() {
  const { open, setOpen } = useChat();
  const launcher = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const onKey = (e) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (wasOpen.current) launcher.current?.focus();
    return undefined;
  }, [open, setOpen]);

  return (
    <>
      <button ref={launcher} type="button" className="launcher" data-hidden={open} onClick={() => setOpen(true)} aria-label="Open chat: ask about Adil" tabIndex={open ? -1 : 0}>
        <span className="launcher-icon" aria-hidden="true">AI</span>
        <span className="launcher-text">Ask about Adil</span>
      </button>
      {open && (
        <div className="dock" role="dialog" aria-modal="false" aria-label="Ask about Adil">
          <button type="button" className="dock-close" onClick={() => setOpen(false)} aria-label="Close chat">Close</button>
          <ChatPanel id="dock" autoFocus />
        </div>
      )}
    </>
  );
}
