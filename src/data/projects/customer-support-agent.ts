import type { PortfolioProject } from "./types";

export const customerSupportAgent: PortfolioProject = {
  slug: "customer-support-agent",
  repoName: "customer-support-agent",
  name: "AI Customer Support Agent",
  summary:
    "Graph-based multi-agent workflow on Google ADK 2.0 and Gemini that classifies and routes support queries.",
  badges: ["AI Agents"],
  highlights: [
    "Graph-based intent classification and specialist routing on Google ADK 2.0",
  ],
  problem:
    "Single-prompt support bots struggle to classify intent accurately and route domain-specific queries to specialized handlers.",
  built:
    "A graph-based multi-agent workflow built with Google ADK 2.0 and Gemini that classifies incoming queries and routes them to specialist responses.",
  stack: ["Python", "Google ADK 2.0", "Gemini", "Graph Routing"],
  repo: "https://github.com/pruthvikrishnang/customer-support-agent",
  roles: ["applied-ai", "researcher"],
  order: 2,
  fallbackUpdatedAt: "2026-10-20T00:00:00Z",
};
