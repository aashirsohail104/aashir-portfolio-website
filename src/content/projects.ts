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
    slug: "sukoon-fiber-customer-care-system",
    title: "Sukoon Fiber Care",
    category: "Full-Stack AI",
    tagline: "AI customer care",
    summary:
      "Full-stack customer care desk built with LangGraph, Gemini, FastAPI, and React. It combines ticket tools, PII masking, human-approved credits, and PostgreSQL checkpointing.",
    stack: ["Python", "LangGraph", "FastAPI"],
    repo: "https://github.com/aashirsohail104/sukoon-fiber-customer-care-system",
    live: "https://sukoon-fiber-customer-care-system.vercel.app",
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
    slug: "project-agentic-ai-3",
    title: "Student Ops Desk",
    category: "Multi-Agent System",
    tagline: "Student support agents",
    summary:
      "Multi-agent student support desk built with the OpenAI Agents SDK and Gemini. A triage agent hands off to specialist agents with tool gating, input guardrails, and a custom model router.",
    stack: ["Python", "Agents SDK", "Gemini"],
    repo: "https://github.com/aashirsohail104/project-agentic-ai-3",
    verified: true,
  },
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
    slug: "the-local-bean",
    title: "The Local Bean",
    category: "Full-Stack Web",
    tagline: "Coffee brand site",
    summary:
      "Editorial coffee-roastery site built with Next.js 16, React 19, and Tailwind CSS, with a React Three Fiber hero and Server Action contact and newsletter forms backed by Resend.",
    stack: ["Next.js", "React", "Three.js"],
    repo: "https://github.com/aashirsohail104/the-local-bean",
    live: "https://the-local-bean.vercel.app",
    verified: true,
  },
  {
    slug: "anas-electronics",
    title: "Anas Electronics",
    category: "E-Commerce Platform",
    tagline: "Electronics storefront",
    summary:
      "Electronics e-commerce platform built with React, TypeScript, Vite, and Supabase, covering catalog search, cart, wishlist, compare, checkout, and serverless order APIs with email confirmation.",
    stack: ["React", "TypeScript", "Supabase"],
    repo: "https://github.com/aashirsohail104/anas-electronics",
    live: "https://anas-electronics.vercel.app",
    verified: true,
  },
];
