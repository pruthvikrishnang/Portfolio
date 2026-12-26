export type RoleSlug =
  | "applied-ai"
  | "sde"
  | "full-stack"
  | "researcher"
  | "content-media";

export interface RoleProfile {
  slug: RoleSlug;
  label: string;
  pinCode: string;
  headline: string;
  summary: string;
  resumeFile: string;
  resumeLabel: string;
  highlightedSkills: string[];
  highlightedProjects: string[];
  proofPoints: { label: string; value: string }[];
}

export const ROLES: RoleProfile[] = [
  {
    slug: "applied-ai",
    label: "Applied AI / LLM",
    pinCode: "BUS_01",
    headline: "Building LLM agents, context-handoff tools & applied ML pipelines.",
    summary:
      "I design multi-model workflows, graph-based agents (Google ADK 2.0 + Gemini), and leakage-free ML systems—working CLI-first with AI coding agents.",
    resumeFile: "/resumes/Pruthvi_Krishna_N_G_Applied_AI_LLM.pdf",
    resumeLabel: "Applied AI & LLM Resume",
    highlightedSkills: [
      "Python",
      "Google ADK 2.0 & Gemini",
      "Google Cloud (Vertex AI, BigQuery, Cloud Run)",
      "CLI Coding Agents",
      "scikit-learn & NumPy",
      "Streamlit",
    ],
    highlightedProjects: [
      "capsule-hub-extension",
      "customer-support-agent",
      "Hydraulic-System-Health",
      "Dell-Pulse",
    ],
    proofPoints: [
      { label: "Community Invite", value: "AI Lounge (via Capsule Hub)" },
      { label: "ML Evaluation", value: "1.57% test RMSE (R² 0.9986)" },
      { label: "Cloud & GenAI", value: "150+ GCP Badges (Legend Tier)" },
    ],
  },
  {
    slug: "sde",
    label: "SDE",
    pinCode: "BUS_02",
    headline: "Shipping reliable software across web, mobile, extensions & CLI.",
    summary:
      "From building a PWA and a cross-platform iOS/Android app at two early-stage startups to shipping browser extensions and local Python utilities.",
    resumeFile: "/resumes/Pruthvi_Krishna_N_G_SDE.pdf",
    resumeLabel: "SDE Resume",
    highlightedSkills: [
      "TypeScript & JavaScript",
      "Python",
      "Node.js & Express",
      "MySQL",
      "React Native (Expo)",
      "C / C++",
    ],
    highlightedProjects: [
      "capsule-hub-extension",
      "FreelanceHub-2.0",
      "Dell-Pulse",
      "battery-gaurd",
    ],
    proofPoints: [
      { label: "Competitive Coding", value: "Codequezt #29 Rank #98 / ~10,000" },
      { label: "Campus Coding", value: "CodeCon Round 1 Top 20 / 500+" },
      { label: "Academic Standing", value: "9.19 CGPA · Merit Scholar (30/56)" },
    ],
  },
  {
    slug: "full-stack",
    label: "Full Stack",
    pinCode: "BUS_03",
    headline: "Owning product features from database schema to responsive UI.",
    summary:
      "Experienced in Node.js, Express, MySQL, React, PWAs, and Expo mobile apps—shipping end-to-end interfaces at two early-stage startups.",
    resumeFile: "/resumes/Pruthvi_Krishna_N_G_Full_Stack.pdf",
    resumeLabel: "Full Stack Resume",
    highlightedSkills: [
      "HTML, CSS & JavaScript",
      "TypeScript",
      "Node.js & Express",
      "MySQL",
      "React Native (Expo)",
      "Firebase",
    ],
    highlightedProjects: [
      "FreelanceHub-2.0",
      "Smart_Home_Automation",
      "capsule-hub-extension",
      "GPA_calci",
    ],
    proofPoints: [
      { label: "Startup Delivery", value: "PWA + Cross-Platform Mobile App" },
      { label: "Open-Source Invite", value: "XERJ Corpus Hub (Smart Home)" },
      { label: "Live Marketplace", value: "FreelanceHub 2.0 (Node + MySQL)" },
    ],
  },
  {
    slug: "researcher",
    label: "Researcher",
    pinCode: "BUS_04",
    headline: "Leakage-free ML evaluation, sensor intelligence & embedded systems.",
    summary:
      "Focused on rigorous ML baselines, feature engineering on physical sensor data, multi-agent routing, and privacy-first local computation.",
    resumeFile: "/resumes/Pruthvi_Krishna_N_G_Researcher.pdf",
    resumeLabel: "Student Researcher Resume",
    highlightedSkills: [
      "Python",
      "scikit-learn & NumPy",
      "Google ADK 2.0 & Gemini",
      "ESP32 & Embedded C/C++",
      "MicroPython & RP2040",
      "Wokwi & Packet Tracer",
    ],
    highlightedProjects: [
      "Hydraulic-System-Health",
      "Smart_Home_Automation",
      "customer-support-agent",
      "rfid-library-automation",
    ],
    proofPoints: [
      { label: "CGPA & Scholarship", value: "9.19 CGPA · Rank 30 of 56" },
      { label: "Sensor ML", value: "2,205 UCI cycles · 21 unit tests" },
      { label: "Hardware Exhibition", value: "RFID Library System Selected" },
    ],
  },
  {
    slug: "content-media",
    label: "Content & Media",
    pinCode: "BUS_05",
    headline: "Translating complex AI & engineering into clear, multilingual media.",
    summary:
      "Fluent in 5 languages (English, Kannada, Telugu, Tamil, Hindi) with 2 years of Academic Captaincy, event leadership, and hands-on AI/data dashboards.",
    resumeFile: "/resumes/Pruthvi_Krishna_N_G_Content_Media.pdf",
    resumeLabel: "Content & Media Resume",
    highlightedSkills: [
      "Technical Writing & Scripting",
      "Streamlit",
      "Python",
      "Google Sheets API",
      "CLI Coding Agents",
    ],
    highlightedProjects: [
      "capsule-hub-extension",
      "Dell-Pulse",
      "GPA_calci",
    ],
    proofPoints: [
      { label: "English Proficiency", value: "The Hindu STEP Score 8 (B2)" },
      { label: "CareerVerse Quiz", value: "Rank #30 / 15,000+ (Gold Top 1%)" },
      { label: "Campus Leadership", value: "Agent Blazer Tech · Iterium Ops" },
    ],
  },
];

export function getRoleBySlug(slug?: string): RoleProfile {
  return ROLES.find((r) => r.slug === slug) ?? ROLES[0];
}
