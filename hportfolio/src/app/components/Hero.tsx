"use client";

import { useEffect, useState } from "react";
import Glass from "./Glass";

const ROLES = ["full-stack apps", "AI-powered tools", "complex databases"];

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="hero">
      <div>
        <h1>
          Hi, I&apos;m Henry Koch.<br />
          I build <span key={i} className="role grad">{ROLES[i]}</span>
        </h1>
        <p className="lead">
          Software Engineer that loves building products for people to use and serve purposes. 
          Being organized and solving problems are my forte, making this site a one-stop shop for everything that I do.
        </p>
        <div className="cta">
          <a className="btn primary" href="#work">See my work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </div>
      <Glass glow className="status">
        <h3><span className="live" />Available for new projects</h3>
        <dl>
          <div><dt>Based in</dt><dd>Orono, Maine</dd></div>
          <div><dt>Currently building</dt><dd>An AI reflection app</dd></div>
        </dl>
      </Glass>
    </header>
  );
}
