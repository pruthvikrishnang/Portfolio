---
name: adding-a-new-project
description: Step-by-step workflow for adding a new project to Pruthvi Krishna N G's portfolio without editing UI grid components.
---

# Adding a New Project

Follow these 6 steps strictly whenever adding a new project to the portfolio:

## 1. Read the Repo First & Never Invent Claims
- Read the target project's `README.md` and source code first.
- Ask Pruthvi for anything unclear (problem statement, architecture, live demo URL, or exact outcomes).
- **Never** invent metrics, benchmarks, dates, or achievements.

## 2. Create One Typed Project Data File
Create `src/data/projects/<slug>.ts` using `PortfolioProject` from `src/data/projects/types.ts`, then import and add it to the array in `src/data/projects/index.ts`.

### Template (`src/data/projects/<slug>.ts`)
```ts
import type { PortfolioProject } from "./types";

export const myProject: PortfolioProject = {
  slug: "my-project-slug",          // Shareable hash URL: #my-project-slug
  repoName: "My-Repo-Name",         // Exact GitHub repo name for live sync (omit for hardware-only)
  name: "My Project Name",
  summary: "One-line summary shown on the collapsed card.",
  badges: ["Category Badge"],       // e.g. ["AI Agents"], ["IoT + PWA"]
  highlights: [                     // First item shows on collapsed card; all show when expanded
    "Primary verified outcome or metric",
  ],
  problem: "What problem this solves.",
  built: "What you built and how it works.",
  stack: ["Tech 1", "Tech 2"],
  repo: "https://github.com/pruthvikrishnang/My-Repo-Name", // Optional (null for hardware builds)
  demo: null,                       // Optional live demo URL
  roles: ["applied-ai", "sde"],     // Matching RoleSlug[] from src/data/roles.ts
  featured: false,                  // true only for full-width featured projects
  order: 10,                        // Controls display order
  fallbackUpdatedAt: "2027-01-15T00:00:00Z",
};
```

### Real Example (`src/data/projects/hydraulic-system-health.ts`)
```ts
import type { PortfolioProject } from "./types";

export const hydraulicSystemHealth: PortfolioProject = {
  slug: "hydraulic-system-health",
  repoName: "Hydraulic-System-Health",
  name: "AI-Driven Hydraulic System Health",
  summary:
    "Leakage-free sensor ML pipeline predicting industrial cooler health across 2,205 UCI cycles.",
  badges: ["Sensor ML"],
  highlights: [
    "1.57% Test RMSE (R² 0.9986) on 2,205 UCI sensor cycles",
    "Cut Ridge CV RMSE by 9.2% with calculus-based features",
    "Shipped Streamlit dashboard backed by 21 unit tests",
  ],
  problem:
    "Predicting industrial cooler degradation from multi-sensor time series without target leakage from virtual condition labels.",
  built:
    "Trained Extra Trees, Random Forest, Ridge, and polynomial models on 2,205 UCI sensor cycles with 5-fold cross-validation, excluded virtual condition labels, and shipped a Streamlit dashboard with 21 unit tests.",
  stack: ["Python", "scikit-learn", "NumPy", "Streamlit", "pytest"],
  repo: "https://github.com/pruthvikrishnang/Hydraulic-System-Health",
  roles: ["applied-ai", "researcher"],
  order: 3,
  fallbackUpdatedAt: "2026-09-10T00:00:00Z",
};
```

If the project has a custom interactive demo, build it as a separate component and lazy-load it via `next/dynamic` inside `src/components/ProjectsGrid.tsx` only when that card opens.

## 3. Role Tags & Skill Proof Links
- Add matching `roles` (`applied-ai`, `sde`, `full-stack`, `researcher`, `content-media`) in the project file and `highlightedProjects` in `src/data/roles.ts` **only** where the repo genuinely supports that role.
- Update `src/data/skills.ts` (`PROVEN_SKILLS`) only for skills directly evidenced by the repo.

## 4. Verify Typecheck, Build & Browser Views
- Run `npm run typecheck`, `npm run build`, and `npm run build:pages`.
- Test the new card **collapsed and expanded**, in **both Light (Drafting Vellum) and Dark (Solder Mask) themes**, across **360px (mobile), 768px (tablet), and 1440px (desktop)**.
- Verify `#<slug>` hash-link opening, keyboard (`Enter`, `Space`, `Escape`), and `Repo` link click without toggling the card.

## 5. Show Result Before Committing
- Present the verified changes and browser check results to Pruthvi for review **before** committing or pushing to `main`.

## 6. Always Verify Updated Dates Across All Projects
- Before finalizing any new project addition, pull live repo details or ask Pruthvi about the `fallbackUpdatedAt` / updated dates of **all existing projects in the portfolio** (and the new project) so every card displays accurate, up-to-date timestamps.
