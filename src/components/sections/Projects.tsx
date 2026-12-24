"use client";

import { useEffect, useState } from "react";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectMotif } from "./ProjectMotif";
import { ProjectRail } from "./ProjectRail";

export function Projects() {
  const [mode, setMode] = useState<"grid" | "rail">("grid");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 900px)").matches) return;
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    if (gl) setMode("rail");
  }, []);

  if (mode === "rail") return <ProjectRail projects={projects} />;

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Works"
            title="Projects."
            id="projects-title"
            align="center"
          />
        </Reveal>

        <div className="project-grid">
          {projects.map((project, index) => {
            const href = project.live ?? project.repo;
            return (
              <Reveal
                as="article"
                className="project-card"
                key={project.slug}
                delay={(index % 3) * 60}
              >
                <a
                  className="project-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — open ${project.live ? "live site" : "repository"}`}
                >
                  <div className="project-art">
                    <ProjectMotif index={index} />
                    <span className="project-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="project-art-copy">
                      <h3 className="project-art-title">{project.title}</h3>
                      <p className="project-art-sub">{project.tagline}</p>
                      <ul className="chip-row" aria-label="Stack">
                        {project.stack.map((item) => (
                          <li className="chip" key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="project-info">
                    <p className="project-category">{project.category}</p>
                    <p className="project-title">{project.title}</p>
                    <p className="project-summary">{project.tagline}</p>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
