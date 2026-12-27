"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink, FileDown, Share2 } from "lucide-react";
import { ROLES, type RoleProfile } from "@/data/roles";
import { useActiveRole } from "@/components/RoleContext";
import { withBasePath } from "@/lib/paths";

export function HireMeSignalBus() {
  const { activeRole, setActiveRole } = useActiveRole();
  const [copiedUrl, setCopiedUrl] = useState(false);

  function handleSelectRole(role: RoleProfile) {
    setActiveRole(role);
    if (typeof window !== "undefined") {
      const targetPath = withBasePath(`/for/${role.slug}`);
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, "", targetPath);
      }
    }
  }

  async function handleCopyShareLink() {
    if (typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}${withBasePath(`/for/${activeRole.slug}`)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  }

  return (
    <section
      id="hire-bus"
      aria-labelledby="hire-bus-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
              Signal Bus · Role Router
            </p>
            <h2
              id="hire-bus-heading"
              className="mt-1 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold text-[var(--ink-primary)]"
            >
              Hire me as…
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-[var(--ink-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span className="text-[var(--accent-primary)]">
                    Copied /for/{activeRole.slug}
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share /for/{activeRole.slug}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Role Selector Rail */}
        <div
          role="tablist"
          aria-label="Target role selector"
          className="mt-6 flex flex-wrap gap-2"
        >
          {ROLES.map((role) => {
            const isActive = role.slug === activeRole.slug;
            return (
              <button
                key={role.slug}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectRole(role)}
                className={`group flex items-center gap-2 rounded-[4px] border px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span
                  className={`font-mono-tech text-[11px] ${
                    isActive
                      ? "text-[var(--accent-primary-ink)]/80"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  {role.pinCode}
                </span>
                <span>{role.label}</span>
              </button>
            );
          })}
        </div>

        {/* Schematic Trace Divider */}
        <div className="my-5 hidden items-center gap-2 md:flex" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
          <div className="h-[1px] flex-1 bg-[var(--accent-primary)]/50" />
          <span className="font-mono-tech text-[11px] text-[var(--accent-primary)]">
            ROUTING → /for/{activeRole.slug}
          </span>
          <div className="h-[1px] flex-1 bg-[var(--border-hairline)]" />
          <span className="h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)]" />
        </div>

        {/* Routed Output Panel */}
        <div
          role="tabpanel"
          aria-label={`${activeRole.label} profile`}
          className="mt-4 grid grid-cols-1 gap-6 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-5 sm:p-7 lg:grid-cols-12"
        >
          {/* Left 7 cols: Headline, Summary, Highlighted Skills, Projects */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <h3 className="text-xl font-bold leading-snug text-[var(--ink-primary)] sm:text-2xl">
                {activeRole.headline}
              </h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {activeRole.summary}
              </p>
            </div>

            <div>
              <p className="font-mono-tech mb-2 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Highlighted Skills for {activeRole.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeRole.highlightedSkills.map((skill) => (
                  <a
                    key={skill}
                    href="#skills"
                    className="font-mono-tech rounded-[4px] border border-[var(--accent-primary)]/40 bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {skill}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono-tech mb-2 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Matching Projects
              </p>
              <div className="flex flex-wrap gap-2">
                {activeRole.highlightedProjects.map((slug) => (
                  <a
                    key={slug}
                    href={`#${slug}`}
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.dispatchEvent(
                          new CustomEvent("open-project-card", { detail: slug })
                        );
                      }
                    }}
                    className="font-mono-tech inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <span>{slug}</span>
                    <ExternalLink className="h-3 w-3 text-[var(--ink-muted)]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Proof Telemetry + Role Resume Preview & Download */}
          <div className="flex flex-col justify-between gap-5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
            <div>
              <p className="font-mono-tech mb-3 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Verified Proof
              </p>
              <dl className="space-y-2.5">
                {activeRole.proofPoints.map((pt) => (
                  <div
                    key={pt.label}
                    className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-2 last:border-none last:pb-0"
                  >
                    <dt className="text-xs text-[var(--ink-muted)]">{pt.label}</dt>
                    <dd className="font-mono-tech text-right text-xs font-medium text-[var(--ink-primary)]">
                      {pt.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-4">
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                ROLE RESUME READY
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                {activeRole.resumeLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={withBasePath(activeRole.resumeFile)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-[var(--accent-primary)] px-3 py-2 text-xs font-medium text-[var(--accent-primary-ink)] transition-opacity duration-150 hover:opacity-90"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Preview / Download PDF</span>
                </a>
                <Link
                  href={`/for/${activeRole.slug}`}
                  className="inline-flex items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                >
                  Open URL
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
