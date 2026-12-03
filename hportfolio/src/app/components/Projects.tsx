"use client";

import { useState } from "react";
import Glass from "./Glass";

type Project = { title: string; blurb: string; category: "Web" | "AI" | "Data" | "Other"; stack: string[]; href: string };

const PROJECTS: Project[] = [
  { title: "KAIte", blurb: "An AI agent that helps you reflect on your AI usage.", category: "AI", stack: ["React.js", "TypeScript", "LLM APIs"], href: "#" },
  { title: "hPortfolio", blurb: "The site you are on: glass UI, canvas particles, and a one stop shop for everything me.", category: "Web", stack: ["Next.js", "CSS"], href: "#" },
  { title: "Sneak Out!", blurb: "A text based story game that takes elements of RPGs and map based games", category: "Other", stack: ["Python"], href: "#" },
  { title: "R1S Bot", blurb: "A Discord Bot that takes in API Data and sorts it in the form of a leaderboard", category: "Other", stack: ["Python", "APIs", "Discord"], href: "#" }
];

const FILTERS = ["All", "Web", "AI", "Data", "Other"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <div className="chips" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => (
          <Glass glow key={p.title} as="a" className="card">
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
            <div className="tags">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
          </Glass>
        ))}
      </div>
    </>
  );
}
