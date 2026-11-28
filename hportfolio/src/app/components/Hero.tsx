"use client";

import { useEffect, useState } from "react";
import Glass from "./Glass";

const ROLES = ["full-stack apps", "AI-powered tools", "data pipelines", "clean interfaces"];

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
          Hi, I&apos;m Your Name.<br />
          I build <span key={i} className="role grad">{ROLES[i]}</span>
        </h1>
        <p className="lead">
          Software engineer who turns messy problems into fast, well-designed products.
          Replace this paragraph with one or two sentences about you.
        </p>
        <div className="cta">
          <a className="btn primary" href="#work">See my work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </div>
      <Glass className="status">
        <h3><span className="live" />Available for new projects</h3>
        <dl>
          <div><dt>Based in</dt><dd>City, Country</dd></div>
          <div><dt>Currently building</dt><dd>An AI reflection app</dd></div>
          <div><dt>Main stack</dt><dd>TypeScript, React, Next.js, SQL</dd></div>
        </dl>
      </Glass>
    </header>
  );
}
