"use client";

import { useEffect, useRef } from "react";

type Ray = { x: number; width: number; len: number; rgb: string; speed: number; phase: number; alpha: number };

const COLORS = ["110,231,249", "167,139,250"]; // cyan, violet
// Each beam is drawn 3 times (narrow/bright to wide/faint) so its edges look soft.
const LAYERS = [
  { w: 0.4, a: 0.9 },
  { w: 1, a: 0.55 },
  { w: 2.2, a: 0.3 },
];

/** Soft vertical beams of light shine down from the top of the screen. They
 *  sway gently, pulse, and brighten a little when the cursor passes near them. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999 };
    let w = 0, h = 0, raf = 0;
    let rays: Ray[] = [];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(8, Math.min(5, Math.floor(w / 90)));
      rays = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        width: 8 + Math.random() * 26, // half-width in px
        len: h * (0.7 + Math.random() * 0.45),
        rgb: COLORS[Math.floor(Math.random() * COLORS.length)],
        speed: 0.0002 + Math.random() * 0.0004,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.04 + Math.random() * 0.05,
      }));
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      // faint wash of light along the top edge
      const wash = ctx.createLinearGradient(0, 0, 0, h * 0.35);
      wash.addColorStop(0, "rgba(110,231,249,0.08)");
      wash.addColorStop(1, "rgba(110,231,249,0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h * 0.35);

      for (const r of rays) {
        const x = r.x + Math.sin(t * r.speed + r.phase) * 14;
        const pulse = 0.65 + 0.35 * Math.sin(t * r.speed * 2.3 + r.phase * 1.7);

        let boost = 1;
        const d = Math.abs(mouse.x - x);
        if (d < 160) boost = 1 + (1 - d / 160) * 0.8;

        const alpha = r.alpha * pulse * boost;
        const g = ctx.createLinearGradient(0, 0, 0, r.len);
        for (const layer of LAYERS) {
          const wd = r.width * layer.w;
          g.addColorStop(0, `rgba(${r.rgb},${alpha * layer.a})`);
          g.addColorStop(1, `rgba(${r.rgb},0)`);
          ctx.fillStyle = g;
          ctx.fillRect(x - wd, 0, wd * 2, r.len);
        }
      }

      ctx.globalCompositeOperation = "source-over";
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; };
    const onLeave = () => { mouse.x = -9999; };

    init();
    if (!reduce) raf = requestAnimationFrame(draw);
    window.addEventListener("resize", init);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" }}
    />
  );
}