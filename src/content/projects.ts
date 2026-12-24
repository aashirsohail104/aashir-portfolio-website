export type Project = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  stack: string[];
  repo: string;
  live?: string;
  verified: true;
};

export const projects: Project[] = [
  {
    slug: "lead-desk",
    title: "Lead Desk",
    category: "AI Agent",
    tagline: "AI lead triage",
    summary:
      "AI-powered lead triage agent that reads freelance client messages with Gemini, private runtime context, tools, guardrails, and typed decisions.",
    stack: ["Python", "Gemini", "Agents"],
    repo: "https://github.com/aashirsohail104/lead-desk",
    verified: true,
  },
  {
    slug: "parallel-multi-agent-code-review-pipeline",
    title: "Parallel Review Pipeline",
    category: "Agentic System",
    tagline: "Multi-agent review",
    summary:
      "Agentic code-review pipeline with concurrent reviewers, a merge tool, remediation handoff, guardrails, and observability.",
    stack: ["Python", "Multi-agent", "Tooling"],
    repo: "https://github.com/aashirsohail104/parallel-multi-agent-code-review-pipeline",
    verified: true,
  },
  {
    slug: "gemini-openai-agent-study",
    title: "AI Study Assistant",
    category: "Learning Project",
    tagline: "Agent study",
    summary:
      "Beginner-friendly study assistant built with the OpenAI Agents SDK and Google Gemini, with custom tool calling and tracing.",
    stack: ["Python", "OpenAI SDK", "Gemini"],
    repo: "https://github.com/aashirsohail104/gemini-openai-agent-study",
    verified: true,
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    category: "Personal Product",
    tagline: "Personal site",
    summary:
      "Personal portfolio built with React 19, Three.js, and Tailwind CSS — the shell this site rebuilds on.",
    stack: ["React 19", "Three.js", "Tailwind"],
    repo: "https://github.com/aashirsohail104/portfolio",
    live: "https://aashirsohail104.vercel.app",
    verified: true,
  },
  {
    slug: "calorie-calculator",
    title: "Calorie Calculator",
    category: "Web App",
    tagline: "Health tool",
    summary:
      "Calorie and BMI calculator built with React, TypeScript, and Tailwind CSS.",
    stack: ["React", "TypeScript", "Tailwind"],
    repo: "https://github.com/aashirsohail104/calorie-calculator",
    verified: true,
  },
  {
    slug: "aashirsohail104",
    title: "GitHub Profile",
    category: "Open Source",
    tagline: "Profile config",
    summary: "Configuration files for the GitHub profile page.",
    stack: ["Config", "GitHub"],
    repo: "https://github.com/aashirsohail104/aashirsohail104",
    verified: true,
  },
];
