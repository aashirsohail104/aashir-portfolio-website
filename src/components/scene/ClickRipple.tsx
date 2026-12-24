"use client";

import { useEffect } from "react";

/**
 * Click shockwave — the reference's DOM pf-ripple ring layered over the
 * particle field. Pointer-initiated only, never for keyboard activation.
 */
export function ClickRipple() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const target = event.target as Element | null;
      if (target?.closest("[data-no-ripple]")) return;

      const ring = document.createElement("span");
      ring.className = "pf-ripple";
      ring.style.left = `${event.clientX}px`;
      ring.style.top = `${event.clientY}px`;
      document.body.appendChild(ring);
      const remove = () => ring.remove();
      ring.addEventListener("animationend", remove, { once: true });
      window.setTimeout(remove, 1200);
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}
