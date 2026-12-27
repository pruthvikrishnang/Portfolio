import type { PortfolioProject } from "./types";

export const rfidLibraryAutomation: PortfolioProject = {
  slug: "rfid-library-automation",
  name: "RFID Library Automation",
  summary:
    "Contactless NodeMCU and MFRC522 RFID checkout system logging book transactions to Google Sheets.",
  badges: ["Exhibition Selected", "Hardware"],
  highlights: [
    "Selected for RV University exhibition round",
    "Real-time contactless book issue/return logged to Google Sheets via Apps Script",
  ],
  problem:
    "Manual library checkouts are slow and error-prone without contactless student and book tracking.",
  built:
    "Hardware electronics build using NodeMCU (ESP8266) and an MFRC522 RFID reader logging real-time book issue/return transactions to Google Sheets via Apps Script.",
  stack: ["C/C++", "NodeMCU", "MFRC522 RFID", "Google Sheets API", "Apps Script"],
  repo: null,
  roles: ["researcher"],
  order: 9,
  fallbackUpdatedAt: "2026-05-05T00:00:00Z",
};
