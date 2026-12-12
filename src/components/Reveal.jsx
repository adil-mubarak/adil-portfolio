import React from "react";

/** Content is always visible; the slide-in is only a flourish on top (see .reveal in the CSS). */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  return (
    <Tag data-reveal className={`reveal ${className}`.trim()} style={{ "--reveal-delay": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
