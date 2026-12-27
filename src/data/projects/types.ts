import type { RoleSlug } from "@/data/roles";

export type DemoComponentKey = "capsule-hub";

export interface PortfolioProject {
  slug: string;
  repoName?: string;
  name: string;
  summary: string;
  badges: string[];
  highlights: string[];
  problem: string;
  built: string;
  stack: string[];
  repo?: string | null;
  demo?: string | null;
  demoComponent?: DemoComponentKey;
  roles: RoleSlug[];
  featured?: boolean;
  order: number;
  fallbackUpdatedAt: string;
  isLiveFromGitHub?: boolean;
}
