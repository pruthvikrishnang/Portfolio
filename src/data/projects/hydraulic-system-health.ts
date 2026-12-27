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
