"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, Check, Copy, FileDown, Github, Linkedin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { useActiveRole } from "@/components/RoleContext";
import { withBasePath } from "@/lib/paths";

export function HeroSection() {
  const { activeRole } = useActiveRole();
  const activeRoleLabel = activeRole.label;
  const activeResumeHref = withBasePath(activeRole.resumeFile);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  function handlePhotoMove(e: React.PointerEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  }

  function handlePhotoLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[var(--border-hairline)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns: Identity, goal, plain statement, 2-click CTAs */}
          <div className="lg:col-span-7">
            <div className="font-mono-tech mb-4 inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-muted)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>GOAL: {activeRoleLabel.toUpperCase()}</span>
              <span aria-hidden="true">·</span>
              <span>BENGALURU</span>
            </div>

            <h1
              id="hero-heading"
              className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              {SITE_CONFIG.name}
            </h1>

            <p className="mt-5 max-w-[62ch] text-base leading-[1.65] text-[var(--ink-muted)] sm:text-lg">
              {SITE_CONFIG.openingStatement}
            </p>

            {/* Primary 1-2 click recruiter actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={activeResumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-[var(--accent-primary-ink)] transition-opacity duration-150 hover:opacity-90"
              >
                <FileDown className="h-4 w-4" strokeWidth={1.75} />
                <span>Download Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)]"
              >
                <span>Projects</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--border-strong)]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      strokeWidth={2}
                    />
                    <span className="text-[var(--accent-primary)]">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.75} />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.75} />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>

          {/* Right 5 columns: Studio Portrait + Schematic Telemetry */}
          <div className="lg:col-span-5">
            <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <div
                onPointerMove={handlePhotoMove}
                onPointerLeave={handlePhotoLeave}
                style={{
                  transform: tilt.active
                    ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
                    : "perspective(900px) rotateX(0deg) rotateY(0deg)",
                }}
                className="group relative overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] transition-transform duration-200 ease-out hover:border-[var(--accent-primary)]"
              >
                <Image
                  src={withBasePath("/images/pruthvi-studio.jpg")}
                  alt="Portrait of Pruthvi Krishna N G in a blue blazer"
                  width={600}
                  height={600}
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:aspect-square"
                />

                {/* Pointer-tracking emerald signal sheen */}
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle 180px at ${tilt.gx}% ${tilt.gy}%, rgba(52, 211, 153, 0.18), transparent 70%)`,
                  }}
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
                    tilt.active ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* PCB corner calibration brackets on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[var(--accent-primary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[var(--accent-primary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--accent-secondary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--accent-secondary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div
                  aria-hidden="true"
                  className="font-mono-tech pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-[3px] border border-[var(--accent-primary)]/50 bg-[var(--bg-canvas)]/90 px-2 py-0.5 text-[10px] text-[var(--accent-primary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  SIG_LOCK · {activeRoleLabel.toUpperCase()}
                </div>
              </div>

              <dl className="font-mono-tech mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                  <dt className="text-[var(--ink-muted)]">YEAR 1 CGPA</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                    9.19 / 10
                  </dd>
                </div>
                <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                  <dt className="text-[var(--ink-muted)]">MERIT SCHOLAR</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                    Rank 30 / 56
                  </dd>
                </div>
                <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                  <dt className="text-[var(--ink-muted)]">GCP ARCADE</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[var(--accent-primary)]">
                    150+ Badges · Legend
                  </dd>
                </div>
                <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                  <dt className="text-[var(--ink-muted)]">RECOGNITION</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[var(--accent-secondary)]">
                    AI Lounge Invite
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
