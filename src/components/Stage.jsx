import React from "react";
import { useTimeline } from "../hooks/useTimeline";
import { seg } from "../anim/helpers";
import { Pipeline } from "./scenes/kit";

/**
 * A "control-room screen" that plays one scene on a scrubbable timeline.
 * `phases` = [{ label, at, note }]; the scene itself is drawn by `children(t)`.
 */
export default function Stage({ title, description, duration, phases, children }) {
  const { ref, t, playing, toggle, replay, seek, canPlay } = useTimeline(duration);
  const active = phases.reduce((acc, p, i) => (t >= p.at ? i : acc), 0);

  return (
    <figure className="stage" ref={ref}>
      <div className="stage-screen">
        <svg viewBox="0 0 520 420" className="stage-svg" role="img" aria-label={description}>
          <defs>
            <pattern id="grid-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.9" className="s-dotfill" />
            </pattern>
          </defs>
          <rect width="520" height="420" className="s-bg" />
          <rect width="520" height="420" fill="url(#grid-dots)" opacity="0.5" />
          <Pipeline phases={phases} t={t} duration={duration} />
          {children(t)}
        </svg>
      </div>

      <div className="stage-rail" role="group" aria-label={`${title} timeline`}>
        {phases.map((phase, i) => {
          const end = i + 1 < phases.length ? phases[i + 1].at : duration;
          return (
            <button
              key={phase.label}
              type="button"
              className="rail-step"
              data-active={i === active}
              data-done={t >= end}
              onClick={() => seek(phase.at + 1)}
              aria-label={`${i + 1}. ${phase.label}`}
              aria-pressed={i === active}
            >
              <i style={{ transform: `scaleX(${seg(t, phase.at, end)})` }} />
              <span><b>{i + 1}</b> {phase.label}</span>
            </button>
          );
        })}
      </div>

      <div className="stage-foot">
        <p className="stage-note"><strong>{phases[active].label}.</strong> {phases[active].note}</p>
        <div className="stage-controls">
          {canPlay && <button type="button" onClick={toggle}>{playing ? "Pause" : "Play"}</button>}
          <button type="button" onClick={replay}>Replay</button>
        </div>
      </div>
      <figcaption className="stage-legal">Illustrative walkthrough. Data is made up.</figcaption>
    </figure>
  );
}
