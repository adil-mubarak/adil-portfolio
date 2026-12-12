import React from "react";
import Stage from "../Stage";

// Chunk blocks of the document, and where they land in "vector space".
const chunks = [
  { y: 44, dots: [[212, 70], [238, 92]] },
  { y: 86, dots: [[298, 64], [262, 128], [312, 112]] },
  { y: 128, dots: [[206, 150], [244, 170], [296, 160]] },
];
const query = [228, 104];
const nearest = new Set(["0-0", "0-1", "2-0"]);

export default function AskStage() {
  return (
    <Stage
      label="A document becomes searchable evidence · illustrative"
      description="An uploaded document is split into chunks, each chunk becomes a vector, a question finds the nearest chunks, and the answer cites them."
      total={5}
      interval={1150}
    >
      {(step) => (
        <div className="ask">
          <svg viewBox="0 0 360 210" className="ask-svg">
            <g className="ask-doc" data-on={step >= 1}>
              <rect x="26" y="26" width="104" height="146" rx="3" className="ask-page" />
              {chunks.map((chunk, i) => (
                <g key={chunk.y} className="ask-chunk" style={{ transform: `translateY(${step >= 2 ? (i - 1) * 6 : 0}px)` }}>
                  <rect x="38" y={chunk.y} width="80" height="34" rx="2" className={`ask-block ${step >= 2 ? "is-split" : ""}`} />
                  <line x1="46" x2="108" y1={chunk.y + 11} y2={chunk.y + 11} className="ask-line" />
                  <line x1="46" x2="96" y1={chunk.y + 20} y2={chunk.y + 20} className="ask-line" />
                  <line x1="46" x2="104" y1={chunk.y + 28} y2={chunk.y + 28} className="ask-line" />
                </g>
              ))}
            </g>

            <g className="ask-space" data-on={step >= 3}>
              <rect x="180" y="26" width="154" height="146" rx="3" className="ask-field" />
              {chunks.map((chunk, i) =>
                chunk.dots.map(([x, y], j) => (
                  <circle
                    key={`${i}-${j}`}
                    cx={x}
                    cy={y}
                    r="5"
                    className={`ask-dot ${step >= 4 && nearest.has(`${i}-${j}`) ? "is-hit" : ""}`}
                    style={{ transitionDelay: `${(i * 2 + j) * 70}ms` }}
                  />
                ))
              )}
              <circle cx={query[0]} cy={query[1]} r="30" className="ask-radius" data-on={step >= 4} />
              <circle cx={query[0]} cy={query[1]} r="5.5" className="ask-query" data-on={step >= 4} />
            </g>
          </svg>

          <div className="ask-answer" data-on={step >= 5}>
            <p>Refunds are accepted within 30 days of delivery when the item is unused.</p>
            <div className="ask-cites">
              <span>[1] returns-policy.pdf · p.4</span>
              <span>[2] returns-policy.pdf · p.5</span>
            </div>
          </div>
        </div>
      )}
    </Stage>
  );
}
