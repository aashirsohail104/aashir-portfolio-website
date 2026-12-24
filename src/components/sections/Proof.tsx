"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";

const COUNT_MS = 1600;

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function Proof() {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const counts = Array.from(panel.querySelectorAll<HTMLElement>("[data-count]"));
    const finals = counts.map((el) => Number(el.dataset.count || 0));

    if (reduced) {
      counts.forEach((el, i) => {
        el.textContent = String(finals[i]);
      });
      panel.dataset.in = "true";
      return;
    }

    let raf = 0;
    let started = 0;
    let active = false;

    const step = (now: number) => {
      if (!started) started = now;
      const p = Math.min(1, (now - started) / COUNT_MS);
      const eased = easeOut(p);
      counts.forEach((el, i) => {
        el.textContent = String(Math.round(finals[i] * eased));
      });
      if (p < 1) raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || active) return;
        active = true;
        panel.dataset.in = "true";
        raf = requestAnimationFrame(step);
        io.disconnect();
      },
      { threshold: 0, rootMargin: "-4% 0px -4% 0px" },
    );
    io.observe(panel);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = panel.getBoundingClientRect();
      const mx = ((event.clientX - rect.left) / rect.width) * 100;
      const my = ((event.clientY - rect.top) / rect.height) * 100;
      panel.style.setProperty("--mx", `${mx.toFixed(1)}%`);
      panel.style.setProperty("--my", `${my.toFixed(1)}%`);
    };
    panel.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      panel.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="section section--tight" id="stats" aria-label="Portfolio statistics">
      <div className="container">
        <div className="stats" ref={panelRef}>
          <div className="stat-light" aria-hidden="true" />
          <div className="stat-rim" aria-hidden="true" />
          <dl className="stat-list">
            {profile.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <dd className="stat-value">
                  <span className="sr-only">{stat.value}+</span>
                  <span aria-hidden="true" className="stat-figure" data-count={stat.value}>
                    0
                  </span>
                  <sup aria-hidden="true">+</sup>
                </dd>
                <span className="stat-rule" aria-hidden="true" />
                <dt className="stat-label">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
