"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, FileDown, Github, Linkedin, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { useActiveRole } from "@/components/RoleContext";
import { withBasePath } from "@/lib/paths";

export function ContactSection() {
  const { activeRole } = useActiveRole();
  const activeResumeHref = withBasePath(activeRole.resumeFile);
  const activeResumeLabel = activeRole.resumeLabel;
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
                Direct Channel
              </p>
              <h2
                id="contact-heading"
                className="mt-1 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold text-[var(--ink-primary)]"
              >
                Let&apos;s Build Something Real
              </h2>
              <p className="mt-2 max-w-[56ch] text-sm text-[var(--ink-muted)] sm:text-base">
                Open to Applied AI / LLM, Software Engineering, Full-Stack, and Student Researcher roles or internships in Bengaluru and remote.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={activeResumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-[var(--accent-primary-ink)] transition-opacity duration-150 hover:opacity-90"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download {activeResumeLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--accent-primary)]" />
                      <span className="text-[var(--accent-primary)]">
                        Copied {SITE_CONFIG.email}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--ink-muted)]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2.5 lg:col-span-5">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center justify-between rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span className="font-mono-tech text-xs sm:text-sm">
                    {SITE_CONFIG.email}
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>

              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span className="font-mono-tech text-xs sm:text-sm">
                    {SITE_CONFIG.phone}
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>LinkedIn — /in/pruthvikrishnang</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>GitHub — @pruthvikrishnang</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>
            </div>
          </div>
        </div>

        <footer className="font-mono-tech mt-8 flex flex-col items-start justify-between gap-2 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <span>
            © 2027 {SITE_CONFIG.name} · {SITE_CONFIG.location}
          </span>
          <span>Built with Next.js, TypeScript &amp; Tailwind CSS</span>
        </footer>
      </div>
    </section>
  );
}
