# Pruthvi Krishna N G — Developer Portfolio

Personal developer portfolio for **Pruthvi Krishna N G** — B.Tech (Hons.) CSE (AI/ML, Finance Minor) student at **RV University, Bengaluru** (`9.19 CGPA`, Merit Scholar). Focused on Applied AI / LLM Engineering, CLI-first developer tooling, full-stack web & mobile apps, and hardware-to-web systems.

- **Repository:** [github.com/pruthvikrishnang/Portfolio](https://github.com/pruthvikrishnang/Portfolio)
- **Live (Vercel):** [pruthvikrishnang.vercel.app](https://pruthvikrishnang.vercel.app)
- **Static Mirror (GitHub Pages):** [pruthvikrishnang.github.io/Portfolio](https://pruthvikrishnang.github.io/Portfolio/)

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 with custom *Drafting Vellum* (light) and *Solder Mask* (dark) themes
- **Icons:** `lucide-react`
- **Deployments:** Vercel (server-rendered + hourly GitHub revalidation) & GitHub Pages (static export via GitHub Actions)

## Key Features

- **Role-Routed Signal Bus (`/for/[role]`):** Interactive role switcher (`Applied AI / LLM`, `SDE`, `Full Stack`, `Researcher`, `Content & Media`) with shareable URLs and role-tailored resume PDFs.
- **Capsule Hub Walkthrough:** Interactive context-handoff simulation demonstrating multi-LLM context serialization.
- **Live GitHub Sync & Contribution Activity:** Server-fetched repo metadata, 26-week green contribution graph, and live Bengaluru (`IST`) clock.
- **Proof-Linked Skills & 157-Badge Explorer:** Every proven skill links to concrete evidence, plus a lazy-loaded Grid & draggable 60fps Canvas Orbit explorer for 157 Google Cloud Arcade & Skill Badges.
- **`⌘K` / `Ctrl+K` Command Palette:** Keyboard-first quick navigation across roles, sections, theme, email copy, and resume download.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production & Static Export Builds

```bash
npm run typecheck
npm run build        # Vercel / Node server build
npm run build:pages  # Static export to ./out for GitHub Pages
```

## Adding a New Project

Each project lives in its own typed file under `src/data/projects/`. Follow [.agents/skills/adding-a-new-project/SKILL.md](.agents/skills/adding-a-new-project/SKILL.md) for the template, verification steps, and date-sync checklist.

