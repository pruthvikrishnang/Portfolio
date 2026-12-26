import { ExternalLink, Github, Globe } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import type { ContributionCalendarData } from "@/lib/github-contributions";
import { CapsuleHubSimulator } from "@/components/CapsuleHubSimulator";
import { GitHubActivitySection } from "@/components/GitHubActivitySection";

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  contributions: ContributionCalendarData;
  highlightedRepoNames?: string[];
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "2027";
  }
}

export function ProjectsSection({
  projects,
  contributions,
  highlightedRepoNames = [],
}: ProjectsSectionProps) {
  const highlightSet = new Set(highlightedRepoNames.map((n) => n.toLowerCase()));
  const mainProject = projects.find((p) => p.slug === "capsule-hub") ?? projects[0];
  const otherProjects = projects.filter((p) => p.slug !== mainProject?.slug);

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
              GitHub Synced · Problem → Build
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

        {/* Featured Main Project: Capsule Hub + Interactive Walkthrough */}
        {mainProject && (
          <article className="mt-8 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech rounded-[4px] bg-[var(--accent-primary)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-primary-ink)]">
                    MAIN PROJECT
                  </span>
                  {mainProject.badgeNote && (
                    <span className="font-mono-tech rounded-[4px] border border-[var(--accent-secondary)]/50 bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--accent-secondary)]">
                      {mainProject.badgeNote}
                    </span>
                  )}
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    Updated {formatDate(mainProject.fallbackUpdatedAt)}
                  </span>
                </div>

                <h3 className="mt-2 text-2xl font-bold text-[var(--ink-primary)]">
                  {mainProject.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {mainProject.repoUrl && (
                  <a
                    href={mainProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Repository</span>
                  </a>
                )}
                {mainProject.demoUrl && (
                  <a
                    href={mainProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-medium text-[var(--accent-primary-ink)]"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                <p className="font-mono-tech text-[11px] uppercase text-[var(--ink-muted)]">
                  Problem
                </p>
                <p className="mt-1 text-sm text-[var(--ink-primary)]">
                  {mainProject.problem}
                </p>
              </div>
              <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                <p className="font-mono-tech text-[11px] uppercase text-[var(--ink-muted)]">
                  What I Built
                </p>
                <p className="mt-1 text-sm text-[var(--ink-primary)]">
                  {mainProject.built}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {mainProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--ink-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5">
              <CapsuleHubSimulator />
            </div>
          </article>
        )}

        {/* Asymmetric Schematic Index for Remaining Projects */}
        <div className="mt-8 divide-y divide-[var(--border-hairline)] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          {otherProjects.map((project) => {
            const isHighlighted = highlightSet.has(project.repoName.toLowerCase());
            return (
              <article
                key={project.slug}
                className={`p-5 transition-colors duration-150 sm:p-6 ${
                  isHighlighted ? "bg-[var(--bg-surface)]/70" : ""
                }`}
              >
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                        {project.title}
                      </h3>
                      {isHighlighted && (
                        <span className="font-mono-tech rounded-[4px] border border-[var(--accent-primary)]/50 px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent-primary)]">
                          ROLE MATCH
                        </span>
                      )}
                    </div>

                    <div className="font-mono-tech mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                      <span>Updated {formatDate(project.fallbackUpdatedAt)}</span>
                      {project.badgeNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--accent-secondary)]">
                            {project.badgeNote}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Repo</span>
                        </a>
                      ) : (
                        <span className="font-mono-tech rounded-[4px] border border-[var(--border-hairline)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)]">
                          Hardware Build (No Repo)
                        </span>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-[4px] bg-[var(--accent-primary)] px-2.5 py-1 text-xs font-medium text-[var(--accent-primary-ink)]"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 lg:col-span-8">
                    <p className="text-sm text-[var(--ink-muted)]">
                      <span className="font-mono-tech mr-1.5 text-xs font-medium text-[var(--ink-primary)]">
                        PROBLEM:
                      </span>
                      {project.problem}
                    </p>
                    <p className="text-sm text-[var(--ink-primary)]">
                      <span className="font-mono-tech mr-1.5 text-xs font-medium text-[var(--accent-primary)]">
                        BUILT:
                      </span>
                      {project.built}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <GitHubActivitySection calendar={contributions} />
      </div>
    </section>
  );
}
