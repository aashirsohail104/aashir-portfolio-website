export type SkillGroup = {
  label: string;
  category: string;
  items: string[];
};

/**
 * Capability areas shown as the reference's 2-up cards. The badge slot keeps
 * the reference's shape but carries a neutral domain label: the owner has no
 * verified proficiency tiers, so no "advanced/proficient" claim is made.
 */
export const skillGroups: SkillGroup[] = [
  {
    label: "Full-Stack Development",
    category: "Core",
    items: ["React", "JavaScript", "Next.js"],
  },
  {
    label: "Backend APIs",
    category: "APIs",
    items: ["Python", "FastAPI", "REST"],
  },
  {
    label: "Databases",
    category: "Data",
    items: ["PostgreSQL", "Supabase", "MongoDB"],
  },
  {
    label: "AI-Powered Applications",
    category: "AI",
    items: ["Claude Code", "LangChain", "Agents SDK"],
  },
  {
    label: "Interactive 3D Web",
    category: "3D",
    items: ["Three.js", "GSAP"],
  },
  {
    label: "Software Engineering",
    category: "Eng",
    items: ["Architecture", "Testing", "Performance"],
  },
];

export type TechItem = {
  /** Stable id used for keys and data attributes. */
  id: string;
  /** Display name baked into the 3D card. */
  name: string;
  /** Short role line under the name. */
  note: string;
  /** One or more authentic brand marks from /public/logos. */
  logos: { src: string; alt: string }[];
  /** Brand colour used for the card halo and note. */
  accent: string;
};

/**
 * The nine technologies of the showcase. Every mark is an official logo
 * (Simple Icons' brand-coloured marks; OpenAI's own favicon for OpenAI).
 */
export const techStack: TechItem[] = [
  {
    id: "react",
    name: "React",
    note: "Frontend library",
    logos: [{ src: "/logos/react.svg", alt: "React" }],
    accent: "#61DAFB",
  },
  {
    id: "javascript",
    name: "JavaScript",
    note: "Core language",
    logos: [{ src: "/logos/javascript.svg", alt: "JavaScript" }],
    accent: "#F7DF1E",
  },
  {
    id: "python",
    name: "Python",
    note: "Core language",
    logos: [{ src: "/logos/python.svg", alt: "Python" }],
    accent: "#4B8BBE",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    note: "Backend framework",
    logos: [{ src: "/logos/fastapi.svg", alt: "FastAPI" }],
    accent: "#009688",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    note: "Relational database",
    logos: [{ src: "/logos/postgresql.svg", alt: "PostgreSQL" }],
    accent: "#4169E1",
  },
  {
    id: "supabase",
    name: "Supabase",
    note: "Backend platform",
    logos: [{ src: "/logos/supabase.svg", alt: "Supabase" }],
    accent: "#3FCF8E",
  },
  {
    id: "claude-code",
    name: "Claude Code",
    note: "AI development",
    logos: [{ src: "/logos/claude.svg", alt: "Claude" }],
    accent: "#D97757",
  },
  {
    id: "langchain",
    name: "LangChain",
    note: "LangGraph orchestration",
    logos: [
      { src: "/logos/langchain.svg", alt: "LangChain" },
      { src: "/logos/langgraph.svg", alt: "LangGraph" },
    ],
    accent: "#7FC8FF",
  },
  {
    id: "openai-agents",
    name: "OpenAI Agents SDK",
    note: "Agent framework",
    logos: [{ src: "/logos/openai.svg", alt: "OpenAI" }],
    accent: "#FFFFFF",
  },
];
