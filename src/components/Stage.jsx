import React from "react";
import { useStage } from "../hooks/useStage";

/** Frame for an animated, illustrative walkthrough. `children` receives the current step. */
export default function Stage({ label, description, total, interval, hold, children }) {
  const { ref, step, replay } = useStage(total, interval, hold);
  return (
    <figure className="stage" ref={ref}>
      <div className="stage-body" role="img" aria-label={description}>
        {children(step)}
      </div>
      <figcaption className="stage-caption">
        <span>{label}</span>
        <button type="button" onClick={replay}>Replay</button>
      </figcaption>
    </figure>
  );
}
