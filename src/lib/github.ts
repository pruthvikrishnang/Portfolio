import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

interface GitHubRepoApi {
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  pushed_at: string;
  topics?: string[];
  fork: boolean;
}

let lastGoodCache: PortfolioProject[] | null = null;

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "pruthvi-portfolio-build",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${SITE_CONFIG.githubUsername}/repos?per_page=100&sort=pushed`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub API ${res.status}`);
    }

    const repos: GitHubRepoApi[] = await res.json();
    const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));

    // Merge curated entries with live GitHub metadata
    const merged: PortfolioProject[] = PORTFOLIO_PROJECTS.map((item) => {
      if (!item.repoName) return item;
      const live = byName.get(item.repoName.toLowerCase());
      if (!live) return item;
      return {
        ...item,
        repo: live.html_url || item.repo,
        demo: live.homepage || item.demo || null,
        fallbackUpdatedAt: live.pushed_at || item.fallbackUpdatedAt,
        isLiveFromGitHub: true,
      };
    });

    // Also include any extra repo tagged with `portfolio` topic not in curated list
    const curatedNames = new Set(
      PORTFOLIO_PROJECTS.map((p) => p.repoName?.toLowerCase()).filter(Boolean)
    );
    let nextOrder = PORTFOLIO_PROJECTS.length + 1;

    for (const r of repos) {
      if (!r.fork && r.topics?.includes("portfolio") && !curatedNames.has(r.name.toLowerCase())) {
        merged.push({
          slug: r.name.toLowerCase(),
          repoName: r.name,
          name: r.name.replace(/[-_]/g, " "),
          summary: r.description || "Shipped open-source repository on GitHub.",
          badges: ["GitHub"],
          highlights: [],
          problem: r.description || "Shipped open-source repository on GitHub.",
          built: r.description || "Built and maintained on GitHub.",
          stack: r.language ? [r.language] : ["GitHub"],
          repo: r.html_url,
          demo: r.homepage || null,
          roles: [],
          order: nextOrder++,
          fallbackUpdatedAt: r.pushed_at,
          isLiveFromGitHub: true,
        });
      }
    }

    lastGoodCache = merged;
    return merged;
  } catch {
    return lastGoodCache ?? PORTFOLIO_PROJECTS;
  }
}
