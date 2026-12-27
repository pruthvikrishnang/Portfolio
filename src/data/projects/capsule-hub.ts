import type { PortfolioProject } from "./types";

export const capsuleHub: PortfolioProject = {
  slug: "capsule-hub",
  repoName: "capsule-hub-extension",
  name: "Capsule Hub",
  summary:
    "Brave/Chrome extension carrying conversation context across ChatGPT, Claude, Gemini, and DeepSeek.",
  badges: ["Main Project", "AI Lounge Invite"],
  highlights: [
    "Earned an invite to the AI Lounge builder community",
    "Serializes goals, constraints, and thread state across 4 LLM interfaces",
  ],
  problem:
    "Switching between ChatGPT, Claude, Gemini, and DeepSeek breaks reasoning continuity and forces manual copy-pasting of long threads.",
  built:
    "A Brave/Chrome browser extension that extracts, structures, and carries conversation context seamlessly across major LLM interfaces.",
  stack: ["JavaScript", "Chrome Extension API", "HTML", "CSS", "Context Serialization"],
  repo: "https://github.com/pruthvikrishnang/capsule-hub-extension",
  demoComponent: "capsule-hub",
  roles: ["applied-ai", "sde", "full-stack", "content-media"],
  featured: true,
  order: 1,
  fallbackUpdatedAt: "2026-11-15T00:00:00Z",
};
