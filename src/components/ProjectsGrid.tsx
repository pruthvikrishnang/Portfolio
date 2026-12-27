"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronDown, Github, Globe } from "lucide-react";
import type { DemoComponentKey, PortfolioProject } from "@/data/projects";
import { useActiveRole } from "@/components/RoleContext";

const CapsuleHubSimulator = dynamic(
  () => import("@/components/CapsuleHubSimulator").then((m) => m.CapsuleHubSimulator),
  {
    ssr: false,
    loading: () => (
      <div className="font-mono-tech rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs text-[var(--ink-muted)]">
        Loading interactive Capsule Hub simulation…
      </div>
    ),
  }
);

function DemoRenderer({ demoKey }: { demoKey?: DemoComponentKey }) {
  if (demoKey === "capsule-hub") {
    return <CapsuleHubSimulator />;
  }
  return null;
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

interface ProjectsGridProps {
  projects: PortfolioProject[];
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const { activeRole } = useActiveRole();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  // Order projects: featured first, then role matches (preserving curated order)
  const { featuredProjects, gridProjects } = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    const rest = projects
      .filter((p) => !p.featured)
      .slice()
      .sort((a, b) => {
        const aMatch = a.roles.includes(activeRole.slug) ? 0 : 1;
        const bMatch = b.roles.includes(activeRole.slug) ? 0 : 1;
        if (aMatch !== bMatch) return aMatch - bMatch;
        return a.order - b.order;
      });
    return { featuredProjects: featured, gridProjects: rest };
  }, [projects, activeRole.slug]);

  function scrollCardIntoView(slug: string) {
    const el = cardRefs.current[slug];
    if (!el || typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
      });
    });
  }

  // Open matching project card from URL hash (#slug) or Role Picker event
  useEffect(() => {
    const validSlugs = new Set(projects.map((p) => p.slug));

    const syncFromHash = () => {
      const hashSlug = window.location.hash.replace(/^#/, "");
      if (hashSlug && validSlugs.has(hashSlug)) {
        setOpenSlug(hashSlug);
        setTimeout(() => scrollCardIntoView(hashSlug), 80);
      }
    };

    const onOpenProject = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      if (slug && validSlugs.has(slug)) {
        setOpenSlug(slug);
        setTimeout(() => scrollCardIntoView(slug), 80);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("open-project-card", onOpenProject);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("open-project-card", onOpenProject);
    };
  }, [projects]);

  // Escape closes the currently open project
  useEffect(() => {
    if (!openSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenSlug(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSlug]);

  function toggleProject(slug: string) {
    setOpenSlug((prev) => {
      const next = prev === slug ? null : slug;
      if (next) {
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", `#${next}`);
        }
        setTimeout(() => scrollCardIntoView(next), 120);
      }
      return next;
    });
  }

  function renderCard(project: PortfolioProject, isFeaturedSlot: boolean) {
    const isOpen = openSlug === project.slug;
    const isRoleMatch = project.roles.includes(activeRole.slug);
    const firstHighlight = project.highlights[0];
    const panelId = `project-panel-${project.slug}`;

    return (
      <article
        key={project.slug}
        id={project.slug}
        ref={(el) => {
          cardRefs.current[project.slug] = el;
        }}
        className={`scroll-mt-20 rounded-[6px] border bg-[var(--bg-canvas)] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFeaturedSlot || isOpen ? "lg:col-span-2" : ""
        } ${
          isOpen
            ? "border-[var(--accent-primary)] shadow-sm"
            : isRoleMatch
            ? "border-[var(--border-strong)] bg-[var(--bg-surface)]/35 hover:border-[var(--accent-primary)]/70"
            : "border-[var(--border-hairline)] hover:border-[var(--border-strong)]"
        }`}
      >
        {/* Header bar: toggle button + standalone repo link (no nested interactive elements) */}
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => toggleProject(project.slug)}
            className="group flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {project.badges.map((badge, idx) => (
                <span
                  key={badge}
                  className={`font-mono-tech rounded-[4px] px-2 py-0.5 text-[11px] font-medium ${
                    idx === 0 && project.featured
                      ? "bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                      : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)]"
                  }`}
                >
                  {badge}
                </span>
              ))}
              {isRoleMatch && (
                <span className="font-mono-tech rounded-[4px] border border-[var(--accent-primary)]/50 bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-primary)]">
                  Role match
                </span>
              )}
              <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                · Updated {formatDate(project.fallbackUpdatedAt)}
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-bold text-[var(--ink-primary)] transition-colors duration-150 group-hover:text-[var(--accent-primary)] sm:text-xl">
                {project.name}
              </h3>
            </div>

            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {project.summary}
            </p>

            {firstHighlight && (
              <p className="font-mono-tech mt-2 text-xs text-[var(--accent-secondary)]">
                ★ {firstHighlight}
              </p>
            )}
          </button>

          {/* Standalone links & expand indicator (sibling to button, never nested) */}
          <div className="flex shrink-0 items-center gap-2 self-start">
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Repo</span>
              </a>
            ) : (
              <span className="font-mono-tech rounded-[4px] border border-[var(--border-hairline)] px-2.5 py-1.5 text-[11px] text-[var(--ink-muted)]">
                Hardware
              </span>
            )}

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              aria-label={isOpen ? `Collapse ${project.name}` : `Expand ${project.name}`}
              onClick={() => toggleProject(project.slug)}
              className="font-mono-tech inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--ink-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <span>{isOpen ? "Close" : "Details"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "rotate-180 text-[var(--accent-primary)]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Smooth CSS grid-row expansion keeping all details in SSR HTML for SEO */}
        <div
          id={panelId}
          aria-hidden={!isOpen}
          className={`grid transition-[grid-template-rows] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`border-t border-[var(--border-hairline)] px-4 pb-5 pt-4 sm:px-5 ${
                !isOpen ? "invisible" : ""
              }`}
            >
              {/* Stagger 1: Problem & What I Built */}
              <div
                className={`grid grid-cols-1 gap-4 transition-all duration-300 ease-out md:grid-cols-2 ${
                  isOpen
                    ? "translate-y-0 opacity-100 delay-75"
                    : "translate-y-1 opacity-0"
                }`}
              >
                <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                  <p className="font-mono-tech text-[11px] uppercase text-[var(--ink-muted)]">
                    Problem
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-primary)]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                  <p className="font-mono-tech text-[11px] uppercase text-[var(--ink-muted)]">
                    What I Built
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-primary)]">
                    {project.built}
                  </p>
                </div>
              </div>

              {/* Stagger 2: All Highlights & Tech Stack & Live Demo */}
              <div
                className={`mt-4 space-y-3 transition-all duration-300 ease-out ${
                  isOpen
                    ? "translate-y-0 opacity-100 delay-150"
                    : "translate-y-1 opacity-0"
                }`}
              >
                {project.highlights.length > 0 && (
                  <div>
                    <p className="font-mono-tech mb-1.5 text-[11px] uppercase text-[var(--ink-muted)]">
                      Highlights
                    </p>
                    <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)] sm:text-sm">
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-medium text-[var(--accent-primary-ink)] transition-opacity duration-150 hover:opacity-90"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Stagger 3: Lazy-loaded custom interactive demo (only mounts when opened) */}
              {isOpen && project.demoComponent && (
                <div className="mt-5 transition-opacity duration-300 delay-200">
                  <DemoRenderer demoKey={project.demoComponent} />
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="mt-8 space-y-4">
      {/* Featured Full-Width Card(s) */}
      {featuredProjects.length > 0 && (
        <div className="grid grid-cols-1 gap-4">
          {featuredProjects.map((p) => renderCard(p, true))}
        </div>
      )}

      {/* 2-Column Desktop / 1-Column Mobile Grid */}
      {gridProjects.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {gridProjects.map((p) => renderCard(p, false))}
        </div>
      )}
    </div>
  );
}
