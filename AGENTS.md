# AGENTS.md — Repository Guide for AI Coding Agents

Read this file and `.agents/skills/signal-bus-portfolio/SKILL.md` before making any edits.

## Project Overview
Developer portfolio for **Pruthvi Krishna N G** (`pruthvikrishnang`), built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.
Dual-hosted from one codebase:
- **Vercel (Main):** Server-rendered with hourly GitHub revalidation (`revalidate: 3600`).
- **GitHub Pages (Static Mirror):** Built via `npm run build:pages` (`STATIC_EXPORT=true` -> `./out`) and `.github/workflows/deploy-pages.yml`. Canonical URLs on both point to `NEXT_PUBLIC_SITE_URL` (the Vercel URL).

## Design System ("Signal Bus & PCB")
Follow `.agents/skills/signal-bus-portfolio/SKILL.md` strictly:
- **Themes:** *Drafting Vellum* (light: `#F6F4EE` bg, `#0B6E50` emerald, `#B45309` copper) and *Solder Mask* (dark: `#0B110E` bg, `#34D399` mint, `#F59E0B` amber).
- **Fonts:** `Space Grotesk` (display), `IBM Plex Sans` (body), `JetBrains Mono` (telemetry/CLI/dates).
- **Strictly Banned:** Purple or purple-blue gradients, glassmorphism, identical rounded card grids, emoji as UI icons, typewriter headlines, scroll fade-up on every section, particle backgrounds, and percentage skill bars.

## Architecture & Data Files
All portfolio content is typed and separated from UI components in `src/data/`:
- `src/data/site.ts` — Name, bio, links, daily tools, CLI workflow, canonical base URL.
- `src/data/roles.ts` — 5 target roles (`applied-ai`, `sde`, `full-stack`, `researcher`, `content-media`) powering `/for/[role]` and the `HireMeSignalBus`.
- `src/data/projects/` + `src/lib/github.ts` — One typed file per project (`src/data/projects/<slug>.ts`, exported via `src/data/projects/index.ts`), merged with live GitHub repo data (with cached fallback). Follow `.agents/skills/adding-a-new-project/SKILL.md` when adding projects.
- `src/lib/github-contributions.ts` — Fetches GitHub's 52-week contribution calendar (GraphQL with `GITHUB_TOKEN`, public contributions fallback, or safe offline fallback).
- `src/data/skills.ts` — Proven skills (each with a verification link) and `LEARNING_SKILLS`.
- `src/data/credentials.ts` — 4 experiences in exact order (`Iterium Club Oct 2026–Present`, `Startup PWA Sep 2026–Present`, `Startup React Native Jun 2026–Present`, `Agent Blazer Club Jul 2026–Present`), education (`9.19 CGPA`), honors, and 24 certificates.
- `src/data/badges.ts` — 157 Google Cloud Arcade & Skill Badges rendered in `BadgeExplorer.tsx` (lazy-loaded Grid + 60fps Canvas Orbit).

## Privacy Rules (Never Violate)
- **Never** publish the names of the two early-stage startups, or their logos/screenshots/code.
- **Never** publish Pruthvi's USN or private certificate ID/serial numbers.
- **Never** mention private company names from tailored resumes.
- Strip EXIF metadata from any new photos before placing them in `public/images/`.

## Verification Commands
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run build` — Production Next.js build (Vercel)
- `npm run build:pages` — Static export build (`./out` for GitHub Pages)
