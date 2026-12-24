export type Service = {
  index: string;
  title: string;
  description: string;
  scope: string;
};

export const services: Service[] = [
  {
    index: "01",
    title: "AI Engineering",
    description:
      "AI agents, LLM-powered applications, RAG pipelines, and prompt-driven workflows that turn language models into real products.",
    scope: "Agents & RAG",
  },
  {
    index: "02",
    title: "Full Stack Development",
    description:
      "End-to-end web applications with clean APIs, modern frontends, and reliable data layers across React, Next.js, Node, and PostgreSQL or MongoDB.",
    scope: "Web platforms",
  },
  {
    index: "03",
    title: "Automation",
    description:
      "Workflow automations and integrations that remove repetitive work — from internal tools to scheduled agents that act on real data.",
    scope: "Workflow systems",
  },
  {
    index: "04",
    title: "Modern Frontend",
    description:
      "Responsive, accessible, and fast interfaces built with React, Tailwind, and Framer Motion — focused on clarity over decoration.",
    scope: "Interface engineering",
  },
];
