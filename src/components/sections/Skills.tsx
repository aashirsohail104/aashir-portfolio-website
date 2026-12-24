import { skillGroups, techStack } from "@/content/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechStackShowcase } from "./TechStackShowcase";

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="What I Work With"
            title="Technical Skills."
            id="skills-title"
            align="center"
          />
        </Reveal>

        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <Reveal
              as="article"
              className="skill-card"
              key={group.label}
              delay={(index % 3) * 55}
            >
              <div>
                <h3>{group.label}</h3>
                <p className="skill-sub">{group.items.join(" · ")}</p>
              </div>
              <span className="skill-badge">{group.category}</span>
            </Reveal>
          ))}
        </div>
      </div>

      <TechStackShowcase techs={techStack} />
    </section>
  );
}
