"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor spark canvas — reproduces the reference's 2D branching lightning
 * trail (canvas.spark-cursor, z 150). Fine pointers only, never intercepts
 * input, disabled under reduced motion.
 */

type Point = { x: number; y: number; t: number };
type Bolt = {
  pts: number[];
  life: number;
  max: number;
  width: number;
  bright: boolean;
};
type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  hot: boolean;
};

const HOT = "255, 62, 84";
const CORE = "255, 236, 238";

export function SparkCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let lx = -999;
    let ly = -999;
    let px = -999;
    let py = -999;
    let heat = 0;
    let running = false;
    let last = 0;
    let raf = 0;

    const trail: Point[] = [];
    const bolts: Bolt[] = [];
    const embers: Ember[] = [];

    const makeBolt = (x: number, y: number, energy: number, bright: boolean) => {
      const angle = Math.random() * Math.PI * 2;
      const len = (10 + Math.random() * 28) * (bright ? 1.8 : 1) * (0.6 + energy * 0.6);
      const segs = Math.max(2, Math.round(len / 7));
      const pts: number[] = [];
      let cx = x;
      let cy = y;
      let a = angle;
      for (let i = 0; i < segs; i++) {
        pts.push(cx, cy);
        a += (Math.random() - 0.5) * 1.5;
        cx += Math.cos(a) * (len / segs);
        cy += Math.sin(a) * (len / segs);
      }
      pts.push(cx, cy);
      bolts.push({
        pts,
        life: bright ? 160 : 70 + Math.random() * 80,
        max: bright ? 160 : 70 + Math.random() * 80,
        width: bright ? 1.6 : 0.6 + Math.random() * 0.8,
        bright,
      });
      if (bolts.length > 42) bolts.shift();
    };

    const draw = (now: number) => {
      const dt = Math.min(48, now - last || 16);
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = "lighter";
      let alive = false;

      heat *= Math.pow(0.992, dt);
      if (heat > 0.02 && lx > -999) {
        alive = true;
        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 70);
        g.addColorStop(0, `rgba(255, 20, 48, ${0.14 * heat})`);
        g.addColorStop(1, "rgba(255, 20, 48, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(lx - 70, ly - 70, 140, 140);
      }

      while (trail.length && now - trail[0].t > 220) trail.shift();
      if (trail.length > 1) {
        alive = true;
        ctx.lineCap = "round";
        for (let i = 1; i < trail.length; i++) {
          const alpha = 1 - (now - trail[i].t) / 220;
          ctx.strokeStyle = `rgba(${HOT}, ${alpha * 0.6})`;
          ctx.lineWidth = 3 * alpha;
          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.stroke();
          ctx.strokeStyle = `rgba(${CORE}, ${alpha * 0.5})`;
          ctx.lineWidth = 0.8 * alpha;
          ctx.stroke();
        }
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life -= dt;
        if (b.life <= 0) {
          bolts.splice(i, 1);
          continue;
        }
        alive = true;
        const fade = Math.max(0, b.life / b.max) * (Math.random() < 0.25 ? 0.4 : 1);
        ctx.beginPath();
        ctx.moveTo(b.pts[0], b.pts[1]);
        for (let p = 2; p < b.pts.length; p += 2) ctx.lineTo(b.pts[p], b.pts[p + 1]);
        ctx.shadowBlur = b.bright ? 14 : 8;
        ctx.shadowColor = "rgba(255, 0, 40, 0.35)";
        ctx.strokeStyle = `rgba(${HOT}, ${fade * 0.85})`;
        ctx.lineWidth = b.width * 2;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(${CORE}, ${fade * (b.bright ? 0.8 : 0.45)})`;
        ctx.lineWidth = b.width * 0.5;
        ctx.stroke();
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const p = embers[i];
        p.life -= dt;
        if (p.life <= 0) {
          embers.splice(i, 1);
          continue;
        }
        alive = true;
        const fade = Math.max(0, p.life / p.max);
        const ox = p.x;
        const oy = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.985;
        p.vy *= 0.985;
        ctx.strokeStyle = `rgba(${p.hot ? CORE : HOT}, ${fade * 0.9})`;
        ctx.lineWidth = p.size * fade;
        ctx.beginPath();
        ctx.moveTo(ox - p.vx * 18, oy - p.vy * 18);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }

      if (alive) raf = requestAnimationFrame(draw);
      else {
        running = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lx = event.clientX;
      ly = event.clientY;
      if (px < -999) {
        px = lx;
        py = ly;
      }
      const dx = lx - px;
      const dy = ly - py;
      const dist = Math.hypot(dx, dy);
      heat = Math.min(1.5, heat * 0.6 + dist / 40);

      const now = performance.now();
      trail.push({ x: lx, y: ly, t: now });
      if (trail.length > 24) trail.shift();

      const count = Math.min(8, Math.floor(dist / 6) + (Math.random() < 0.4 ? 1 : 0));
      for (let i = 0; i < count; i++) {
        const v = Math.random();
        const ex = px + dx * v;
        const ey = py + dy * v;
        embers.push({
          x: ex,
          y: ey,
          vx: Math.cos(Math.random() * Math.PI * 2) * (0.5 + Math.random() * 1.6),
          vy: Math.sin(Math.random() * Math.PI * 2) * (0.5 + Math.random() * 1.6),
          life: 250 + Math.random() * 400,
          max: 250 + Math.random() * 400,
          size: 0.6 + Math.random() * 1.6,
          hot: Math.random() < 0.15,
        });
      }
      if (embers.length > 120) embers.splice(0, embers.length - 120);

      if (Math.random() < 0.15 + heat * 0.4) makeBolt(lx, ly, heat, false);
      if (dist > 45 && Math.random() < 0.25) makeBolt(lx, ly, heat, true);

      px = lx;
      py = ly;

      if (!running) {
        running = true;
        last = now;
        raf = requestAnimationFrame(draw);
      }
    };

    const onLeave = () => {
      lx = -999;
      ly = -999;
      px = -999;
      py = -999;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, []);

  return <canvas ref={canvasRef} className="spark-cursor" aria-hidden="true" />;
}
