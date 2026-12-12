import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} Adil Mubarak</p>
        <p>Based in Kerala, India</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
