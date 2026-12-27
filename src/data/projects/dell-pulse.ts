import type { PortfolioProject } from "./types";

export const dellPulse: PortfolioProject = {
  slug: "dell-pulse",
  repoName: "Dell-Pulse",
  name: "Dell Pulse",
  summary:
    "On-device Python & Streamlit monitor turning CPU, RAM, and disk metrics into adaptive health scores.",
  badges: ["Local Telemetry"],
  highlights: [
    "Adaptive per-machine baseline scoring with zero cloud dependency",
  ],
  problem:
    "Raw CPU, RAM, and disk telemetry is noisy for everyday users and often relies on cloud monitoring.",
  built:
    "A privacy-first, on-device Python & Streamlit health monitor using psutil and NumPy that scores system health against an adaptive per-machine baseline with plain-English recommendations.",
  stack: ["Python", "Streamlit", "psutil", "NumPy"],
  repo: "https://github.com/pruthvikrishnang/Dell-Pulse",
  roles: ["applied-ai", "sde", "researcher", "content-media"],
  order: 5,
  fallbackUpdatedAt: "2026-04-20T00:00:00Z",
};
