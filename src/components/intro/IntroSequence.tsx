"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { introWords } from "@/content/intro";

/**
 * Full-screen opening intro.
 *
 * Visual language follows the reference loader (black veil, top-left odometer,
 * centred uppercase statement, red accent words, glitch reveal). The reference
 * drives its counter from asset loading; this site is static, so the sequence
 * uses a fixed 3.35 s cinematic timeline instead and makes no loading claim.
 *
 * Only two React state changes happen (done); every per-frame value is written
 * to refs, so the Hero and the rest of the page never re-render.
 */

const COUNT_DURATION = 2;
const HOLD_DURATION = 0.35;
const REVEAL_DURATION = 1;
const FAILSAFE_MS = 8000;

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const REVERSED_DIGITS = [...DIGITS].reverse();

export function IntroSequence() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const digitsRef = useRef<HTMLSpanElement>(null);
  const finalRef = useRef<HTMLSpanElement>(null);
  const stripARef = useRef<HTMLSpanElement>(null);
  const stripBRef = useRef<HTMLSpanElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    const root = rootRef.current;
    if (!root) return;

    const html = document.documentElement;
    const hadLock = html.classList.contains("intro-lock");
    html.classList.add("intro-lock");
    root.dataset.live = "true";

    let ended = false;
    let failsafe = 0;
    let timeline: gsap.core.Timeline | null = null;

    const paint = (value: number) => {
      const rounded = Math.max(0, Math.min(100, Math.round(value)));
      const complete = rounded >= 100;
      if (digitsRef.current) digitsRef.current.style.opacity = complete ? "0" : "1";
      if (finalRef.current) finalRef.current.style.opacity = complete ? "1" : "0";
      if (stripARef.current) {
        stripARef.current.style.transform = `translateY(${-Math.floor(rounded / 10)}em)`;
      }
      if (stripBRef.current) {
        stripBRef.current.style.transform = `translateY(${-(9 - (rounded % 10))}em)`;
      }
      const u = value / 100;
      if (statementRef.current) {
        statementRef.current.style.filter = `blur(${((1 - u) * 6).toFixed(2)}px)`;
      }
      const total = introWords.length;
      wordRefs.current.forEach((el, index) => {
        if (!el) return;
        const reveal = Math.max(0, Math.min(1, (u - (index / total) * 0.62) * 2.6));
        el.style.opacity = reveal.toFixed(3);
      });
    };

    const finish = () => {
      if (ended) return;
      ended = true;
      timeline?.kill();
      window.clearTimeout(failsafe);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("pointerdown", onSkip);
      if (!hadLock) html.classList.remove("intro-lock");
      setDone(true);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    const onSkip = (event: PointerEvent) => {
      if (event.button === 0) finish();
    };

    paint(0);
    const state = { p: 0 };
    timeline = gsap.timeline({ defaults: { ease: "none" }, onComplete: finish });

    timeline.to(
      state,
      {
        p: 100,
        duration: COUNT_DURATION,
        ease: "power2.out",
        onUpdate: () => paint(state.p),
      },
      0,
    );
    timeline.to({}, { duration: HOLD_DURATION });
    timeline.call(() => root.classList.add("is-revealing"));
    timeline.to({}, { duration: REVEAL_DURATION });

    window.addEventListener("keydown", onKey);
    root.addEventListener("pointerdown", onSkip);
    failsafe = window.setTimeout(finish, FAILSAFE_MS);

    return () => {
      ended = true;
      timeline?.kill();
      window.clearTimeout(failsafe);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("pointerdown", onSkip);
      if (!hadLock) html.classList.remove("intro-lock");
    };
  }, []);

  if (done) return null;

  return (
    <div className="intro" ref={rootRef} aria-hidden="true">
      <div className="intro-veil" />
      <div className="intro-glow" />

      <div className="intro-count">
        <span className="intro-digits" ref={digitsRef}>
          <span className="intro-digit">
            <span className="intro-strip" ref={stripARef}>
              {DIGITS.map((digit) => (
                <span key={digit}>{digit}</span>
              ))}
            </span>
          </span>
          <span className="intro-digit">
            <span className="intro-strip" ref={stripBRef}>
              {REVERSED_DIGITS.map((digit) => (
                <span key={digit}>{digit}</span>
              ))}
            </span>
          </span>
        </span>
        <span className="intro-final" ref={finalRef}>
          100
        </span>
      </div>

      <div className="intro-center">
        <div className="intro-headline">
          <p className="intro-statement" ref={statementRef}>
            {introWords.map((word, index) => (
              <span
                key={word.text}
                ref={(node) => {
                  wordRefs.current[index] = node;
                }}
                className={word.accent ? "intro-word intro-word--red" : "intro-word"}
              >
                {word.text}
              </span>
            ))}
          </p>

          {Array.from({ length: 5 }, (_, frag) => (
            <p key={frag} className={`intro-frag intro-frag--${frag}`}>
              {introWords.map((word) => (
                <span
                  key={`${frag}-${word.text}`}
                  className={word.accent ? "intro-word intro-word--red" : "intro-word"}
                >
                  {word.text}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
