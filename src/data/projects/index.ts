import type { PortfolioProject } from "./types";
import { capsuleHub } from "./capsule-hub";
import { customerSupportAgent } from "./customer-support-agent";
import { hydraulicSystemHealth } from "./hydraulic-system-health";
import { smartHomeAutomation } from "./smart-home-automation";
import { dellPulse } from "./dell-pulse";
import { batteryGuard } from "./battery-guard";
import { freelanceHub2 } from "./freelancehub-2";
import { gpaCalci } from "./gpa-calci";
import { rfidLibraryAutomation } from "./rfid-library-automation";

export type { PortfolioProject, DemoComponentKey } from "./types";

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  capsuleHub,
  customerSupportAgent,
  hydraulicSystemHealth,
  smartHomeAutomation,
  dellPulse,
  batteryGuard,
  freelanceHub2,
  gpaCalci,
  rfidLibraryAutomation,
].sort((a, b) => a.order - b.order);
