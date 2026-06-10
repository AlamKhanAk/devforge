# CLAUDE.md — DevForge

> This file orients Claude Code on startup. It captures decisions made with the
> architect (Claude in claude.ai) so the build continues seamlessly.

## Who & how we work
- **Owner:** Alam (GitHub: AlamKhanAk). Experienced software engineering manager
  (16 yrs: ERP, HRMS, DB, middleware). This is a deliberately *different* side
  project — front-end, visual, fun. Not a CV centerpiece, a craft/learning project.
- **Working style:** Alam confirms or amends decisions; Claude Code does the
  implementation, runs commands, commits, and pushes. Explain decisions briefly,
  then execute. Don't over-ask — propose a default and proceed unless it's a real
  fork in the road.
- **Architecture authority:** designs below are locked. Flag deviations before coding.

## What DevForge is
A single-page, 100% client-side developer-tools site with two utilities:
1. **Cron Expression Builder** — visual controls (minute/hour/day/month/weekday)
   <-> cron string; plain-English explanation ("Every Monday at 9:00 AM");
   next-5-runs preview; copy button; cron state encoded in URL hash for sharing.
2. **JSON -> TypeScript Types** — paste JSON, get clean interface/type defs.
   Options: optional fields, readonly, root type name.

## Hard constraints (apply to all three portfolio projects)
- Zero recurring cost. No backend, no database, no accounts, no analytics service.
- One-time build effort. Hosted free on GitHub Pages.
- Works offline once loaded.

## Locked tech decisions
- **Vite + React + TypeScript + Tailwind CSS** (Tailwind v4 — pending Alam's confirm;
  fall back to v3 if he prefers battle-tested).
- **Hash routing** between the two tools (HashRouter — avoids GitHub Pages SPA
  404 issues on refresh; simplest correct choice for Pages).
- **Vite `base: '/devforge/'`** — REQUIRED. GitHub Pages serves from a subpath;
  without this the deployed page is blank (white screen). Repo name is `devforge`.
- **Deploy:** GitHub Actions -> GitHub Pages on push to `main`. Use the official
  actions/configure-pages + actions/deploy-pages flow (not the old gh-pages branch).
- **Libraries:** `cronstrue` (cron -> English), `cron-parser` (next-run calc).
  Write the JSON->TS type inference BY HAND (recursive walk) — do NOT import a
  library for it; that's where the learning is. Handle: primitives, nested objects,
  arrays (merge element types), mixed-type arrays (union), nulls (optional/union),
  empty arrays (unknown[]), keys needing quotes.
- **Design:** dark-mode, minimalist, professional. This is project 1 of 3 that
  should look like a visual family (shared design language reused in Sanad & Recall).
- **License:** MIT. Conventional commits. README with live link + demo GIF.

## Execution phases (DevForge)
- **Phase A — Scaffold & deploy (DO FIRST):** Vite+React+TS+Tailwind scaffold,
  base path set, GitHub Actions Pages workflow, placeholder landing page. Push and
  confirm the live URL works at https://alamkhanak.github.io/devforge/ BEFORE any
  features. Proving the pipeline first is the whole point of Phase A.
- **Phase B — Cron builder:** five control groups, live cron output, cronstrue
  explanation, next-5-runs, copy button.
- **Phase C — JSON->TS engine:** the hand-written recursive inference + UI + options.
- **Phase D — Polish:** keyboard shortcuts, shareable URL state, per-tool SEO
  title/meta, README + demo GIF. Then one launch post (dev.to or r/webdev).

## Definition of done (DevForge)
Both tools work offline after load; Lighthouse 95+; README with live link + GIF;
shipped and shared once.

## The bigger picture (context, not current work)
DevForge is project 1 of 3, built sequentially:
1. **DevForge** (this) — dev utilities. ~1-2 weekends.
2. **Sanad** — Hadith & Quran reference search. Fully client-side, bundled data,
   Arabic search normalization, RTL UI, MiniSearch in a Web Worker, PWA/offline.
   NO AI features (it's a reference tool; gradings come from sources, never generated).
3. **Recall** — personal RAG over notes. Local-first, transformers.js embeddings
   in-browser by default, BYOK (user pastes own Gemini/Claude/OpenAI key, stored in
   localStorage only) for generation. No vector DB (brute-force cosine in a worker).

Reuse DevForge's repo template + design language for Sanad and Recall.

## First action for Claude Code
Start Phase A. Scaffold the project, set the base path, create the Pages workflow,
make a clean placeholder landing page, commit with conventional-commit messages,
and push so we can verify the live URL. Then report back what to check.
