import { getPortfolioProjects } from "@/lib/github";
import { getGitHubContributions } from "@/lib/github-contributions";
import { PortfolioShell } from "@/components/PortfolioShell";

export default async function HomePage() {
  const [projects, contributions] = await Promise.all([
    getPortfolioProjects(),
    getGitHubContributions(),
  ]);
  return (
    <PortfolioShell
      projects={projects}
      contributions={contributions}
      initialRoleSlug="applied-ai"
    />
  );
}
