"use client";

import { useState } from "react";
import Glass from "./Glass";

const EMAIL = "HenryJKoch@hotmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <Glass glow className="contact">
      <h2>Get in contact with me</h2>
      <p className="lead" style={{ margin: "0 auto" }}>
        Open to internships, freelance work and interesting side projects.
      </p>
      <div className="cta">
        <button className="btn primary" onClick={copy}>{copied ? "Email copied" : "Copy email"}</button>
        <a className="btn" href="https://github.com/hkniner">GitHub</a>
        <a className="btn" href="https://www.linkedin.com/in/henry-koch-65a196391/">LinkedIn</a>
      </div>
    </Glass>
  );
}
