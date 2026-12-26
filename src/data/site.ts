export const SITE_CONFIG = {
  name: "Pruthvi Krishna N G",
  shortName: "pruthvi.dev",
  location: "Bengaluru, India",
  email: "pruthvikrishnang3@gmail.com",
  phone: "+91 9113931354",
  githubUsername: "pruthvikrishnang",
  githubUrl: "https://github.com/pruthvikrishnang",
  linkedinUrl: "https://linkedin.com/in/pruthvikrishnang/",
  kaggleUrl: "https://www.kaggle.com/pruthvikrishnang",
  skillsProfileUrl:
    "https://www.skills.google/public_profiles/ba74db92-3bac-48eb-bcac-817515ef0ac9",
  canonicalBaseUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-lac-one-l0z53e2lrt.vercel.app",
  headline: "Applied AI & Full-Stack Engineer",
  openingStatement:
    "Second-year B.Tech CSE (AI/ML, Finance minor) student at RV University (9.19 CGPA). I build LLM agents, CLI-native developer workflows, full-stack web & mobile products, and ESP32 hardware systems that talk to the web.",
  whatILikeBuilding: [
    {
      id: "agents",
      pin: "PIN_01",
      title: "AI Agents & Context Pipelines",
      description:
        "Tools that carry state across models and route queries to specialized workers—like Capsule Hub moving conversation context between ChatGPT, Claude, Gemini, and DeepSeek, and graph-based support agents on Google ADK 2.0.",
    },
    {
      id: "devtools",
      pin: "PIN_02",
      title: "CLI-First Developer Tooling",
      description:
        "Local-first utilities and terminal workflows. I work primarily from the command line, directing AI coding agents (Claude Code, OpenCode) to move from architecture to tested builds fast—reviewing diffs rather than writing boilerplate.",
    },
    {
      id: "hardware",
      pin: "PIN_03",
      title: "Hardware That Talks to the Web",
      description:
        "Bridging physical sensors and microcontrollers (ESP32, NodeMCU, MFRC522) with PWAs, MQTT brokers, and cloud sheets—from contactless RFID library logging to MQTT-configurable smart home firmware.",
    },
  ],
  dailyWorkflow: [
    "Start in the terminal: inspect repo state, define constraints, and launch CLI coding agents (Claude Code / OpenCode).",
    "Iterate on architecture and edge cases—reviewing generated diffs, running unit tests (pytest / TypeScript), and validating locally.",
    "Ship to web, browser extension, or microcontroller (ESP32/NodeMCU) and verify end-to-end telemetry.",
  ],
  dailyTools: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "C / C++", "SQL", "HTML / CSS"] },
    { group: "Frameworks & Data", items: ["Next.js", "React", "React Native (Expo)", "Node.js", "Express", "Streamlit", "scikit-learn", "MySQL", "Firebase"] },
    { group: "AI & Cloud", items: ["Google ADK 2.0", "Gemini API", "Vertex AI", "Claude Code", "OpenCode", "Google Cloud (GKE, Cloud Run, BigQuery)", "Docker (basic)"] },
    { group: "Hardware & Sim", items: ["ESP32", "ESP8266 / NodeMCU", "RP2040", "Arduino", "MicroPython", "MFRC522 RFID", "MQTT", "Wokwi", "Cisco Packet Tracer"] },
  ],
} as const;
