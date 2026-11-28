# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


road map for this project 

 Here is both a high-level strategy and a detailed execution plan tailored to a Senior
  Full-Stack Software Engineer portfolio—grounded in what is already set up in your pro-
  portfolio repository.
  ──────
  ## 1. Current Workspace Snapshot

  From inspecting your repo:
  • Stack installed in package.json: React 19, Vite 7, Three.js (three, @react-
  three/fiber, @react-three/drei), both Bootstrap 5 and Tailwind CSS v4
  (@tailwindcss/vite).
  • Implemented / partial files: src/App.jsx, src/Sections/Home.jsx,
  src/components/Navbar.jsx, src/components/projectCard.jsx, and
  src/components/ThreeBg.jsx (5,000-particle galaxy canvas).
  • Empty stubs & cleanup items: src/Sections/Aout.jsx, src/Sections/projects.jsx,
  src/Sections/Contact.jsx, src/components/Footer.jsx, and src/components/Horo.jsx are
  empty, and there are minor naming/JSX issues to clean up early (class / classNmae in
  src/App.jsx and src/Sections/Home.jsx, mixed casing in Sections/ vs components/).
  ──────
  ## 2. High-Level Strategy: Senior vs. Junior Portfolio

  Hiring managers, Staff Engineers, and recruiters scan a senior portfolio in two
  passes:
  1. 15-Second Above-the-Fold Pass: "What level is this engineer, what domains do they
  own (frontend, backend, infra, data), and what measurable impact have they delivered?"
  2. 2-Minute Deep Dive: "Can they design systems, make sound architectural tradeoffs,
  write clean production code, and ship reliably?"
  ### Core Principles for Senior Positioning
  • Lead with systems & business outcomes, not tool lists: Instead of "I use React, Node,
  PostgreSQL", frame as "Architected multi-tenant SaaS workflows serving X requests/min,
  cutting p95 latency by Y%."
  • Case Studies > Project Cards: 3–4 deep engineering case studies beat 10 generic
  screenshot cards.
  • Full-Stack Proof in the Portfolio Itself: Treat the portfolio as a production web
  app—clean architecture, strict linting/types, automated CI checks, fast Lighthouse
  scores, accessible keyboard navigation, and a real backend/serverless API for
  contact/telemetry.
  • Restraint with 3D/Animations: Your src/components/ThreeBg.jsx galaxy effect should
  enhance atmosphere without hurting scroll FPS, battery life, or text contrast.
  ──────
  ## 3. Detailed Architecture & Content Plan
  ### A. Information Architecture (Page Sections & Routes)

   Section                    │ Purpose & Senior Signal    │ Key Content
  ────────────────────────────┼────────────────────────────┼────────────────────────────
   1. Hero (Hero)             │ Instant positioning +      │ Name, Senior Full-Stack
                              │ clear CTAs                 │ Engineer title, 1-sentence
                              │                            │ value proposition (scale,
                              │                            │ reliability, product
                              │                            │ ownership), CTAs: View
                              │                            │ Case Studies, Download
                              │                            │ Resume, GitHub / LinkedIn.
   2. Impact Snapshot         │ Quick credibility before   │ 3–4 concise metrics (years
                              │ scrolling deep             │ of experience, systems
                              │                            │ shipped, latency/cost
                              │                            │ improvements, domains like
                              │                            │ FinTech/SaaS/E-commerce).
   3. Selected Case Studies   │ The centerpiece (3–4       │ Each card opens a
   (Projects)                 │ flagship full-stack        │ dedicated Case Study
                              │ projects)                  │ view/drawer (see format
                              │                            │ below). Include filtering
                              │                            │ by layer (Full-Stack,
                              │                            │ Backend/API, Frontend/UI,
                              │                            │ DevOps).
   4. System Architecture &   │ Shows how you think, not   │ Experience timeline, how
   Engineering Philosophy     │ just what you code         │ you approach API design,
   (About)                    │                            │ database modeling,
                              │                            │ caching, testing,
                              │                            │ observability, and cross-
                              │                            │ team leadership/mentoring.
   5. Technical Capabilities  │ Scannable stack grouped by │ Grouped into: Frontend &
   Matrix                     │ engineering layer          │ UI, Backend & APIs,
                              │                            │ Databases & Caching,
                              │                            │ Cloud, CI/CD &
                              │                            │ Observability, Testing &
                              │                            │ Security.
   6. Engineering Notes /     │ Signals thought leadership │ 2–3 short technical write-
   Open Source (Optional)     │ & communication            │ ups (e.g., "Why we
                              │                            │ migrated from X to Y",
                              │                            │ "Handling idempotent
                              │                            │ webhooks"), or pinned OSS
                              │                            │ contributions.
   7. Contact & Availability  │ Frictionless conversion    │ Working validated contact
   (Contact)                  │                            │ form (backed by an API
                              │                            │ endpoint), direct email
                              │                            │ copy button,
                              │                            │ timezone/location,
                              │                            │ availability status.
  ──────
  ### B. Anatomy of Each Senior Case Study
  Structure every featured project around engineering decision-making rather than UI
  screenshots alone:
  1. Context & Problem: What problem existed, who the users were, and what constraints
  applied (traffic, latency, compliance, team size).
  2. Architecture Diagram: Clean SVG/Mermaid-style system diagram (Client → CDN/Edge →
  API Gateway/Service → Queue/Worker → DB + Redis + Observability).
  3. Key Technical Decisions & Tradeoffs:
      • Example: "Chose PostgreSQL + row-level security over separate DBs per tenant to
      simplify migrations while keeping tenant isolation."
      • Example: "Used Redis + BullMQ for async PDF/email jobs to keep API p95 under
      120ms."
  4. Implementation Highlights: Auth/RBAC, schema design, caching strategy, CI/CD,
  automated tests.
  5. Measurable Outcome: Real or benchmarked metrics (load test RPS, bundle size
  reduction, query speed improvement, uptime).
  6. Links: Live Demo, Source Repo, and optionally an Architecture Decision Record (ADR)
  summary.
  ──────
  ### C. Technical & Engineering Plan for This Repo

  #### 1. Frontend Architecture & Styling Consolidation

  • Pick one CSS framework: You currently have both bootstrap and tailwindcss installed.
  For a custom senior portfolio, keep Tailwind CSS v4 and remove bootstrap (or vice
  versa) so you don't ship conflicting resets, duplicate utilities, or unused CSS.
  • Standardize folder structure (aligning with your note.txt):
      • src/components/ — UI primitives & shared components (Navbar.jsx, Footer.jsx,
      Hero.jsx, ProjectCard.jsx, CaseStudyModal.jsx, ThreeBg.jsx)
      • src/sections/ — Consistent lowercase directory (HeroSection / Home.jsx, About.
      jsx, Projects.jsx, Experience.jsx, Contact.jsx)
      • src/data/ — Structured data (projects.js, experience.js, skills.js) so content
      is decoupled from JSX
  • Consider TypeScript migration (optional but high-signal): Converting .jsx → .tsx
  (you already have @types/react and @types/three in package.json) demonstrates type
  safety across your data models (Project, CaseStudy, ExperienceItem).

  #### 2. 3D Background (ThreeBg.jsx) Performance & UX Plan

  • Lazy-load ThreeBackground with React.lazy + Suspense so Three.js doesn't block First
  Contentful Paint (FCP).
  • Respect accessibility & device constraints:
      • Check window.matchMedia('(prefers-reduced-motion: reduce)') and disable/pause
      particle rotation when enabled.
      • Clamp device pixel ratio (dpr={[1, 1.5]}) on <Canvas> and tune particle count
      (e.g., 1,500–2,500 instead of 5,000) so mobile/laptop GPUs stay cool.
      • Place pointer-events-none on the background canvas wrapper if it's purely
      decorative, or ensure it never hijacks page scrolling.


  #### 3. Full-Stack Layer (Making It Truly Full-Stack)

  Since your portfolio is for a Full-Stack Engineer, avoid a static-only mailto: form:

  • Backend / Serverless API (e.g., Vercel/Netlify serverless function, Cloudflare
  Worker, or small Node/Express/Fastify service):
      • POST /api/contact: Input validation (Zod), rate limiting, honeypot/anti-spam
      check, and transactional email delivery (Resend/Postmark/SMTP).
      • Optional GET /api/github or GET /api/health: Cached server-side proxy fetching
      pinned repo stats without exposing tokens.
  • DevOps & Quality Gates:
      • GitHub Actions workflow running npm run lint and npm run build on every PR/push.
      • Proper index.html SEO metadata, OpenGraph/Twitter social preview image, and
      custom favicon.

  ──────
  ## 4. Phased Implementation Roadmap

  ### Phase 1 — Cleanup & Foundation

  1. Decide on Tailwind CSS v4 only (remove bootstrap from package.json and App.jsx
  classes) and fix existing JSX syntax errors (class → className, classNmae → className).
  2. Fix file naming typos (Aout.jsx → About.jsx, Horo.jsx → Hero.jsx, projects.jsx →
  Projects.jsx, projectCard.jsx → ProjectCard.jsx) and standardize src/sections/.
  3. Set up typography, color palette (high-contrast dark theme), and base layout shell
  (Navbar, main, Footer).

  ### Phase 2 — Content & Data Modeling

  1. Author src/data/projects.js with 3–4 full-stack case studies (problem, architecture,
  tradeoffs, metrics, stack, links).
  2. Author src/data/experience.js and src/data/skills.js focused on senior ownership
  and measurable impact.
  3. Implement Hero, About, Experience, and Projects sections using clean, responsive
  layouts.

  ### Phase 3 — Case Study Deep Dive & 3D Polish

  1. Build an interactive Case Study Detail Modal / Route displaying architecture
  diagrams and technical tradeoffs.
  2. Optimize ThreeBg.jsx (lazy-load, DPR cap, reduced-motion guard, subtle layering
  behind content).
  3. Add keyboard navigation support (Esc to close modals, clear focus rings, semantic
  landmarks).
● Editing 1 file (index.css) (ctrl+o to expand)

Create file
───────────────────────────────────────────────────────────────────────────────────────────

/home/tiruneh/Desktop/Projects/My-portfolio/pro-portfolio/index.html  +17
   1  +  <!doctype html>
   2  +  <html lang="en" class="scroll-smooth dark">
   3  +    <head>
   4  +      <meta charset="UTF-8" />
   5  +      <link rel="icon" type="image/svg+xml" href="/vite.svg" />
   6  +      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
   7  +      <meta
   8  +        na