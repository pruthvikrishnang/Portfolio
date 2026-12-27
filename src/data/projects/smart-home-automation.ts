import type { PortfolioProject } from "./types";

export const smartHomeAutomation: PortfolioProject = {
  slug: "smart-home-automation",
  repoName: "Smart_Home_Automation",
  name: "Smart Home Automation",
  summary:
    "ESP32 multi-sensor firmware paired with a Progressive Web App featuring in-app MQTT broker settings.",
  badges: ["IoT + PWA"],
  highlights: [
    "XERJ Corpus Hub Invite from founder for open-source contribution",
    "4-sensor automation (MQ2 gas, PIR, DHT11, LDR) with live PWA MQTT config",
  ],
  problem:
    "Embedded IoT demos often hardcode Wi-Fi/MQTT credentials and lack a responsive web control surface.",
  built:
    "ESP32 firmware reading MQ2 gas, PIR, DHT11, and LDR sensors paired with a Progressive Web App featuring in-app MQTT broker settings.",
  stack: ["C/C++", "ESP32", "PWA", "MQTT", "JavaScript"],
  repo: "https://github.com/pruthvikrishnang/Smart_Home_Automation",
  roles: ["full-stack", "researcher"],
  order: 4,
  fallbackUpdatedAt: "2026-08-18T00:00:00Z",
};
