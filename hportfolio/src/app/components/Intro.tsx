"use client";

import { useEffect, useRef, useState } from "react";

const GLOW = "0 0 40px rgba(110,231,249,0.6), 0 0 120px rgba(167,139,250,0.5)";
const NO_GLOW = "0 0 0 rgba(110,231,249,0), 0 0 0 rgba(167,139,250,0)";
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Black screen with a big HK that shrinks into the navbar logo (#nav-logo)
 *  while the black fades away. Plays once on load, then removes itself. */
export default function Intro() {
  const [done, setDone] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bg = bgRef.current;
    const text = textRef.current;
    const navLogo = document.getElementById("nav-logo");
    if (!bg || !text) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;

    const finish = () => {
      document.body.style.overflow = "";
      if (navLogo) navLogo.style.opacity = "";
      if (!cancelled) setDone(true);
    };

    if (reduce || !navLogo) {
      finish();
      return;
    }

    navLogo.style.opacity = "0";
    document.body.style.overflow = "hidden";

    const run = async () => {
      // 1. big HK fades in from the black
      await text.animate(
        [
          { opacity: 0, filter: "blur(12px)", transform: "scale(0.94)" },
          { opacity: 1, filter: "blur(0px)", transform: "scale(1)" },
        ],
        { duration: 800, easing: "ease-out", fill: "forwards" }
      ).finished;
      await sleep(700);
      if (cancelled) return;

      // 2. measure where the navbar logo is and fly there while the black fades
      const t = text.getBoundingClientRect();
      const n = navLogo.getBoundingClientRect();
      const scale = n.width / t.width;
      const dx = n.left + n.width / 2 - (t.left + t.width / 2);
      const dy = n.top + n.height / 2 - (t.top + t.height / 2);

      bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 350, easing: "ease", fill: "forwards" });
      await text.animate(
        [
          { transform: "translate(0px,0px) scale(1)", textShadow: GLOW },
          { transform: `translate(${dx}px,${dy}px) scale(${scale})`, textShadow: NO_GLOW },
        ],
        { duration: 1100, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" }
      ).finished;
      if (!cancelled) finish();
    };

    run().catch(() => finish());

    return () => {
      cancelled = true;
      text.getAnimations().forEach((a) => a.cancel());
      bg.getAnimations().forEach((a) => a.cancel());
      document.body.style.overflow = "";
      navLogo.style.opacity = "";
    };
  }, []);

  if (done) return null;

  return (
    <div className="intro" aria-hidden="true">
      <noscript><style>{".intro{display:none}"}</style></noscript>
      <div ref={bgRef} className="intro-bg" />
      <span ref={textRef} className="intro-logo">HK</span>
    </div>
  );
}
