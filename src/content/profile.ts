export const profile = {
  name: "Aashir Siddiqui",
  wordmark: "AASHIR.",
  role: "Agentic AI Engineer & Full Stack Developer",
  eyebrow: "AI Engineer / Full Stack Developer",
  promise: "Building intelligent AI systems that think, automate, and scale.",
  intro:
    "I design and build AI-powered applications, modern web experiences, and automation systems — with clean architecture and intent behind every interface.",
  location: "Pakistan",
  availability: "Open to work",
  email: "aaashirsiddiqui@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/aashirsohail104" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashirsiddiqui" },
    { label: "Email", href: "mailto:aaashirsiddiqui@gmail.com" },
  ],
  stats: [
    { label: "Public repositories", value: 6 },
    { label: "Build areas", value: 4 },
    { label: "Skill groups", value: 5 },
  ],
} as const;

export type Profile = typeof profile;
