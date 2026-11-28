"use client";

import { useState } from "react";
import Glass from "./Glass";

type Project = { title: string; blurb: string; category: "Web" | "AI" | "Data"; stack: string[]; href: string };

const PROJECTS: Project[] = [
  { title: "Reflection Agent", blurb: "A journaling companion that asks follow-up questions and surfaces patterns over time.", category: "AI", stack: ["Next.js", "TypeScript", "LLM API"], href: "#" },
  { title: "Team Dashboard", blurb: "Realtime React dashboard for tracking sprint progress across a team.", category: "Web", stack: ["React", "TypeScript", "REST"], href: "#" },
  { title: "Sales Cleaning Pipeline", blurb: "ETL that cleans raw order exports and loads a normalized SQL schema.", category: "Data", stack: ["Python", "Pandas", "MySQL"], href: "#" },
  { title: "Portfolio v1", blurb: "The site you are on: glass UI, canvas particles and zero UI libraries.", category: "Web", stack: ["Next.js", "CSS"], href: "#" },
];

const FILTERS = ["All", "Web", "AI", "Data"] as const;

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
          <Glass key={p.title} as="a" className="card">
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
            <div className="tags">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
          </Glass>
        ))}
      </div>
    </>
  );
}
