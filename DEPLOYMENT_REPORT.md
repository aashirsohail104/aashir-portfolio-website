# Deployment Report — Aashir Siddiqui Portfolio

**Report date:** 2026-12-24
**Source directory:** `D:\PORTFOILIO WESITE NEW`
**Deployed and verified by:** automated CDP browser verification + CLI checks recorded below

---

## 1. Final Status

| Item | Result |
|---|---|
| Production URL | **https://aashir-siddiqui-portfolio.vercel.app/** |
| Production HTTP status | `200 OK` (HTML served from Vercel edge, `x-vercel-id` confirmed) |
| Vercel project | `aashir-siddiqui-portfolio` (`prj_3ic1tKMcGgBqWo20or9pRXkiBObO`) |
| Vercel team | `aashirsohail104's projects` (`team_UxPaZ0LImT9IWMRwt6iFWEpD`) |
| Active production deployment | `dpl_DHsEpLpU8MtSXuF6DYbxBMpaGVWC` — state **READY** |
| Deployment-specific URL | `https://aashir-siddiqui-portfolio-4101y7j0p-aashirsohail104s-projects.vercel.app` |
| Framework / runtime | Next.js 16.5.0, Node.js 24.x, static prerender |
| GitHub repository | **https://github.com/aashirsohail104/aashir-portfolio-website** |
| Repository visibility | Public |
| Default branch | `main` |
| Release commit | `d91c0eb` — `feat: launch Aashir Siddiqui portfolio website` |
| Build verification | `npm run typecheck` exit 0; `npm run build` exit 0 |
| Dependency audit | `npm audit --omit=dev --audit-level=high` → 0 vulnerabilities |
| Live browser verification | Passed on desktop 1440×900, mobile 390×844, and reduced-motion 1280×800 |
| Blockers | None for deployment or publication (minor observations in §8) |

---

## 2. Phase 1 — Pre-Deployment Audit

- **Application shape:** single static App Router route `/` (`src/app/page.tsx`) plus the generated not-found route. All site content lives in typed modules under `src/content/`.
- **Backend/env:** no API routes, route handlers, server actions, databases, or `process.env` references in `src/`. No `.env`, `.env.local`, or other env files exist. The contact form in `src/components/sections/ContactForm.tsx` builds a `mailto:` link to `aaashirsiddiqui@gmail.com`.
- **Assets:** `public/images/` (hero composites, cinematic hero, portrait), `public/fonts/general-sans-{400,500,600,700}.woff2`, `public/logos/*.svg`; all referenced local assets returned `200` on production.
- **Tooling:** Node v24.23.0, npm 11.21.3, git 2.45.2, `gh` 2.96.0 authenticated as `aashirsohail104`. The local Vercel CLI auth token was expired/invalid, so deployment used the authenticated Vercel MCP server instead.
- **Existing Vercel projects left untouched:** `aashir-portfolio-website` (old Tooplate site), `aashir-portfolio`, and `ashir-portfolio-website`. The requested project name collided with the first, so a new, previously unused project `aashir-siddiqui-portfolio` was created (its default domain returned `404` before creation).
- **Target GitHub repository:** `aashirsohail104/aashir-portfolio-website` was confirmed not to exist (`404` via GitHub API and GitHub MCP) before creation. No existing repository, history, or site was overwritten.
- **Git state:** the working directory was not a git repository before this release.

---

## 3. Phase 2 — Production Readiness Checks

Run on the final source before the release commit:

```text
npm run typecheck   → tsc --noEmit                        exit 0
npm run build       → next build (Next.js 16.5.0, Turbopack) exit 0
                      Compiled successfully; static routes:
                      ○ /            (prerendered as static content)
                      ○ /_not-found  (prerendered as static content)
npm audit --omit=dev --audit-level=high → found 0 vulnerabilities
```

No lint or test scripts are configured in `package.json`.

**Metadata fix:** `src/app/layout.tsx` still declared `siteUrl = "https://aashirsiddiqui.vercel.app"` (a different Vercel deployment), which produced incorrect canonical and Open Graph URLs. It was updated to `https://aashir-siddiqui-portfolio.vercel.app` and redeployed; the live page now emits:

- `rel="canonical" href="https://aashir-siddiqui-portfolio.vercel.app/"`
- `property="og:url" content="https://aashir-siddiqui-portfolio.vercel.app"`

---

## 4. Phase 3 — Vercel Production Deployment

| Setting | Value |
|---|---|
| Project | `aashir-siddiqui-portfolio` |
| Framework | `nextjs` |
| Node.js | `24.x` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | Next.js default (`.next`) |
| Environment variables | None added (none required) |
| Root directory | Repository root |
| Deployment target | Production |
| Deployment protection | SSO/Vercel Authentication and Password Protection disabled so the production URL is publicly reachable without login |

**Deployment history:**

1. `dpl_9o8pmW4Tu4gdTp3q9URxcN2M5tdh` — first production deployment, state `READY`, verified in the browser; superseded by the metadata fix.
2. `dpl_DHsEpLpU8MtSXuF6DYbxBMpaGVWC` — final production deployment, state `READY`, aliased to `aashir-siddiqui-portfolio.vercel.app`. This is the deployment verified in §5.

The project was deployed directly from local source through the Vercel MCP server (files uploaded by SHA-1 and referenced by the deployment), in the required order: production deployment and live verification first, GitHub publication second. Source files were not modified for deployment other than the metadata URL fix above.

---

## 5. Phase 4 — Live Production Browser Verification

Verified against **https://aashir-siddiqui-portfolio.vercel.app/** in headless Google Chrome 158 (158.0.8127.108) through the Chrome DevTools Protocol.

### Desktop — 1440 × 900

| Check | Result |
|---|---|
| Page load | `200`, title "Aashir Siddiqui — Agentic AI Engineer & Full Stack Developer", correct canonical/OG URL |
| Intro loader | Present on load; black veil, `00 → 100` odometer (`100` final state), headline "THE DEVELOPER WHO TURNS IDEAS INTO SOFTWARE" with red accent words `DEVELOPER`, `IDEAS`, `SOFTWARE`; scroll lock engaged during the sequence; glitch reveal captured; intro unmounted after completion and scroll lock released |
| Hero | Full-bleed cinematic hero image loaded (`1672×941` natural), five `.hero-frag` glass shards, no geometric monogram element; CTA links "Explore my work" (`#projects`) and "Get in touch" (`#contact`) |
| Glass-breaking scroll animation | At `scrollY = 0` all shard transforms are identity; at `scrollY = 460` each of the five shards has separated outward (e.g. `translate(-299.88px, 64.74px)`, `translate(132.61px, -234.56px)`, `translate(854.04px, -4.45px)`) — confirmed visually via screenshot |
| Navigation & scroll | Clicking each header anchor (`#projects`, `#about`, `#services`, `#skills`, `#contact`) scrolled to the section; target top aligned to `96px`; URL hash updated; "Let's talk" navigates to `#contact`; every internal anchor target exists |
| Sections rendered | `#top` hero, `#stats` proof stats, `#projects`, `#about`, `#services`, `#skills`, `#contact`, footer; page height ~12,181 px |
| Projects (rail) | WebGL rail mode active; 6 `.rail-card` items; pinned stage; clicking card 02 opened the `Parallel Review Pipeline` modal with title, summary, stack chips, and `OPEN PROJECT` link to the correct GitHub repo; `Escape` closed the modal |
| Skills | Six capability cards + 3D tech showcase in `rail` mode (`data-tech-ready="1"`), canvas `1345×660`, 9 tiles, counter `01 / 09`, "MY TECH STACK." heading; showcase screenshot visually confirmed |
| Contact | Email and LinkedIn cards present; form fields `name`, `email`, `message` all required with email type; submit button "Send message"; helper text confirms it opens the visitor's email client (mailto-only, no backend) |
| Fonts | General Sans 400/500/600/700 all reported `loaded` and `document.fonts.check` returned `true` for every weight |
| Images | No broken images (`naturalWidth > 0` for every rendered `<img>`) |
| Horizontal overflow | `scrollWidth − clientWidth = 0` |
| Console | **0 errors, 0 warnings** |
| Exceptions | 0 uncaught exceptions |
| Network | 0 failed requests, 0 responses with status ≥ 400 across 30 requests |

### Mobile — 390 × 844 (mobile emulation)

| Check | Result |
|---|---|
| Page load & fonts | Correct title/metadata; General Sans 400–700 loaded; no broken images |
| Intro | Present and completes; scroll lock released; no leftover overlay |
| Hero | Mobile hero portrait composition rendered correctly (screenshot verified); five shards present; no horizontal overflow |
| Header & drawer | Hamburger button (`aria-label="Open menu"`, 38×38 at top-right); tapping expands menu (`aria-expanded="true"`), locks document scroll, shows 7 links (Home, 01 Projects, 02 About, 03 Services, 04 Skills, 05 Contact, email); tapping "01 Projects" closes the drawer (`aria-expanded="false"`), clears the scroll lock, and scrolls `#projects` to `96px` from viewport top |
| Sections | Stats, projects, about, services, skills, contact, and footer render with screenshots captured for each; projects use the single-column grid fallback (6 cards, no rail cards); tech showcase runs in its mobile Three.js rail configuration (`canvas 366×658`, 9 tiles) |
| Overflow | `overflowX = 0` at 390 px; all 20 internal anchors resolve |
| Console / errors | **0 console errors, 0 exceptions, 0 failed requests, 0 bad responses** across 30 requests |

### Reduced motion — 1280 × 800 (`prefers-reduced-motion: reduce`)

| Check | Result |
|---|---|
| Intro | Not rendered (`introPresent: false`), no scroll lock |
| Hero | `<h1>` visible immediately with opacity `1`; no intro delay |
| Projects | Static grid fallback (`rail: 0`) |
| Tech showcase | Static tile grid fallback (`mode: "fallback"`) |
| Console / errors | 0 console errors, 0 exceptions, 0 failed requests, 0 bad responses |

### Link and asset probes

| Target | Status |
|---|---|
| `/images/hero-smoke.jpg`, `/images/hero-cinematic.png`, `/images/aashir-portrait.png` | 200 |
| `/fonts/general-sans-{400,500,600,700}.woff2` | 200 |
| `/logos/react.svg` (and other logos rendered in the showcase) | 200 |
| Project repositories: `lead-desk`, `parallel-multi-agent-code-review-pipeline`, `gemini-openai-agent-study`, `calorie-calculator`, `aashirsohail104` on GitHub | 200 |
| `https://github.com/aashirsohail104` | 200 |
| `https://www.linkedin.com/in/aashirsiddiqui` | `999` to automated probe (LinkedIn blocks non-browser clients; normal in browsers) |
| `https://aashirsohail104.vercel.app` (Portfolio project's demo URL in site content) | `404` at audit time — pre-existing external target, content intentionally unchanged |
| `/favicon.ico`, `/icon.svg`, `/apple-icon.png` | `404` — no favicon asset is present or referenced in markup (see §8) |

---

## 6. Phases 5–8 — GitHub Publication & Security

1. **Repository:** Created a new public repository `aashirsohail104/aashir-portfolio-website` via authenticated GitHub CLI (`gh repo create`, account `aashirsohail104`, scopes include `repo`) after confirming no repository with that name existed. The GitHub MCP server required authentication and was not used.
2. **Git initialization:** `git init -b main` in the project directory (no prior history existed).
3. **Tracked files:** application source (`src/`), static assets (`public/`), `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `README.md`, and `DEPLOYMENT_REPORT.md` — 57 files in total (29 source files, 19 assets, 7 config/env files, 2 documentation files).
4. **Excluded via `.gitignore`:**
   - dependencies and build output: `/node_modules`, `/.next/`, `/out/`, `/build`, `next-env.d.ts`, `*.tsbuildinfo`
   - all env files: `.env*` (with `!.env.example`)
   - Vercel local state: `.vercel`
   - local-only workflow and evidence artifacts: `/docs/` (reference captures and comparison evidence, ~372 MB), `/tools/` (local CDP/QA scripts), `/.agents/`, `/.opencode/`, `/opencode.json`, `/skills-lock.json`, `/AGENTS.md`, `/STATUS.txt`, root PNG files, and internal planning Markdown files (only `README.md` and `DEPLOYMENT_REPORT.md` are tracked among root-level Markdown files)
5. **Secret scan:** regex sweep for credential patterns (API keys, `secret`/`password` assignments, private-key blocks, `sk-…`, `ghp_…`, `github_pat_…`, `AKIA…`, Slack tokens, Google API keys, JWTs) across `src/` and all tracked root files returned **no matches**. No `.env*` files other than `.env.example` exist in the working directory.
6. **Commit & push:** staged the approved files only, created the initial commit on `main` (`d91c0eb2898868e4bbe752059ce76d17e3a8c559`), added `origin` pointing to `https://github.com/aashirsohail104/aashir-portfolio-website.git`, and pushed `main` without force. Remote verification through the GitHub API confirmed: repository is public, default branch is `main`, the commit is present, all 57 tracked files (70 tree entries including directories) are on the remote, `README.md` and `DEPLOYMENT_REPORT.md` are served from `raw.githubusercontent.com`, and no `.env*` files other than `.env.example` are tracked.

---

## 7. Files Created or Modified for This Release

| File | Change |
|---|---|
| `src/app/layout.tsx` | Updated `siteUrl` from `https://aashirsiddiqui.vercel.app` to `https://aashir-siddiqui-portfolio.vercel.app` so canonical and Open Graph URLs match the production site |
| `.gitignore` | Added ignore rules for local workflow/evidence artifacts (`docs/`, `tools/`, `.agents/`, `.opencode/`, local config, root PNGs, internal Markdown files) while keeping `README.md` and `DEPLOYMENT_REPORT.md` tracked |
| `.env.example` | Added, documenting that no environment variables are required and that `.env*` files must not be committed |
| `README.md` | Added full project documentation (overview, live URL, features, motion/3D implementation, projects, stack, architecture, local development, environment, deployment, structure, contact) |
| `DEPLOYMENT_REPORT.md` | Added this report |

No existing section, component, animation, asset, or piece of content was removed, simplified, or redesigned.

---

## 8. Observations and Optional Follow-Ups

These items were observed during verification and are **not deployment blockers**; none were changed without approval:

1. **Missing favicon:** no favicon/icon asset exists in `public/` or app metadata, so `/favicon.ico` returns `404`. No markup references it and it did not produce a console error. Adding a brand favicon is an optional future improvement.
2. **Portfolio project demo link:** the "Portfolio" project in `src/content/projects.ts` lists `live: "https://aashirsohail104.vercel.app"`, which returned `404` during the audit. Repository links all return `200`. Site content was left unchanged as instructed.
3. **LinkedIn link:** returns HTTP `999` to automated probes because LinkedIn blocks non-browser traffic; it is the correct public profile URL and is expected to open normally in a browser.
4. **Vercel–GitHub auto-deploy:** the repository was created after the production deployment to respect the required phase order. Linking the existing Vercel project to the new repository could not be completed through the available Vercel MCP tools: `create_git_project` returned `409 conflict` because the project name already exists, and no tool to attach a GitHub repository to an existing unlinked project is available (the local Vercel CLI token is also expired). To enable automatic production deployments on future pushes, connect `aashirsohail104/aashir-portfolio-website` (branch `main`) in the project's Vercel dashboard under **Settings → Git** (or re-authenticate the Vercel CLI and link it). The build settings in §4 already match this repository.
5. **Local development server:** if `next dev` is still running, stop it before using `next build`; it does not affect the deployed site.
