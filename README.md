# Aashir Siddiqui — Portfolio Website

A cinematic, single-page personal portfolio for **Aashir Siddiqui**, an Agentic AI Engineer and Full Stack Developer. The site presents Aashir's work, services, technical skills, and contact details through a dark, red-accented visual language, a five-shard glass hero, scroll-choreographed project and technology showcases, and Three.js/GSAP motion — built with Next.js, React, TypeScript, and Tailwind CSS.

**Live website:** [https://aashir-siddiqui-portfolio.vercel.app/](https://aashir-siddiqui-portfolio.vercel.app/)

---

## Table of Contents

- [About Aashir](#about-aashir)
- [Purpose of the Site](#purpose-of-the-site)
- [Features](#features)
- [Hero and Motion Experience](#hero-and-motion-experience)
- [Featured Projects](#featured-projects)
- [Tech Stack](#tech-stack)
- [Frontend Architecture](#frontend-architecture)
- [Three.js and Animation Implementation](#threejs-and-animation-implementation)
- [Responsive Design and Accessibility](#responsive-design-and-accessibility)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Production Build](#production-build)
- [Deployment on Vercel](#deployment-on-vercel)
- [Repository Structure](#repository-structure)
- [Contact and Links](#contact-and-links)

---

## About Aashir

Aashir Siddiqui is an **Agentic AI Engineer and Full Stack Developer** based in Pakistan, currently open to work. He designs and builds AI-powered applications, modern web experiences, and automation systems, with a focus on clean architecture and interfaces built with intent.

- **Role:** Agentic AI Engineer & Full Stack Developer
- **Focus areas:** AI agents and LLM applications, full-stack web platforms, backend APIs, databases, interactive 3D web, and software engineering
- **Location:** Pakistan
- **Availability:** Open to work
- **Email:** [aaashirsiddiqui@gmail.com](mailto:aaashirsiddiqui@gmail.com)
- **GitHub:** [github.com/aashirsohail104](https://github.com/aashirsohail104)
- **LinkedIn:** [linkedin.com/in/aashirsiddiqui](https://www.linkedin.com/in/aashirsiddiqui)

---

## Purpose of the Site

The portfolio gives visitors a fast, memorable way to understand who Aashir is, what he builds, and how to work with him:

1. **Introduce** Aashir and his positioning as an Agentic AI Engineer and Full Stack Developer.
2. **Showcase** real, verifiable projects with direct links to their source repositories.
3. **Communicate** the capabilities and technology stack behind his work.
4. **Convert** interest into a conversation through direct email and a mailto-based contact form.

Everything on the page is content-led and served from a single static route. There is no backend, database, or third-party tracking script.

---

## Features

- **Cinematic opening sequence** — a black veil, a `00 → 100` odometer counter, a staggered headline statement with red accent words, and a glitch-style exit that hands off to the hero. The sequence can be skipped with `Esc` or a click/tap, and is skipped automatically for visitors who prefer reduced motion.
- **Five-shard glass hero** — the hero image is split into five independently clipped glass fragments that drift apart as the page scrolls, respond to pointer movement, and can be dragged with a spring return.
- **Atmospheric background layers** — a Three.js particle field of drifting red embers, a lightning-style spark cursor trail on fine pointers, and a click ripple shockwave.
- **Proof stats panel** — three portfolio statistics that animate up on first view, with a pointer-tracked spotlight.
- **Featured projects** — six projects shown either as a scroll-driven Three.js rail with a detail modal (desktop with WebGL and no reduced-motion preference) or as an accessible card grid fallback.
- **About section** — a portrait and narrative introduction with the details shown in `src/content/profile.ts`.
- **Services** — four services: AI Engineering, Full Stack Development, Automation, and Modern Frontend.
- **Skills and 3D tech showcase** — six capability cards and a scroll-driven Three.js showcase of nine technologies, with a static tile-grid fallback.
- **Contact** — direct email and LinkedIn cards plus a validated contact form that composes a ready-to-send `mailto:` message in the visitor's email client.
- **Responsive navigation** — a sticky glass header with anchor navigation on desktop and a focus-managed full-screen drawer on mobile.
- **Accessibility and resilience** — semantic landmarks, a skip link, visible focus styles, ARIA labelling, keyboard support, and graceful fallbacks when WebGL is unavailable or reduced motion is requested.
- **Self-hosted assets** — images, General Sans webfonts (400/500/600/700), and official technology logos are served from `public/` with no external font requests.

---

## Hero and Motion Experience

### Opening intro (`src/components/intro/IntroSequence.tsx`)

The intro is a full-screen overlay rendered on first load, gated by `prefers-reduced-motion`:

| Phase | Duration | What happens |
|---|---|---|
| Count | 2.0 s | An odometer counts from `00` to `100` while the headline words fade and un-blur in a staggered sequence. |
| Hold | 0.35 s | The final `100` holds before the transition. |
| Reveal | 1.0 s | The `is-revealing` state triggers the glitch-style exit with RGB-split fragments and scan-bar bands, revealing the hero underneath. |

The headline reads **"THE DEVELOPER WHO TURNS IDEAS INTO SOFTWARE"**, with **DEVELOPER**, **IDEAS**, and **SOFTWARE** accented in red. While the intro is active, `html.intro-lock` prevents scrolling. An `Esc` key press or primary-pointer click skips the sequence, and an 8-second failsafe guarantees the page is never trapped.

### Five-shard glass hero (`src/components/sections/Hero.tsx`)

- The hero image is divided into five glass fragments using the polygon geometry described in `Hero.tsx` and clipped with CSS `clip-path: path(...)`.
- On scroll, progress is computed from the hero's position, smoothed with `1 - exp(-8dt)`, passed through a short dead zone, then eased (`q^1.7`). Each fragment translates outward along its centroid direction while the copy dims.
- Pointer movement adds a subtle layered tilt, and pointer drag separates individual fragments with a spring-style return.
- On smaller screens and reduced-motion setups, the hero image is presented through its standard `<picture>` fallback without the fragment choreography.

### Other motion layers

- **`ParticleField`** — a fixed additive particle field rendered with Three.js `Points` and a custom shader (620 particles on mobile, 1500 on desktop, capped DPR). Skipped when reduced motion is requested or WebGL is unavailable.
- **`SparkCursor`** — a 2D canvas lightning trail that follows fine pointers without intercepting input; disabled on touch and under reduced motion.
- **`ClickRipple`** — a DOM shockwave ring on primary pointer presses, suppressed for elements marked `data-no-ripple` and under reduced motion.
- **`Reveal`** — intersection-based reveal animation used across section headings and cards.

---

## Featured Projects

These are the six projects listed in `src/content/projects.ts`:

| # | Project | Repository | Category | Verified summary | Stack | Live |
|---|---|---|---|---|---|---|
| 01 | **Sukoon Fiber Care** | [sukoon-fiber-customer-care-system](https://github.com/aashirsohail104/sukoon-fiber-customer-care-system) | Full-Stack AI | Customer care desk built with LangGraph, Gemini, FastAPI, and React, with ticket tools, PII masking, human-approved credits, and PostgreSQL checkpointing. | Python, LangGraph, FastAPI | [sukoon-fiber-customer-care-system.vercel.app](https://sukoon-fiber-customer-care-system.vercel.app) |
| 02 | **Parallel Review Pipeline** | [parallel-multi-agent-code-review-pipeline](https://github.com/aashirsohail104/parallel-multi-agent-code-review-pipeline) | Agentic System | Agentic code-review pipeline with concurrent reviewers, a merge tool, remediation handoff, guardrails, and observability. | Python, Multi-agent, Tooling | — |
| 03 | **Student Ops Desk** | [project-agentic-ai-3](https://github.com/aashirsohail104/project-agentic-ai-3) | Multi-Agent System | Student support desk built with the OpenAI Agents SDK and Gemini, with triage-to-specialist handoffs, tool gating, input guardrails, and a custom model router. | Python, Agents SDK, Gemini | — |
| 04 | **Lead Desk** | [lead-desk](https://github.com/aashirsohail104/lead-desk) | AI Agent | AI-powered lead triage agent that reads freelance client messages with Gemini, private runtime context, tools, guardrails, and typed decisions. | Python, Gemini, Agents | — |
| 05 | **The Local Bean** | [the-local-bean](https://github.com/aashirsohail104/the-local-bean) | Full-Stack Web | Editorial coffee-roastery site built with Next.js 16, React 19, and Tailwind CSS, with a React Three Fiber hero and Server Action contact and newsletter forms backed by Resend. | Next.js, React, Three.js | [the-local-bean.vercel.app](https://the-local-bean.vercel.app) |
| 06 | **Anas Electronics** | [anas-electronics](https://github.com/aashirsohail104/anas-electronics) | E-Commerce Platform | Electronics storefront built with React, TypeScript, Vite, and Supabase, covering catalog search, cart, wishlist, compare, checkout, and serverless order APIs with email confirmation. | React, TypeScript, Supabase | [anas-electronics.vercel.app](https://anas-electronics.vercel.app) |

In the rail presentation, selecting a project opens an in-page detail modal with the project's summary, stack, category, motif artwork, and a link to its live site or repository. The modal supports `Esc` to close and arrow controls to move between projects. Cards open the verified live site when one exists, otherwise the repository.

---

## Tech Stack

| Layer | Technology | Version | Role |
|---|---|---|---|
| Framework | [Next.js](https://nextjs.org/) | 16.5.0 | App Router, static prerendering, Turbopack builds |
| UI runtime | React / React DOM | 19.3.1 | Component model and client islands |
| Language | TypeScript | 5.9.3 | Strict typing across components and content |
| Styling | Tailwind CSS + `@tailwindcss/postcss` | 4.3.5 | Utility layer and design tokens |
| Animation | GSAP | 3.15.1 | Intro timeline and scroll-driven choreography (ScrollTrigger) |
| 3D / WebGL | Three.js (`@types/three` 0.169.0) | 0.169.0 | Particle field, project rail, and tech showcase |
| Images | `sharp` | 0.35.6 | Image processing support |
| Fonts | General Sans (self-hosted WOFF2) | 400 / 500 / 600 / 700 | Site typography |

No UI component library, CSS-in-JS runtime, state-management library, or backend service is used.

---

## Frontend Architecture

The project is a single-route Next.js App Router application rendered as static content:

```
Request → Next.js static prerender (src/app/page.tsx)
            ├─ IntroSequence (client)  — one-time opening timeline
            ├─ SiteHeader / SiteFooter — navigation + footer
            ├─ main
            │    ├─ Hero (client)      — 5-shard glass hero
            │    ├─ Proof (client)     — counting stats
            │    ├─ Projects (client)  — rail or grid + modal
            │    ├─ About              — portrait + narrative
            │    ├─ Services           — 4 service cards
            │    ├─ Skills             — 6 skill cards + TechStackShowcase (client)
            │    └─ Contact            — email/LinkedIn cards + ContactForm (client)
            └─ Scene layers (client)    — ParticleField, SparkCursor, ClickRipple
```

Key architectural choices:

- **Content is data.** Profile, navigation, intro words, projects, services, skills, and tech-stack entries live in typed modules under `src/content/`. Updating copy or adding a project does not require touching layout code.
- **Static by default, interactive by island.** `src/app/page.tsx` composes server components where possible; only components that need browser APIs, animation, or state add `"use client"`.
- **Single global stylesheet.** `src/app/globals.css` contains design tokens, `@font-face` declarations, layout primitives, section styles, and motion rules. There is no runtime CSS framework beyond Tailwind's PostCSS pipeline.
- **No API routes or server actions.** The contact form is intentionally backend-free: it validates required fields client-side and opens the visitor's email client with a prefilled `mailto:` message addressed to `aaashirsiddiqui@gmail.com`.
- **Progressive enhancement.** WebGL showcases detect context availability and fall back to fully readable static grids when WebGL or motion is unavailable; motion layers respect `prefers-reduced-motion`; the mobile drawer manages focus and scroll locking.

---

## Three.js and Animation Implementation

| Surface | File | Technique |
|---|---|---|
| Particle field | `src/components/scene/ParticleField.tsx` | Three.js `Points` with a custom shader, dynamically imported in `useEffect`, responsive particle counts, capped device pixel ratio. Aborts quietly if WebGL is unavailable. |
| Project rail | `src/components/sections/ProjectRail.tsx` | Three.js `WebGLRenderer` canvas behind DOM project cards. A single GSAP ScrollTrigger pins the stage and maps scroll progress to the card field and head animation. Each card remains a real button with accessible labelling. The fallback grid (`Projects.tsx`) renders when the viewport is ≤ 900 px, reduced motion is requested, or no WebGL context is available. |
| Project motif | `src/components/sections/ProjectMotif.tsx` | Per-project SVG artwork (signal nodes, bars, waveforms, and similar motifs) shown on cards and inside the detail modal. |
| Tech showcase | `src/components/sections/TechStackShowcase.tsx` | Nine glass cards on a shallow arc rendered in Three.js. A single GSAP ScrollTrigger scrubs a deterministic frame from scroll progress, so forward, reverse, and refresh all land on identical states. A dot/count HUD tracks the focused technology. Mobile viewports (≤ 900 px) use a lighter Three.js configuration; reduced motion, missing WebGL, or renderer initialization failure keep the static tile grid. |
| Opening intro | `src/components/intro/IntroSequence.tsx` | GSAP timeline driving an odometer and staggered word reveal; CSS handles the glitch exit. Per-frame values are written to refs so React does not re-render each frame. |
| Hero fragments | `src/components/sections/Hero.tsx` | `requestAnimationFrame` loop computes smoothed scroll progress, outward shard translation, pointer tilt, and drag spring physics; writes transforms directly to DOM refs. |
| Micro-interactions | `SparkCursor.tsx`, `ClickRipple.tsx`, `Reveal.tsx`, `Proof.tsx` | Canvas trails, DOM ripples, IntersectionObserver reveals, and `requestAnimationFrame` counters. |

All scroll-linked scenes read their state from a pure progress value rather than accumulating frame-to-frame drift, which keeps the animations stable across resizes, scroll reversals, and refreshes.

---

## Responsive Design and Accessibility

- **Breakpoints:** the layout adapts across desktop (1440 × 900 verified), tablet, and mobile (390 × 844 verified). The desktop header collapses into a full-screen drawer below the mobile breakpoint, the project showcase swaps from the WebGL rail to a single-column card grid at ≤ 900 px, and the tech showcase runs in a lighter mobile Three.js configuration (or the static tile grid when motion or WebGL is unavailable).
- **No horizontal overflow:** verified at 1440 px and 390 px wide viewports (`scrollWidth − clientWidth = 0`).
- **Reduced motion:** `prefers-reduced-motion: reduce` skips the intro and particle/spark/ripple layers, disables the WebGL showcases (projects and tech stack show their static grids), and shows the hero image and content immediately.
- **Keyboard support:** skip-to-content link, focusable navigation, `Esc` closes the intro, mobile drawer, and project modal, and focus is restored appropriately.
- **Semantics and labelling:** one `<h1>` per page, labelled sections (`aria-labelledby`), meaningful image `alt` text, `aria-label`/`aria-expanded` on controls, and a polite live region for the contact form status.
- **WebGL fallback:** all showcase content exists in accessible DOM markup; WebGL is an enhancement, never the only way to read the projects or stack.

---

## Local Development

### Prerequisites

- **Node.js** 20.9 or newer (the Vercel project runs Node.js 24.x)
- **npm** (the repository contains `package-lock.json`)

### Install and run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server with hot reload |
| `npm run typecheck` | Run TypeScript in no-emit mode (`tsc --noEmit`) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |

There are no separate lint or test scripts configured in `package.json`; `npm run typecheck` and `npm run build` are the project's verification gates.

---

## Environment Variables

**No environment variables are required** for local development or production. The site is fully static and has no API routes, database, authentication, or external services that need credentials. `.env.example` documents this and provides a placeholder for an optional site URL if one is added later.

If you ever add local variables, copy `.env.example` to `.env.local` and fill them there. `.env`, `.env.local`, and other `.env*` files are ignored by Git; only `.env.example` is tracked. Never commit real keys, tokens, or secrets.

---

## Production Build

```bash
npm install
npm run typecheck
npm run build
npm run start
```

`next build` statically prerenders `/` (plus the not-found route). The production output is written to `.next/` and can be served with `npm run start` or deployed to Vercel. The build was verified locally with TypeScript 5.9.3 and Next.js 16.5.0 on Node.js 24.

---

## Deployment on Vercel

The site is deployed as a production Vercel project:

| Setting | Value |
|---|---|
| Vercel project | `aashir-siddiqui-portfolio` (team `aashirsohail104's projects`) |
| Production URL | [https://aashir-siddiqui-portfolio.vercel.app/](https://aashir-siddiqui-portfolio.vercel.app/) |
| Framework preset | Next.js |
| Node.js version | 24.x |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output | Next.js default (`.next`) |
| Environment variables | None required |
| Deployment protection | Disabled for public access |

To deploy your own copy, import this repository at [vercel.com/new](https://vercel.com/new), keep the auto-detected Next.js settings, and deploy — no environment variables need to be added. Any push to the production branch deploys automatically when the Vercel project is linked to this GitHub repository.

---

## Repository Structure

```text
aashir-portfolio-website/
├── public/
│   ├── fonts/                 # Self-hosted General Sans WOFF2 (400/500/600/700)
│   ├── images/                # Hero composites, cinematic hero, portrait
│   └── logos/                 # Official SVGs for React, Python, FastAPI, etc.
├── src/
│   ├── app/
│   │   ├── globals.css        # Tokens, fonts, layout, section and motion styles
│   │   ├── layout.tsx         # Metadata, viewport, root HTML shell
│   │   └── page.tsx           # Single-page composition
│   ├── components/
│   │   ├── intro/             # IntroSequence (opening counter + glitch reveal)
│   │   ├── layout/            # SiteHeader (desktop nav + mobile drawer), SiteFooter
│   │   ├── scene/             # ParticleField, SparkCursor, ClickRipple
│   │   ├── sections/          # Hero, Proof, Projects, ProjectRail, ProjectModal,
│   │   │                      # ProjectMotif, About, Services, Skills,
│   │   │                      # TechStackShowcase, Contact, ContactForm
│   │   └── ui/                # Reveal, SectionHeading
│   └── content/               # Typed content: profile, navigation, intro, projects,
│                              # services, skills (single source of truth)
├── .env.example               # Documents that no env vars are required
├── .gitignore
├── next.config.ts             # React strict mode, image formats, dev indicators
├── package.json               # Scripts and dependencies
├── package-lock.json
├── postcss.config.mjs         # Tailwind CSS PostCSS plugin
├── tsconfig.json              # Strict TypeScript, `@/*` → `src/*`
├── README.md
└── DEPLOYMENT_REPORT.md       # Production verification and release record
```

---

## Contact and Links

- **Email:** [aaashirsiddiqui@gmail.com](mailto:aaashirsiddiqui@gmail.com)
- **GitHub:** [github.com/aashirsohail104](https://github.com/aashirsohail104)
- **LinkedIn:** [linkedin.com/in/aashirsiddiqui](https://www.linkedin.com/in/aashirsiddiqui)
- **Live site:** [aashir-siddiqui-portfolio.vercel.app](https://aashir-siddiqui-portfolio.vercel.app/)
- **Source repository:** [github.com/aashirsohail104/aashir-portfolio-website](https://github.com/aashirsohail104/aashir-portfolio-website)

For project enquiries, use the contact form on the live site or send an email directly.
