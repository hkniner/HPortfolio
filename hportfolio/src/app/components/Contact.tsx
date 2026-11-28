"use client";

import { useState } from "react";
import Glass from "./Glass";

const EMAIL = "you@example.com";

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
    <Glass className="contact">
      <h2>Let&apos;s build something</h2>
      <p className="lead" style={{ margin: "0 auto" }}>
        Open to internships, freelance work and interesting side projects.
      </p>
      <div className="cta">
        <button className="btn primary" onClick={copy}>{copied ? "Email copied" : "Copy email"}</button>
        <a className="btn" href="https://github.com/">GitHub</a>
        <a className="btn" href="https://linkedin.com/">LinkedIn</a>
      </div>
    </Glass>
  );
}
