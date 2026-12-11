"use client";

import { useEffect, useRef } from "react";

/**
 * Лёгкая «3D-сетка» рельефа поверх главного фото, как в NOMAD.
 * Рисуется на canvas без библиотек: ряды точек с синусоидным рельефом,
 * спроецированные в перспективе и соединённые тонкими бирюзовыми линиями.
 */
export function HeroMesh({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const COLS = 46, ROWS = 22;
    const height = (x: number, z: number, t: number) =>
      Math.sin(x * 0.34 + t * 0.5) * 0.9 + Math.cos(z * 0.42 - t * 0.35) * 0.7 +
      Math.sin((x + z) * 0.18 + t * 0.25) * 1.4 + Math.max(0, 3.2 - Math.abs(x - COLS * 0.62) * 0.22) * 1.6;

    const draw = (ms: number) => {
      const t = reduce ? 0 : ms / 1000;
      ctx.clearRect(0, 0, w, h);
      const horizon = h * 0.42;
      const pts: [number, number][][] = [];
      for (let r = 0; r < ROWS; r++) {
        const z = r / (ROWS - 1);              // 0 — далеко, 1 — близко
        const scale = 0.35 + z * 1.25;
        const row: [number, number][] = [];
        for (let col = 0; col < COLS; col++) {
          const x = (col / (COLS - 1) - 0.5) * w * 1.6 * scale + w / 2;
          const y = horizon + z * z * h * 0.62 - height(col, r, t) * 9 * scale;
          row.push([x, y]);
        }
        pts.push(row);
      }
      ctx.lineWidth = 1;
      for (let r = 0; r < ROWS; r++) {
        const a = 0.05 + (r / ROWS) * 0.22;
        ctx.strokeStyle = `rgba(249,200,14,${a})`;
        ctx.beginPath();
        pts[r].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
      }
      for (let col = 0; col < COLS; col += 2) {
        ctx.strokeStyle = "rgba(249,200,14,0.08)";
        ctx.beginPath();
        for (let r = 0; r < ROWS; r++) {
          const [x, y] = pts[r][col];
          if (r) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
