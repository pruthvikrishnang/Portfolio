export interface PortfolioProject {
  slug: string;
  repoName: string;
  title: string;
  problem: string;
  built: string;
  stack: string[];
  repoUrl: string | null;
  demoUrl?: string | null;
  featured?: boolean;
  hasInteractiveDemo?: boolean;
  badgeNote?: string;
  fallbackUpdatedAt: string;
  stars?: number;
  language?: string | null;
  isLiveFromGitHub?: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "capsule-hub",
    repoName: "capsule-hub-extension",
    title: "Capsule Hub",
    problem:
      "Switching between ChatGPT, Claude, Gemini, and DeepSeek breaks reasoning continuity and forces manual copy-pasting of long threads.",
    built:
      "A Brave/Chrome browser extension that extracts, structures, and carries conversation context seamlessly across major LLM interfaces. Earned an invite to the AI Lounge builder community.",
    stack: ["JavaScript", "Chrome Extension API", "HTML", "CSS", "Context Serialization"],
    repoUrl: "https://github.com/pruthvikrishnang/capsule-hub-extension",
    featured: true,
    hasInteractiveDemo: true,
    badgeNote: "AI Lounge Invite",
    fallbackUpdatedAt: "2026-11-15T00:00:00Z",
  },
  {
    slug: "customer-support-agent",
    repoName: "customer-support-agent",
    title: "AI Customer Support Agent",
    problem:
      "Single-prompt support bots struggle to classify intent accurately and route domain-specific queries to specialized handlers.",
    built:
      "A graph-based multi-agent workflow built with Google ADK 2.0 and Gemini that classifies incoming queries and routes them to specialist responses.",
    stack: ["Python", "Google ADK 2.0", "Gemini", "Graph Routing"],
    repoUrl: "https://github.com/pruthvikrishnang/customer-support-agent",
    featured: true,
    fallbackUpdatedAt: "2026-10-20T00:00:00Z",
  },
  {
    slug: "hydraulic-system-health",
    repoName: "Hydraulic-System-Health",
    title: "AI-Driven Hydraulic System Health",
    problem:
      "Predicting industrial cooler degradation from multi-sensor time series without target leakage from virtual condition labels.",
    built:
      "Trained Extra Trees, Random Forest, Ridge, and polynomial models on 2,205 UCI sensor cycles (1.57% test RMSE, R² 0.9986), cut Ridge CV RMSE by 9.2% with calculus features, and shipped a Streamlit dashboard with 21 unit tests.",
    stack: ["Python", "scikit-learn", "NumPy", "Streamlit", "pytest"],
    repoUrl: "https://github.com/pruthvikrishnang/Hydraulic-System-Health",
    badgeNote: "1.57% Test RMSE",
    fallbackUpdatedAt: "2026-09-10T00:00:00Z",
  },
  {
    slug: "smart-home-automation",
    repoName: "Smart_Home_Automation",
    title: "Smart Home Automation",
    problem:
      "Embedded IoT demos often hardcode Wi-Fi/MQTT credentials and lack a responsive web control surface.",
    built:
      "ESP32 firmware reading MQ2 gas, PIR, DHT11, and LDR sensors paired with a Progressive Web App featuring in-app MQTT broker settings. Invited to contribute to XERJ's open-source Corpus Hub.",
    stack: ["C/C++", "ESP32", "PWA", "MQTT", "JavaScript"],
    repoUrl: "https://github.com/pruthvikrishnang/Smart_Home_Automation",
    badgeNote: "XERJ Corpus Hub Invite",
    fallbackUpdatedAt: "2026-08-18T00:00:00Z",
  },
  {
    slug: "dell-pulse",
    repoName: "Dell-Pulse",
    title: "Dell Pulse",
    problem:
      "Raw CPU, RAM, and disk telemetry is noisy for everyday users and often relies on cloud monitoring.",
    built:
      "A privacy-first, on-device Python & Streamlit health monitor using psutil and NumPy that scores system health against an adaptive per-machine baseline with plain-English recommendations.",
    stack: ["Python", "Streamlit", "psutil", "NumPy"],
    repoUrl: "https://github.com/pruthvikrishnang/Dell-Pulse",
    fallbackUpdatedAt: "2026-04-20T00:00:00Z",
  },
  {
    slug: "battery-guard",
    repoName: "battery-gaurd",
    title: "Battery Guard",
    problem:
      "Continuous charging at 100% accelerates laptop battery wear without timely user alerts.",
    built:
      "A lightweight local Python utility that monitors battery charge thresholds and alerts users to protect long-term battery health.",
    stack: ["Python", "System Telemetry"],
    repoUrl: "https://github.com/pruthvikrishnang/battery-gaurd",
    fallbackUpdatedAt: "2026-05-12T00:00:00Z",
  },
  {
    slug: "freelancehub-2",
    repoName: "FreelanceHub-2.0",
    title: "FreelanceHub 2.0",
    problem:
      "Connecting recruiters and freelancers with real-time filtering, sorting, and project workflows backed by relational data.",
    built:
      "A full-stack freelancer marketplace with dynamic discovery, filtering, sorting, and project management across a Node.js/Express backend and MySQL database.",
    stack: ["Node.js", "Express", "MySQL", "JavaScript", "HTML/CSS"],
    repoUrl: "https://github.com/pruthvikrishnang",
    fallbackUpdatedAt: "2026-04-15T00:00:00Z",
  },
  {
    slug: "gpa-calci",
    repoName: "GPA_calci",
    title: "GPA_calci",
    problem:
      "Students need fast, zero-dependency SGPA and CGPA calculations without bloated spreadsheets.",
    built:
      "A clean SGPA/CGPA calculator built in vanilla JavaScript, HTML, and CSS.",
    stack: ["JavaScript", "HTML", "CSS"],
    repoUrl: "https://github.com/pruthvikrishnang/GPA_calci",
    fallbackUpdatedAt: "2026-03-01T00:00:00Z",
  },
  {
    slug: "rfid-library-automation",
    repoName: "rfid-library-automation",
    title: "RFID Library Automation",
    problem:
      "Manual library checkouts are slow and error-prone without contactless student and book tracking.",
    built:
      "Hardware electronics build using NodeMCU (ESP8266) and an MFRC522 RFID reader logging real-time book issue/return transactions to Google Sheets via Apps Script. Selected for RVU exhibition.",
    stack: ["C/C++", "NodeMCU", "MFRC522 RFID", "Google Sheets API", "Apps Script"],
    repoUrl: null,
    badgeNote: "Exhibition Selected · Hardware",
    fallbackUpdatedAt: "2026-05-05T00:00:00Z",
  },
];
