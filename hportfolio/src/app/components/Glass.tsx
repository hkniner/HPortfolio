"use client";

import type { ElementType, ReactNode, PointerEvent } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  /** Adds an animated glowing outline. */
  glow?: boolean;
  children: ReactNode;
};

/** Frosted-glass surface whose highlight follows the pointer. */
export default function Glass({ as: Tag = "div", className = "", glow = false, children }: Props) {
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`glass ${glow ? "glow" : ""} ${className}`} onPointerMove={move}>
      {children}
    </Tag>
  );
}
