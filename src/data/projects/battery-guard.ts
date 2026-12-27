import type { PortfolioProject } from "./types";

export const batteryGuard: PortfolioProject = {
  slug: "battery-guard",
  repoName: "battery-gaurd",
  name: "Battery Guard",
  summary:
    "Lightweight Python utility monitoring charge thresholds to protect long-term laptop battery health.",
  badges: ["CLI Utility"],
  highlights: [
    "Threshold-based local charge alerts with minimal system overhead",
  ],
  problem:
    "Continuous charging at 100% accelerates laptop battery wear without timely user alerts.",
  built:
    "A lightweight local Python utility that monitors battery charge thresholds and alerts users to protect long-term battery health.",
  stack: ["Python", "System Telemetry"],
  repo: "https://github.com/pruthvikrishnang/battery-gaurd",
  roles: ["sde"],
  order: 6,
  fallbackUpdatedAt: "2026-05-12T00:00:00Z",
};
