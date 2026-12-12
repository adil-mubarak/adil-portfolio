import React from "react";
import Stage from "../Stage";

// A metric that drifts, then breaches the threshold.
const points = "M14 150 L52 142 L90 146 L128 130 L166 134 L204 112 L242 84 L280 52 L318 36";
const THRESHOLD_Y = 70;
const BREACH = [262, THRESHOLD_Y];
const channels = ["Slack", "Telegram", "Mobile push", "Email"];

export default function WatchStage() {
  return (
    <Stage
      label="A plain-language rule becomes an alert · illustrative"
      description="A user describes a rule in chat. Watch tracks the metric, the line crosses the threshold, an alert is created and sent to notification channels."
      total={6}
      interval={1100}
    >
      {(step) => (
        <div className="wat">
          <div className="wat-rule" data-on={step >= 1}>
            <span className="wat-who">Rule</span>
            <p>&ldquo;Tell me if the return rate goes above 8%.&rdquo;</p>
          </div>

          <svg viewBox="0 0 340 176" className="wat-svg">
            <line x1="14" x2="326" y1="160" y2="160" className="wat-axis" />
            <line x1="14" x2="326" y1={THRESHOLD_Y} y2={THRESHOLD_Y} className="wat-threshold" data-on={step >= 1} />
            <text x="14" y={THRESHOLD_Y - 6} textAnchor="start" className="wat-label" data-on={step >= 1}>threshold 8%</text>
            <path d={points} pathLength="1" className="wat-line" data-on={step >= 2} />
            <g data-on={step >= 4} className="wat-breach">
              <circle cx={BREACH[0]} cy={BREACH[1]} r="14" className="wat-pulse" />
              <circle cx={BREACH[0]} cy={BREACH[1]} r="5" className="wat-point" />
            </g>
          </svg>

          <div className="wat-alert" data-on={step >= 5}>
            <strong>Alert · return rate above 8%</strong>
            <span>Monitor: Returns watch · needs review</span>
          </div>

          <ul className="wat-channels" aria-hidden="true">
            {channels.map((name, i) => (
              <li key={name} data-on={step >= 6} style={{ transitionDelay: `${i * 140}ms` }}>{name}</li>
            ))}
          </ul>
        </div>
      )}
    </Stage>
  );
}
