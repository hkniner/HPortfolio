"use client";

import { useEffect, useRef } from "react";

type Bubble = { x: number; y: number; r: number; vy: number; phase: number; popY: number; rgb: string };
type Pop = { x: number; y: number; r: number; age: number; rgb: string; drops: { a: number; s: number }[] };

const COLORS = ["110,231,249", "167,139,250"]; // cyan, violet
const POP_FRAMES = 26;

/** Glassy bubbles rise from the bottom, sway, dodge the cursor, and pop near
 *  the top of the screen. Clicking a bubble pops it early. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, raf = 0;
    let bubbles: Bubble[] = [];
    let pops: Pop[] = [];

    // Create or recycle a bubble. `anywhere` scatters it across the screen (first load).
    const spawn = (b: Partial<Bubble>, anywhere: boolean): Bubble => {
      const r = 4 + Math.random() ** 2 * 14;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + r + Math.random() * 120,
        r,
        vy: 0.35 + (30 - r) * 0.025 + Math.random() * 0.3, // small bubbles rise faster
        phase: Math.random() * Math.PI * 2,
        popY: 20 + Math.random() * 90,
        rgb: COLORS[Math.floor(Math.random() * COLORS.length)],
        ...b,
      };
    };

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(14, Math.min(12, Math.floor(w / 36)));
      bubbles = Array.from({ length: count }, () => spawn({}, true));
      pops = [];
      if (reduce) draw(0);
    };

    const burst = (b: Bubble) => {
      pops.push({
        x: b.x, y: b.y, r: b.r, age: 0, rgb: b.rgb,
        drops: Array.from({ length: 7 }, (_, i) => ({
          a: (i / 7) * Math.PI * 2 + Math.random() * 0.6,
          s: 1 + Math.random() * 1.6,
        })),
      });
    };

    const drawBubble = (b: Bubble) => {
      const g = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.1, b.x, b.y, b.r);
      g.addColorStop(0, "rgba(255,255,255,0.14)");
      g.addColorStop(1, `rgba(${b.rgb},0.05)`);
      ctx.fillStyle = g;
      ctx.strokeStyle = `rgba(${b.rgb},0.55)`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // specular highlight
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = Math.max(1, b.r * 0.08);
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.7, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      bubbles.forEach((b, i) => {
        if (!reduce) {
          b.y -= b.vy;
          b.x += Math.sin(t / 900 + b.phase) * 0.35;
          const dx = b.x - mouse.x, dy = b.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < b.r + 90 && d > 0) { // drift away from the cursor
            b.x += (dx / d) * 1.4;
            b.y += (dy / d) * 0.6;
          }
          if (b.y <= b.popY) {
            burst(b);
            bubbles[i] = spawn({}, false);
            return;
          }
        }
        drawBubble(b);
      });

      pops = pops.filter((p) => p.age < POP_FRAMES);
      for (const p of pops) {
        p.age++;
        const k = p.age / POP_FRAMES;
        ctx.strokeStyle = `rgba(${p.rgb},${(1 - k) * 0.8})`;
        ctx.lineWidth = 1.5 * (1 - k) + 0.3;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + k * 0.9), 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(${p.rgb},${(1 - k) * 0.9})`;
        for (const d of p.drops) {
          const dist = p.r * 0.8 + d.s * k * 26;
          ctx.beginPath();
          ctx.arc(p.x + Math.cos(d.a) * dist, p.y + Math.sin(d.a) * dist + k * 8, 1.6 * (1 - k) + 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const onDown = (e: PointerEvent) => { // click a bubble to pop it
      const i = bubbles.findIndex((b) => Math.hypot(b.x - e.clientX, b.y - e.clientY) < b.r + 6);
      if (i >= 0) { burst(bubbles[i]); bubbles[i] = spawn({}, false); }
    };

    init();
    if (!reduce) raf = requestAnimationFrame(draw);
    window.addEventListener("resize", init);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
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