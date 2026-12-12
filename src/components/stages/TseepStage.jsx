import React from "react";
import Stage from "../Stage";

const axes = ["Logic", "Reasoning", "Memory", "Problem solving", "Language"];
const values = [0.74, 0.92, 0.6, 0.82, 0.68];
const C = 100;
const R = 72;

const point = (i, scale) => {
  const angle = (-90 + (360 / axes.length) * i) * (Math.PI / 180);
  return [C + Math.cos(angle) * R * scale, C + Math.sin(angle) * R * scale];
};
const poly = (scales) => scales.map((s, i) => point(i, s).map((n) => n.toFixed(1)).join(",")).join(" ");

export default function TseepStage() {
  const done = 40;
  return (
    <Stage
      label="From answers to an intelligence report · illustrative"
      description="A candidate answers multiple-choice questions, the scores plot onto a profile, the strongest areas are highlighted, and a PDF report is generated."
      total={5}
      interval={1150}
    >
      {(step) => {
        const answered = step === 0 ? 0 : step === 1 ? 18 : done;
        return (
          <div className="tse">
            <div className="tse-test">
              <span>Assessment</span>
              <div className="tse-track"><i style={{ width: `${(answered / done) * 100}%` }} /></div>
              <b>{answered}/{done}</b>
            </div>

            <div className="tse-main">
              <svg viewBox="-26 -6 252 212" className="tse-radar">
                {[0.25, 0.5, 0.75, 1].map((ring) => (
                  <polygon key={ring} points={poly(axes.map(() => ring))} className="tse-ring" />
                ))}
                {axes.map((name, i) => {
                  const [x, y] = point(i, 1);
                  const [lx, ly] = point(i, 1.22);
                  return (
                    <g key={name}>
                      <line x1={C} y1={C} x2={x} y2={y} className="tse-spoke" />
                      <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className={`tse-axis ${step >= 4 && name === "Reasoning" ? "is-top" : ""}`}>{name}</text>
                    </g>
                  );
                })}
                <polygon points={poly(values)} className="tse-shape" data-on={step >= 3} />
                {values.map((v, i) => {
                  const [x, y] = point(i, v);
                  return <circle key={axes[i]} cx={x} cy={y} r="3" className="tse-node" data-on={step >= 3} />;
                })}
              </svg>

              <div className="tse-report" data-on={step >= 5}>
                <div className="tse-page">
                  <i /><i /><i className="short" />
                </div>
                <strong>Report ready</strong>
                <span>Strongest area: Reasoning</span>
                <em>PDF · per candidate or consolidated</em>
              </div>
            </div>
          </div>
        );
      }}
    </Stage>
  );
}
