"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "AI Agents",
];

const focusAreas = [
  "Agentic AI systems",
  "Full-stack products",
  "Backend engineering",
  "Workflow automation",
];

export function About() {
  const swingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = swingRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let angle = 0;
    let velocity = 0;
    let raf = 0;
    let last = 0;
    let dragging = false;
    let startX = 0;
    let startAngle = 0;
    let started = false;

    const apply = () => {
      el.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    };

    const settle = (now: number) => {
      const dt = Math.min(34, now - last || 16) / 1000;
      last = now;
      velocity += (-34 * angle - 5.2 * velocity) * dt;
      angle += velocity * dt;
      if (Math.abs(angle) < 0.015 && Math.abs(velocity) < 0.02) {
        angle = 0;
        velocity = 0;
        apply();
        raf = 0;
        return;
      }
      apply();
      raf = requestAnimationFrame(settle);
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(settle);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        angle = 2.6;
        velocity = 0;
        apply();
        wake();
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      dragging = true;
      startX = event.clientX;
      startAngle = angle;
      el.setPointerCapture(event.pointerId);
      el.style.cursor = "grabbing";
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      angle = Math.max(-16, Math.min(16, startAngle + dx * 0.16));
      velocity = 0;
      apply();
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "grab";
      if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      velocity = (angle - startAngle) * 0.6;
      last = performance.now();
      raf = requestAnimationFrame(settle);
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.style.transform = "";
    };
  }, []);

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div>
            <Reveal>
              <div className="about-head">
                <SectionHeading
                  eyebrow="Engineer • Developer • Builder"
                  title="About Me."
                  id="about-title"
                />
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="about-panel">
                <p className="about-lead">
                  I build AI-powered software end to end — agents that reason over real
                  data, APIs that hold them together, and interfaces that stay out of
                  the way.
                </p>
                <p>
                  My work sits between applied AI and product engineering: designing
                  agent workflows, wiring models into dependable backends, and shipping
                  the front end that makes them usable. Every project starts from a real
                  problem and earns its complexity one layer at a time.
                </p>

                <p className="about-label">Technologies</p>
                <ul className="tech-row" aria-label="Technologies">
                  {technologies.map((item) => (
                    <li className="tech" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="about-label">Areas of focus</p>
                <ul className="focus-row" aria-label="Areas of focus">
                  {focusAreas.map((area) => (
                    <li className="focus" key={area}>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="hang" delay={140}>
            <div className="hang-swing" ref={swingRef}>
              <svg
                className="hang-cord"
                viewBox="0 0 430 110"
                aria-hidden="true"
                fill="none"
              >
                <circle cx="215" cy="10" r="6" fill="#cfd2da" />
                <circle cx="215" cy="10" r="10" stroke="#ffffff30" />
                <path d="M215 16 L48 96" stroke="#5c5f68" strokeWidth="1.4" />
                <path d="M215 16 L382 96" stroke="#5c5f68" strokeWidth="1.4" />
                <circle cx="48" cy="96" r="4" fill="none" stroke="#8d9099" strokeWidth="1.4" />
                <circle cx="382" cy="96" r="4" fill="none" stroke="#8d9099" strokeWidth="1.4" />
              </svg>

              <div className="hang-frame">
                <div className="hang-inner">
                  <img
                    src="/images/aashir-portrait.png"
                    alt="Portrait of Aashir Siddiqui"
                    width={1086}
                    height={1016}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="hang-label">
                    <p className="hang-name">Aashir</p>
                    <p className="hang-role">Agentic AI Engineer</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
