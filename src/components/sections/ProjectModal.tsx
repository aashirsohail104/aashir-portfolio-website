"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/content/projects";
import { ProjectMotif } from "./ProjectMotif";

type Props = {
  projects: Project[];
  index: number;
  onClose: () => void;
  onNavigate: (delta: number) => void;
  onInquire: () => void;
};

export function ProjectModal({ projects, index, onClose, onNavigate, onInquire }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const handlers = useRef({ onClose, onNavigate });
  handlers.current = { onClose, onNavigate };
  const project = projects[index];

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handlers.current.onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        handlers.current.onNavigate(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        handlers.current.onNavigate(1);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, []);

  if (!project) return null;
  const href = project.live ?? project.repo;

  return (
    <div className="project-modal" role="presentation" data-no-ripple>
      <button
        type="button"
        className="project-modal-veil"
        aria-label="Close project"
        onClick={onClose}
      />
      <div
        className="project-modal-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <header className="project-modal-head">
          <span className="project-modal-tag">{project.category}</span>
          <h2 id="project-modal-title" className="project-modal-headtitle">
            {project.title}
          </h2>
          <div className="project-modal-actions">
            <button
              type="button"
              className="project-modal-nav"
              aria-label="Previous project"
              onClick={() => onNavigate(-1)}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 2 4 8l6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <button
              type="button"
              className="project-modal-nav"
              aria-label="Next project"
              onClick={() => onNavigate(1)}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m6 2 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <button
              type="button"
              className="project-modal-close"
              aria-label="Close project"
              onClick={onClose}
              ref={closeRef}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        </header>

        <div className="project-modal-body">
          <div className="project-modal-index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
            <i />
          </div>
          <div className="project-modal-art" aria-hidden="true">
            <ProjectMotif index={index} />
          </div>
          <div className="project-modal-copy">
            <h3 className="project-modal-title">{project.title}</h3>
            <p className="project-modal-sub">{project.tagline}</p>
            <ul className="project-modal-chips" aria-label="Stack">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="project-modal-foot">
          <div>
            <p className="project-modal-summary">{project.summary}</p>
            <div className="project-modal-footrow">
              <ul className="project-modal-tags" aria-label="Categories">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li>{project.category}</li>
              </ul>
              <a
                className="project-modal-link"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open project
              </a>
            </div>
          </div>
          <button type="button" className="project-modal-inquire" onClick={onInquire}>
            Discuss project
          </button>
        </footer>
      </div>
    </div>
  );
}
