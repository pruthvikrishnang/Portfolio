export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  kind: "startup" | "club";
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  metric: string;
  details: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "ai" | "cloud" | "security-net" | "competitions";
  verifyUrl?: string;
  note?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Operations Core Team Member",
    organization: "Iterium Club, RV University",
    period: "Oct 2026 – Present",
    kind: "club",
    summary: "Core operations member coordinating logistics, schedules, and club execution.",
    highlights: [
      "Coordinate operations, planning, and cross-team execution for campus club activities.",
    ],
  },
  {
    role: "Developer",
    organization: "Early-Stage Startup (name withheld)",
    period: "Sep 2026 – Present",
    kind: "startup",
    summary: "Building a Progressive Web App from scratch with a small product team.",
    highlights: [
      "Built multiple interfaces, pages, and interactive screens from the ground up.",
      "Shipped end-to-end product features in the startup's initial build phase.",
    ],
  },
  {
    role: "Developer & Tech Stack Researcher",
    organization: "Early-Stage Startup (name withheld)",
    period: "Jun 2026 – Present",
    kind: "startup",
    summary: "Building a cross-platform iOS and Android application.",
    highlights: [
      "Evaluated and selected the tech stack for each layer of the application.",
      "Built multiple cross-platform screens and core product features.",
    ],
  },
  {
    role: "Tech Core Team Member",
    organization: "Agent Blazer Club, RV University",
    period: "Jul 2026 – Present",
    kind: "club",
    summary: "Core technical contributor supporting club engineering initiatives and events.",
    highlights: [
      "Collaborate with the core tech team on technical sessions, tooling, and event execution.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "RV University, Bengaluru",
    degree: "B.Tech (Hons.) CSE — AI/ML Specialisation, Finance Minor",
    period: "2025 – 2029",
    metric: "9.19 CGPA (Year 1)",
    details: [
      "Merit Scholarship 2025–26, School of CSE: ranked 30th of 56 recipients (9.19 CGPA as listed for the award; Sem 1: 9.04, Sem 2: 9.33).",
      "Tech Core Team Member at Agent Blazer Club & Operations Core Team Member at Iterium Club, RV University.",
    ],
  },
  {
    institution: "Deeksha PU College",
    degree: "Class XII (PCMC) — Karnataka State Board",
    period: "2023 – 2025",
    metric: "95.16%",
    details: [
      "Academic Captain and Sports Team Lead for 2 years.",
      "Awarded Certificate of Excellence & Medal on stage.",
    ],
  },
  {
    institution: "St. Dominic's School",
    degree: "Class X — CISCE (ICSE)",
    period: "2023",
    metric: "94.4%",
    details: ["Abacus Competition Winner (twice)."],
  },
];

export const ACHIEVEMENTS: { title: string; detail: string }[] = [
  {
    title: "Merit Scholarship 2025–26 (RV University)",
    detail: "Ranked 30th of 56 recipients in School of CSE with 9.19 CGPA.",
  },
  {
    title: "Google Cloud Arcade — Legend Tier",
    detail: "Participant (120+ points, 150+ skill & game badges across Cloud, AI, and Security).",
  },
  {
    title: "Naukri Campus Codequezt #29",
    detail: "Rank #98 among ~10,000 participants nationwide in a 2-hour coding contest.",
  },
  {
    title: "Naukri Campus CareerVerse",
    detail: "Rank #30 among 15,000+ participants; Gold Performance Scorecard (Top 1%).",
  },
  {
    title: "CodeCon 2025 (RV University)",
    detail: "Qualified Round 1 in both 1st and 2nd semesters — Top 20 among 500+ students.",
  },
  {
    title: "Circuitrix 3.0 & Hardware Exhibition",
    detail: "Selected for Round 2 of Circuitrix 3.0; Smart RFID Library System selected for university exhibition.",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "gcp-level3-genai",
    title: "Level 3: Generative AI",
    issuer: "Google Cloud",
    date: "2026",
    category: "ai",
    verifyUrl: "https://www.skills.google/public_profiles/ba74db92-3bac-48eb-bcac-817515ef0ac9",
  },
  {
    id: "kaggle-ai-agents",
    title: "5-Day AI Agents: Intensive Vibe Coding Course",
    issuer: "Kaggle & Google",
    date: "Jul 2026",
    category: "ai",
    verifyUrl: "https://www.kaggle.com/pruthvikrishnang",
  },
  {
    id: "analytics-vidhya-claude",
    title: "Claude Code: The Coding Assistant",
    issuer: "Analytics Vidhya",
    date: "Oct 2026",
    category: "ai",
  },
  {
    id: "azure-ai-fundamentals",
    title: "Azure AI Fundamentals",
    issuer: "Microsoft / CloudThat / Nasscom / RVU",
    date: "Mar 2026",
    category: "ai",
  },
  {
    id: "ms-ai-skills-fest",
    title: "Microsoft AI Skills Fest 2026",
    issuer: "Microsoft",
    date: "2026",
    category: "ai",
  },
  {
    id: "nasscom-genai",
    title: "Generative AI Literacy",
    issuer: "Nasscom FutureSkills Prime",
    date: "Oct 2025",
    category: "ai",
  },
  {
    id: "sap-ai-fundamentals",
    title: "Introducing AI Fundamentals",
    issuer: "SAP Learning",
    date: "Aug 2026",
    category: "ai",
    verifyUrl: "https://badger.learning.sap.com/verify/xuvig-luleg-bomuk-cagit-gadyl",
  },
  {
    id: "gcp-genai-studio",
    title: "Introduction to Generative AI Studio",
    issuer: "Google Cloud / Simplilearn SkillUP",
    date: "Mar 2026",
    category: "cloud",
  },
  {
    id: "gcp-study-jam",
    title: "Google Cloud Study Jam (20 Skill Badges)",
    issuer: "GDG On Campus — RV University",
    date: "2025",
    category: "cloud",
    verifyUrl: "https://www.skills.google/public_profiles/ba74db92-3bac-48eb-bcac-817515ef0ac9",
  },
  {
    id: "gcp-api-gateway",
    title: "Get Started with API Gateway Skill Badge",
    issuer: "Google Cloud",
    date: "Oct 2025",
    category: "cloud",
    verifyUrl: "https://www.credly.com/go/nTWx7YyN",
  },
  {
    id: "iucee-ai-for-all",
    title: "Artificial Intelligence for All (4 Webinars)",
    issuer: "IUCEE Foundation",
    date: "Jun–Jul 2026",
    category: "ai",
  },
  {
    id: "scaler-llama",
    title: "Understanding the Architecture Behind LLAMA Model",
    issuer: "Scaler Masterclass",
    date: "Dec 2025",
    category: "ai",
  },
  {
    id: "hp-cybersecurity",
    title: "Introduction to Cybersecurity Awareness",
    issuer: "HP LIFE / HP Foundation",
    date: "Mar 2026",
    category: "security-net",
  },
  {
    id: "hp-ai-business",
    title: "AI for Business Professionals",
    issuer: "HP LIFE / HP Foundation",
    date: "Jan 2026",
    category: "ai",
  },
  {
    id: "ibm-networking",
    title: "Computer Networking Basics: How Computers Communicate",
    issuer: "IBM SkillsBuild",
    date: "Aug 2026",
    category: "security-net",
  },
  {
    id: "deloitte-forage",
    title: "Technology Job Simulation (Coding & Development)",
    issuer: "Deloitte (via Forage)",
    date: "May 2026",
    category: "cloud",
  },
  {
    id: "careerverse-gold",
    title: "CareerVerse Gold Performance Scorecard (Top 1%)",
    issuer: "Naukri Campus",
    date: "2026",
    category: "competitions",
    verifyUrl:
      "https://www.naukri.com/campus/certificates/careerverse_2026_checklist_gold_certificate/v0/69ba7be9ed6f5c0c38852766",
    note: "Rank #30 of 15,000+",
  },
  {
    id: "codequezt-29",
    title: "Codequezt #29 Coding Challenge",
    issuer: "Naukri Campus",
    date: "Mar 2026",
    category: "competitions",
    note: "Rank #98 of ~10,000",
  },
  {
    id: "step-plus",
    title: "STEP Plus English Proficiency (Score 8 / CEFR B2)",
    issuer: "The Hindu Group",
    date: "Oct 2025",
    category: "competitions",
  },
  {
    id: "rvu-dataquest",
    title: "DATAQUEST 26 / INNOVATEX 26",
    issuer: "RV University (SoCSE)",
    date: "Apr 2026",
    category: "competitions",
  },
  {
    id: "rvu-git-workshop",
    title: "GIT & GitHub Hands-on Exploration Workshop",
    issuer: "IEEE WIE & RV University",
    date: "Oct 2025",
    category: "cloud",
  },
  {
    id: "rudra-cognify",
    title: "Cognify 2026 (Agentic-AI Workshop) & Data to Intelligence",
    issuer: "Rudra Club, RV University",
    date: "Feb 2026",
    category: "ai",
  },
  {
    id: "stemup-uiux",
    title: "UI/UX Workshop — Best Award 2025",
    issuer: "Stemup (Pragnova)",
    date: "2025",
    category: "competitions",
  },
  {
    id: "quizoff-2026",
    title: "QuizOff 2026: India's Biggest AI Quiz",
    issuer: "CampusCrew & Unstop",
    date: "Jul 2026",
    category: "competitions",
  },
];
