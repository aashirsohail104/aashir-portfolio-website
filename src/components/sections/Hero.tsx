"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";

/**
 * Five-shard glass hero, matching the reference's shard map and scroll behaviour.
 *
 * Geometry (confirmed from the reference bundle):
 *   [0,0] [.22,0] [.515,0] [.84,0] [1,0] / [1,1] [.865,1] [.34,1] [0,1]
 *   [.385,.72] [.48,.62] [.716,.49]
 *
 * Scroll behaviour (confirmed):
 *   p = clamp(-heroTop / heroHeight, 0, 1), smoothed with 1-exp(-8dt), then a
 *   short dead zone and ease-in: q = clamp((p - 0.05) / 0.5, 0, 1), eased = q^1.7.
 *   Each shard translates outward along its centroid direction by
 *   eased * max(w,h) * DISTANCES[i]. The copy scrolls normally and dims to
 *   1 - 0.7p. The supplied hero image is never rotated.
 */
type Pt = [number, number];

const SHARD_POINTS: Pt[][] = [
  [[0, 0], [0.22, 0], [0.48, 0.62], [0.385, 0.72], [0.34, 1], [0, 1]],
  [[0.22, 0], [0.515, 0], [0.716, 0.49], [0.48, 0.62]],
  [[0.515, 0], [0.84, 0], [0.716, 0.49]],
  [[0.84, 0], [1, 0], [1, 1], [0.865, 1], [0.716, 0.49]],
  [[0.385, 0.72], [0.48, 0.62], [0.716, 0.49], [0.865, 1], [0.34, 1]],
];

/** Outward travel per shard, relative to the panel's long edge. */
const DISTANCES = [0.5, 0.74, 0.62, 1.12, 0.86];

const EDGE_TONES = [
  ["#b8ffe1", "#52b99b", "#0d3a32"],
  ["#e6fff7", "#8fd8c3", "#ff8e99"],
  ["#f2ecff", "#b9a9ef", "#4a3b6b"],
  ["#ffd4d9", "#ff5f6c", "#8f1119"],
  ["#ffe4cb", "#ff8a73", "#b3162a"],
];

const DEFAULT_W = 1288;
const DEFAULT_H = 718;

function signedArea(points: Pt[]) {
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    area += x1 * y2 - x2 * y1;
  }
  return area / 2;
}

function offsetPolygon(points: Pt[], distance: number): Pt[] {
  const n = points.length;
  const sign = signedArea(points) > 0 ? 1 : -1;
  const lines = points.map((p, i) => {
    const q = points[(i + 1) % n];
    let nx = -(q[1] - p[1]);
    let ny = q[0] - p[0];
    const len = Math.hypot(nx, ny) || 1;
    nx = (nx / len) * sign * distance;
    ny = (ny / len) * sign * distance;
    return { p: [p[0] + nx, p[1] + ny] as Pt, d: [q[0] - p[0], q[1] - p[1]] as Pt };
  });
  const cross = (a: Pt, b: Pt) => a[0] * b[1] - a[1] * b[0];
  return points.map((_, i) => {
    const a = lines[(i - 1 + n) % n];
    const b = lines[i];
    const denom = cross(a.d, b.d);
    if (Math.abs(denom) < 1e-9) return b.p;
    const t = cross([b.p[0] - a.p[0], b.p[1] - a.p[1]], b.d) / denom;
    return [a.p[0] + a.d[0] * t, a.p[1] + a.d[1] * t] as Pt;
  });
}

function roundedPath(points: Pt[], radius: number): string {
  const n = points.length;
  const unit = (a: Pt, b: Pt): Pt => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  };
  let d = "";
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const p = points[i];
    const next = points[(i + 1) % n];
    const u1 = unit(p, prev);
    const u2 = unit(p, next);
    const l1 = Math.hypot(prev[0] - p[0], prev[1] - p[1]);
    const l2 = Math.hypot(next[0] - p[0], next[1] - p[1]);
    const r = Math.min(radius, l1 * 0.42, l2 * 0.42);
    const a: Pt = [p[0] + u1[0] * r, p[1] + u1[1] * r];
    const b: Pt = [p[0] + u2[0] * r, p[1] + u2[1] * r];
    const f = (v: number) => Math.round(v * 100) / 100;
    d += `${i === 0 ? "M" : "L"}${f(a[0])} ${f(a[1])}Q${f(p[0])} ${f(p[1])} ${f(b[0])} ${f(b[1])}`;
  }
  return d + "Z";
}

function buildShards(width: number, height: number) {
  const size = Math.min(width, height);
  const gap = 0.8;
  const radius = Math.min(22, Math.max(8, size * 0.019));
  return SHARD_POINTS.map((poly, index) => {
    const px = poly.map(([x, y]) => [x * width, y * height] as Pt);
    const shape = roundedPath(offsetPolygon(px, gap), radius);
    const cx = poly.reduce((sum, p) => sum + p[0], 0) / poly.length;
    const cy = poly.reduce((sum, p) => sum + p[1], 0) / poly.length;
    const z = 0.4 + (index % 3) * 0.25;
    const raw: [number, number, number] = [cx - 0.5, 0.5 - cy, z];
    const len = Math.hypot(...raw) || 1;
    const dir: [number, number] = [raw[0] / len, -raw[1] / len];
    return {
      shape,
      dir,
      tone: EDGE_TONES[index],
      dist: DISTANCES[index],
    };
  });
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const fragsRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const fragRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [size, setSize] = useState({ w: DEFAULT_W, h: DEFAULT_H });
  const [ready, setReady] = useState(false);

  const shards = buildShards(size.w, size.h);

  useLayoutEffect(() => {
    const media = mediaRef.current;
    if (!media) return;
    let timer: number | null = null;
    const measure = () => {
      const w = media.clientWidth;
      const h = media.clientHeight;
      if (!w || !h) return;
      setSize((prev) => (Math.abs(prev.w - w) < 1 && Math.abs(prev.h - h) < 1 ? prev : { w, h }));
      if (!ready) setReady(true);
      if (timer) window.clearTimeout(timer);
    };
    measure();
    // Fallback: if ResizeObserver never fires (e.g. mobile), still start animation
    timer = window.setTimeout(() => {
      if (!ready) setReady(true);
    }, 500);
    const ro = new ResizeObserver(measure);
    ro.observe(media);
    return () => {
      if (timer) window.clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const wrapper = fragsRef.current;
    const copy = copyRef.current;
    if (!section || !stage || !wrapper || !copy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = fragRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!els.length) return;

    let panelW = size.w;
    let panelH = size.h;
    const measure = () => {
      const rect = section.querySelector<HTMLElement>(".hero-media")?.getBoundingClientRect();
      if (rect) {
        panelW = rect.width;
        panelH = rect.height;
      }
    };
    measure();

    const drag = els.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, active: false }));
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
    let progress = 0;
    let raf = 0;
    let last = performance.now();
    let onScreen = true;

    const apply = (el: HTMLDivElement, index: number, eased: number) => {
      const shard = shards[index];
      const d = drag[index];
      const dist = eased * Math.max(panelW, panelH) * shard.dist;
      const tilt = 1.4;
      el.style.transform =
        `translate3d(${(shard.dir[0] * dist + d.x + pointer.x * tilt).toFixed(2)}px,` +
        `${(shard.dir[1] * dist + d.y + pointer.y * tilt).toFixed(2)}px, 0)`;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;
      if (!onScreen) return;

      const rect = section.getBoundingClientRect();
      const target = Math.min(1, Math.max(0, -rect.top / rect.height));
      progress += (target - progress) * (1 - Math.exp(-8 * dt));
      // seams hold briefly, then the glass opens fast: short dead zone + ease-in
      const q = Math.min(1, Math.max(0, (progress - 0.05) / 0.5));
      const eased = Math.pow(q, 1.7);

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-6 * dt));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-6 * dt));

      els.forEach((el, i) => {
        const d = drag[i];
        if (!d.active) {
          d.vx += (d.tx - d.x) * 85 * dt - d.vx * 14 * dt;
          d.vy += (d.ty - d.y) * 85 * dt - d.vy * 14 * dt;
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          if (Math.abs(d.x) < 0.05 && Math.abs(d.vx) < 0.05) {
            d.x = 0;
            d.vx = 0;
          }
          if (Math.abs(d.y) < 0.05 && Math.abs(d.vy) < 0.05) {
            d.y = 0;
            d.vy = 0;
          }
        }
        apply(el, i, eased);
      });

      copy.style.transform =
        `perspective(1400px) rotateX(${(-pointer.y * 5.5).toFixed(3)}deg)` +
        ` rotateY(${(pointer.x * 7).toFixed(3)}deg)`;
      copy.style.opacity = String(Math.max(0, 1 - progress * 0.7));
      // smoke shows through the seams while they part, then clears out so the
      // page's own starfield becomes the backdrop once the glass is open
      const smoke =
        Math.min(1, Math.max(0, progress / 0.06)) *
        (1 - Math.min(1, Math.max(0, (progress - 0.18) / 0.15)));
      stage.style.setProperty("--smoke-opacity", smoke.toFixed(3));
      stage.classList.toggle("is-shattering", eased > 0.012);
    };

    const onScroll = () => {
      measure();
    };

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
      pointer.inside = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) last = performance.now();
    });
    io.observe(section);

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    raf = requestAnimationFrame(tick);

    // drag: each shard is an independent glass piece with a spring return.
    const cleanups: (() => void)[] = [];
    els.forEach((el, i) => {
      let startX = 0;
      let startY = 0;
      let baseX = 0;
      let baseY = 0;
      let pointerId: number | null = null;
      const d = drag[i];

      const down = (event: PointerEvent) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        pointerId = event.pointerId;
        d.active = true;
        startX = event.clientX;
        startY = event.clientY;
        baseX = d.x;
        baseY = d.y;
        el.setPointerCapture(event.pointerId);
        el.classList.add("is-dragging");
        el.style.zIndex = "4";
        event.preventDefault();
      };
      const move = (event: PointerEvent) => {
        if (!d.active || event.pointerId !== pointerId) return;
        const limitX = panelW * 0.12;
        const limitY = panelH * 0.12;
        d.x = Math.max(-limitX, Math.min(limitX, baseX + event.clientX - startX));
        d.y = Math.max(-limitY, Math.min(limitY, baseY + event.clientY - startY));
        d.tx = d.x;
        d.ty = d.y;
        d.vx = 0;
        d.vy = 0;
      };
      const up = (event: PointerEvent) => {
        if (!d.active || event.pointerId !== pointerId) return;
        d.active = false;
        d.tx = 0;
        d.ty = 0;
        pointerId = null;
        el.classList.remove("is-dragging");
        el.style.zIndex = "";
        if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      };

      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      cleanups.push(() => {
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cleanups.forEach((fn) => fn());
      copy.style.transform = "";
      copy.style.opacity = "";
      wrapper.style.transform = "";
      stage.classList.remove("is-shattering");
      stage.style.removeProperty("--smoke-opacity");
      els.forEach((el) => {
        el.style.transform = "";
      });
    };
    // shard geometry is stable per size; re-running here would restart the loop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return (
    <section className="hero" id="top" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero-stage" ref={stageRef}>
        <div className="hero-media" ref={mediaRef}>
          <picture className="hero-fallback">
            <source srcSet="/images/hero-cinematic.avif" type="image/avif" />
            <source srcSet="/images/hero-cinematic.webp" type="image/webp" />
            <img
              src="/images/hero-cinematic.png"
              alt="Aashir Siddiqui, agentic AI engineer, against a deep red stage"
              width={1672}
              height={941}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div
            className={`hero-frags${ready ? " is-ready" : ""}`}
            ref={fragsRef}
            aria-hidden="true"
          >
            {shards.map((shard, index) => (
              <div
                key={index}
                className="hero-frag"
                ref={(node) => {
                  fragRefs.current[index] = node;
                }}
                style={{ clipPath: `path("${shard.shape}")` }}
              >
                <div className="hero-frag-img" aria-hidden="true" />
                <svg
                  className="hero-frag-edge"
                  viewBox={`0 0 ${size.w} ${size.h}`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id={`hero-edge-${index}`}
                      gradientUnits="userSpaceOnUse"
                      x1="0"
                      y1="0"
                      x2={size.w}
                      y2={size.h}
                    >
                      <stop offset="0" stopColor={shard.tone[0]} stopOpacity="0.9" />
                      <stop offset="0.55" stopColor={shard.tone[1]} stopOpacity="0.55" />
                      <stop offset="1" stopColor={shard.tone[2]} stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <path
                    className="hero-edge-glow"
                    d={shard.shape}
                    fill="none"
                    stroke="#050507"
                    strokeOpacity="0.16"
                    strokeWidth="7"
                  />
                  <path
                    className="hero-edge-sheen"
                    d={shard.shape}
                    fill="none"
                    stroke={`url(#hero-edge-${index})`}
                    strokeOpacity="0.14"
                    strokeWidth="5"
                  />
                  <path
                    className="hero-edge-base"
                    d={shard.shape}
                    fill="none"
                    stroke="#050507"
                    strokeOpacity="0.42"
                    strokeWidth="1.6"
                  />
                  <path
                    className="hero-edge-line"
                    d={shard.shape}
                    fill="none"
                    stroke={`url(#hero-edge-${index})`}
                    strokeWidth="1.9"
                  />
                  <path
                    className="hero-edge-specular"
                    d={shard.shape}
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.09"
                    strokeWidth="2.6"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-copy" ref={copyRef}>
          <p className="hero-eyebrow">
            {profile.eyebrow.split(" / ").map((part, index) => (
              <span key={part} style={{ color: index === 0 ? "#ff2a3b" : undefined }}>
                {index > 0 ? <span aria-hidden="true">•&nbsp;</span> : null}
                {part}
              </span>
            ))}
          </p>

          <h1 className="hero-title" id="hero-title">
            AASHIR
            <span className="sr-only"> Siddiqui</span>
          </h1>

          <p className="hero-role">
            Agentic AI Engineer <i>/</i> Full Stack Developer
          </p>

          <p className="hero-promise">{profile.promise}</p>

          <div className="hero-actions">
            <span className="btn-emission-wrap">
              <a className="btn btn-glass liquid-red" href="#projects">
                <span className="btn-label">Explore my work</span>
              </a>
              <i className="btn-emission" aria-hidden="true" />
            </span>
            <a className="btn btn-ghost liquid-red" href="#contact">
              <span className="btn-label">Get in touch</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
