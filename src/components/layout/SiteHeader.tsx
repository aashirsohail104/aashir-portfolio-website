"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/navigation";
import { profile } from "@/content/profile";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          "a[href],button:not([disabled])",
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      (previous ?? toggleRef.current)?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <nav
          aria-label="Primary"
          className="nav-shell"
          data-scrolled={scrolled ? "true" : "false"}
        >
          <a className="wordmark" href="#top" aria-label="Aashir Siddiqui — home">
            <b>A</b>ASHIR.
          </a>

          <ul className="nav-links">
            {navigation.map((item) => (
              <li key={item.href}>
                <a className="nav-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="nav-cta liquid-red" href="#contact">
            <span className="btn-label">Let&apos;s talk</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
              <path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </nav>
      </header>

      {open ? (
        <div
          className="drawer"
          id="mobile-nav"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="drawer-top">
            <span className="wordmark">
              <b>A</b>ASHIR.
            </span>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              style={{ display: "inline-flex" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          <ul className="drawer-links">
            {navigation.map((item, index) => (
              <li key={item.href}>
                <a className="drawer-link" href={item.href} onClick={() => setOpen(false)}>
                  <i>{String(index + 1).padStart(2, "0")}</i>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="drawer-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      ) : null}
    </>
  );
}
