---
name: signal-bus-portfolio
description: Design system, architecture, and writing rules for Pruthvi Krishna N G's "Signal Bus & PCB" developer portfolio. Follow this skill for every component, token, layout, and copy block.
---

# Signal Bus & PCB — Portfolio Design Skill

## 1. Visual Concept
The portfolio is structured like an **engineering schematic & signal bus**—connecting **CLI coding agents**, **context-passing LLM tools**, and **hardware-to-web systems (ESP32/NodeMCU/MQTT)**.
- Structure and hairline signal traces carry meaning (routing roles -> skills -> projects -> proof).
- Never use fake terminal typing animations or decorative glowing grids.
- Keep everything around the signature **Hire me as... Signal Bus** calm, sharp, and readable.

---

## 2. Color Tokens (Light & Dark)
Both themes are designed independently for high contrast (WCAG AA/AAA). **Zero purple or purple-blue gradients anywhere.**

### Light Mode — *Drafting Vellum* (`data-theme="light"`)
- `--bg-canvas`: `#F6F4EE` (warm drafting paper)
- `--bg-surface`: `#EDEAE1` (elevated schematic panel)
- `--bg-elevated`: `#FFFFFF` (crisp modal / resume sheet)
- `--ink-primary`: `#141815` (deep charcoal ink)
- `--ink-muted`: `#525A54` (technical annotation grey, >= 4.5:1 on canvas)
- `--accent-primary`: `#0B6E50` (Signal Emerald — active trace / primary CTA)
- `--accent-secondary`: `#B45309` (Copper Amber — hardware / award pins)
- `--border-hairline`: `#D4CFC2` (1px schematic rule)
- `--border-strong`: `#9E9787` (active node border)

### Dark Mode — *Solder Mask* (`data-theme="dark"`)
- `--bg-canvas`: `#0B110E` (deep PCB solder mask)
- `--bg-surface`: `#121B16` (module surface)
- `--bg-elevated`: `#18241D` (drawer / active card)
- `--ink-primary`: `#E9EFEA` (crisp off-white)
- `--ink-muted`: `#97A69B` (silkscreen grey, >= 4.5:1 on canvas)
- `--accent-primary`: `#34D399` (Phosphor Mint — active trace / primary CTA)
- `--accent-secondary`: `#F59E0B` (Copper Gold — hardware / award pins)
- `--border-hairline`: `#1F2D25` (1px trace rule)
- `--border-strong`: `#354D3F` (active node border)

---

## 3. Typography & Type Scale
- **Display / Headings:** `Space Grotesk` (`500`, `600`, `700`) — tight tracking (`-0.025em` on h1/h2).
- **Body / Prose:** `IBM Plex Sans` (`400`, `500`, `600`) — `1.6` line-height, max `66ch` measure.
- **Telemetry / CLI / Dates / Metrics:** `JetBrains Mono` (`400`, `500`) — `tabular-nums` for CGPA (`9.19`), ranks (`#98`, `#30`), badge counts (`150+`).

### Fluid Type Scale
- `h1` (Hero Name / Role Statement): `clamp(2.25rem, 4.5vw, 3.75rem)` / `1.05` leading
- `h2` (Section Title): `clamp(1.5rem, 2.5vw, 2.25rem)` / `1.15` leading
- `h3` (Project / Module Title): `1.25rem` / `1.3` leading
- `body`: `1rem` (`16px`) / `1.6` leading
- `mono-meta`: `0.8125rem` (`13px`) / `1.4` leading

---

## 4. Grid, Breakpoints & Spacing
- **Base unit:** `4px` (`0.25rem`). Section vertical rhythm: `64px` mobile / `96px` desktop.
- **Max container:** `1200px` centered with `16px` (`360px`), `24px` (`768px`), `32px` (`1440px`) horizontal padding.
- **Breakpoints:**
  - `360px` (Mobile): Single-column vertical bus spine; Signal Bus collapses into an accessible horizontal/wrapped pill rail; Badge Orbit defaults to Grid view with toggle.
  - `768px` (Tablet): 8-column grid; 2-column hero and project split.
  - `1440px` (Desktop): 12-column schematic grid with 1px hairline dividers (`border-hairline`) and sharp `4px`–`6px` corners (never `24px` bubbly pills on cards).

---

## 5. Motion Rules
- **Respect `prefers-reduced-motion`:** Disable trace animations, auto-rotation in Badge Orbit, and layout transitions when reduced motion is enabled.
- **Purposeful & Responsive:** Motion responds to visitor actions (role selection, hover, drag, click) — never idle fade-up on every scroll section.
- **Timings:** UI micro-transitions `150ms–240ms` using `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Badge Orbit:** `requestAnimationFrame` / Canvas or lightweight SVG ring system that stays `60fps` with `150+` nodes, supports pointer drag, pause/resume, keyboard focus/arrow navigation, and clean fallback to Grid on small screens or reduced motion.

---

## 6. Core Components
1. **Top Command Nav:** `pruthvi.dev` | quick anchor links (`Projects`, `Skills`, `Credentials`, `Contact`) | **Resume** (1-click) | **Theme Toggle** (system-aware, zero flash).
2. **Hero:** Name, clean studio portrait (metadata-stripped), target goal (*Applied AI / LLM Engineer*), 1-sentence plain statement, and 2-click CTAs (`Resume`, `Projects`, `Copy Email`).
3. **`HireMeSignalBus` (`/for/[role]`):** Signature interactive role switchboard (`Applied AI / LLM`, `SDE`, `Full Stack`, `Researcher`, `Content & Media`). Selecting a role updates the URL, re-routes signal traces to highlight matching skills/projects/proof, and loads that role's resume preview + PDF download.
4. **`ProjectTraceList` + `CapsuleHubSimulator`:** Live GitHub-backed project list (revalidated hourly, cached fallback, zero commit counts) plus an interactive **Capsule Hub Context-Handoff Simulator** (honestly labelled as an interactive simulation).
5. **`ProofSkillMatrix`:** Every core skill opens its concrete proof (repo, live demo, certificate, or badge). Unproven skills sit separately under **Learning / Familiar**.
6. **`BadgeExplorer` ("Show badges"):** Dual-mode **Grid** (search + category filter) and **Orbit** (draggable, pausable, clickable rings grouped by category for 150+ badges).
7. **`CredentialsSection`:** Startups (unnamed, no logos/code), RVU Education (`9.19 CGPA`, `2025–2029`, Merit Scholarship), and Certifications (without personal USN or certificate ID numbers).

---

## 7. Writing Voice
- **Direct, technical, grounded:** Write like an engineer describing what they built and why.
- **Evidence first:** Always pair claims with numbers or links (`9.19 CGPA`, `Rank #98 of ~10,000`, `1.57% test RMSE`, `150+ GCP badges`).
- **Privacy strict:** Never mention startup names, never expose USN or certificate ID numbers, never mention private company names from tailored resumes.

---

## 8. Banned List
- Purple or purple-blue gradients in any theme
- Glassmorphism (`backdrop-blur` translucent cards)
- Grid of identical rounded cards
- Emoji as UI icons (use crisp `lucide-react` or custom 1.5px SVG schematic icons)
- `"Hi, I'm ... 👋"` or `"passionate developer crafting seamless experiences"`
- Typewriter headlines or loading splash screens
- Scroll-triggered fade-up on every section
- Particle/constellation background canvases
- Percentage skill bars or star ratings
- Stock illustrations
- Commit counts or GitHub contribution graphs
