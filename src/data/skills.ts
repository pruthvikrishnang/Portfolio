export interface ProofSkill {
  name: string;
  category: "ai-cloud" | "web-backend" | "hardware-systems";
  proofType: "Repo" | "Badge" | "Certificate" | "Live Demo";
  proofLabel: string;
  proofUrl: string;
}

export const PROVEN_SKILLS: ProofSkill[] = [
  {
    name: "Python",
    category: "ai-cloud",
    proofType: "Repo",
    proofLabel: "Hydraulic-System-Health & Dell-Pulse",
    proofUrl: "https://github.com/pruthvikrishnang/Hydraulic-System-Health",
  },
  {
    name: "Google ADK 2.0 & Gemini",
    category: "ai-cloud",
    proofType: "Repo",
    proofLabel: "AI Customer Support Agent + ADK Badge",
    proofUrl: "https://github.com/pruthvikrishnang/customer-support-agent",
  },
  {
    name: "scikit-learn & NumPy",
    category: "ai-cloud",
    proofType: "Repo",
    proofLabel: "1.57% test RMSE on 2,205 UCI cycles",
    proofUrl: "https://github.com/pruthvikrishnang/Hydraulic-System-Health",
  },
  {
    name: "Streamlit",
    category: "ai-cloud",
    proofType: "Repo",
    proofLabel: "Dell Pulse & Hydraulic Health Dashboards",
    proofUrl: "https://github.com/pruthvikrishnang/Dell-Pulse",
  },
  {
    name: "Google Cloud (Vertex AI, BigQuery, Cloud Run)",
    category: "ai-cloud",
    proofType: "Badge",
    proofLabel: "150+ Arcade & Skill Badges (Legend Tier)",
    proofUrl: "https://www.skills.google/public_profiles/ba74db92-3bac-48eb-bcac-817515ef0ac9",
  },
  {
    name: "CLI Coding Agents",
    category: "ai-cloud",
    proofType: "Certificate",
    proofLabel: "Claude Code (Analytics Vidhya) + Kaggle AI Agents",
    proofUrl: "https://www.kaggle.com/pruthvikrishnang",
  },
  {
    name: "TypeScript & JavaScript",
    category: "web-backend",
    proofType: "Repo",
    proofLabel: "Capsule Hub Extension & GPA_calci",
    proofUrl: "https://github.com/pruthvikrishnang/capsule-hub-extension",
  },
  {
    name: "HTML, CSS & JavaScript",
    category: "web-backend",
    proofType: "Repo",
    proofLabel: "GPA_calci & FreelanceHub 2.0",
    proofUrl: "https://github.com/pruthvikrishnang/GPA_calci",
  },
  {
    name: "Node.js & Express",
    category: "web-backend",
    proofType: "Repo",
    proofLabel: "FreelanceHub 2.0 Marketplace",
    proofUrl: "https://github.com/pruthvikrishnang",
  },
  {
    name: "MySQL",
    category: "web-backend",
    proofType: "Repo",
    proofLabel: "FreelanceHub 2.0 + Cloud SQL Migration Badge",
    proofUrl: "https://www.credly.com/badges/62cc0b8d-df2f-405a-81c4-7b02292e5f92/public_url",
  },
  {
    name: "Firebase",
    category: "web-backend",
    proofType: "Badge",
    proofLabel: "Develop Serverless Apps with Firebase",
    proofUrl: "https://www.credly.com/badges/d1563889-ba3d-49a2-a1dd-ae3e9d2db2e0/public_url",
  },
  {
    name: "Google Sheets API",
    category: "web-backend",
    proofType: "Badge",
    proofLabel: "BigQuery + Sheets & Apps Script Badges",
    proofUrl: "https://www.credly.com/badges/be8038ea-2fa9-4624-861b-84c0969367c7/public_url",
  },
  {
    name: "ESP32 & Embedded C/C++",
    category: "hardware-systems",
    proofType: "Repo",
    proofLabel: "Smart_Home_Automation (ESP32 + MQTT PWA)",
    proofUrl: "https://github.com/pruthvikrishnang/Smart_Home_Automation",
  },
  {
    name: "RFID (MFRC522) & NodeMCU",
    category: "hardware-systems",
    proofType: "Certificate",
    proofLabel: "Selected for RVU Exhibition (Electronics Project)",
    proofUrl: "#credentials",
  },
  {
    name: "Technical Writing & Scripting",
    category: "web-backend",
    proofType: "Certificate",
    proofLabel: "The Hindu STEP Plus Score 8 (B2)",
    proofUrl: "#credentials",
  },
];

export const LEARNING_SKILLS: { name: string; note: string }[] = [
  { name: "React Native (Expo)", note: "Building cross-platform iOS/Android screens at startup" },
  { name: "Docker", note: "Basic containerization & Cloud Run workflows" },
  { name: "ESP8266 / RP2040 / MicroPython", note: "Microcontroller prototyping & sensor labs" },
  { name: "Arduino", note: "Embedded firmware prototyping" },
  { name: "Wokwi & Cisco Packet Tracer", note: "Hardware & network simulation" },
  { name: "C / C++", note: "Core DSA & microcontroller firmware" },
];
