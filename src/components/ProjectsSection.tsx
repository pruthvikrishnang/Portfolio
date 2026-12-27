import { ExternalLink, Github } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import type { ContributionCalendarData } from "@/lib/github-contributions";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { GitHubActivitySection } from "@/components/GitHubActivitySection";

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  contributions: ContributionCalendarData;
  highlightedRepoNames?: string[];
}

export function ProjectsSection({
  projects,
  contributions,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-hairline)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
              GitHub Synced · Click Any Project to Expand
            </p>
            <h2
              id="projects-heading"
              className="mt-1 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold text-[var(--ink-primary)]"
            >
              Selected Projects
            </h2>
          </div>
          <a
            href="https://github.com/pruthvikrishnang"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] hover:text-[var(--accent-primary)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github.com/pruthvikrishnang</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <ProjectsGrid projects={projects} />

        <GitHubActivitySection calendar={contributions} />
      </div>
    </section>
  );
}
