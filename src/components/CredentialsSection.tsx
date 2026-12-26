"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Award, Briefcase, ExternalLink, GraduationCap, Orbit as OrbitIcon, Trophy, X } from "lucide-react";
import { withBasePath } from "@/lib/paths";
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  type CertificateItem,
} from "@/data/credentials";

const BadgeExplorer = dynamic(
  () => import("@/components/BadgeExplorer").then((m) => m.BadgeExplorer),
  { ssr: false }
);

type CertFilter = "all" | CertificateItem["category"];

export function CredentialsSection() {
  const [certFilter, setCertFilter] = useState<CertFilter>("all");
  const [badgesOpen, setBadgesOpen] = useState(false);

  const visibleCerts =
    certFilter === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            Track Record
          </p>
          <h2
            id="credentials-heading"
            className="mt-1 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold text-[var(--ink-primary)]"
          >
            Experience, Education &amp; Credentials
          </h2>
        </div>

        {/* 3-Column Experience, Clubs & Education */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Column 1: Startup Experience */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[var(--accent-primary)]" />
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                Startup Experience
              </h3>
            </div>

            {EXPERIENCES.filter((e) => e.kind === "startup").map((exp, idx) => (
              <div
                key={`${exp.role}-${idx}`}
                className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                    {exp.role}
                  </h4>
                  <span className="font-mono-tech text-xs text-[var(--accent-primary)]">
                    {exp.period}
                  </span>
                </div>
                <p className="font-mono-tech mt-0.5 text-xs text-[var(--ink-muted)]">
                  {exp.organization}
                </p>
                <p className="mt-2 text-sm text-[var(--ink-primary)]">
                  {exp.summary}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-muted)]">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Column 2: College Clubs & Leadership */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[var(--accent-secondary)]" />
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                Clubs &amp; Leadership
              </h3>
            </div>

            {EXPERIENCES.filter((e) => e.kind === "club").map((exp, idx) => (
              <div
                key={`${exp.role}-${idx}`}
                className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                    {exp.role}
                  </h4>
                  <span className="font-mono-tech text-xs text-[var(--accent-secondary)]">
                    {exp.period}
                  </span>
                </div>
                <p className="font-mono-tech mt-0.5 text-xs text-[var(--ink-muted)]">
                  {exp.organization}
                </p>
                <p className="mt-2 text-sm text-[var(--ink-primary)]">
                  {exp.summary}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-muted)]">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Column 3: Education, Merit & Scholarships */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" />
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                Education, Merit &amp; Scholarships
              </h3>
            </div>

            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                    {edu.institution}
                  </h4>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {edu.period}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[var(--ink-muted)]">{edu.degree}</p>
                  <span className="font-mono-tech rounded-[4px] border border-[var(--accent-primary)]/40 bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-medium text-[var(--accent-primary)]">
                    {edu.metric}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-muted)]">
                  {edu.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements + Stage Recognition Photo */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[var(--accent-secondary)]" />
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                Honors &amp; Competitive Ranks
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.title}
                  className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                >
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {ach.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {ach.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="h-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
              <Image
                src={withBasePath("/images/pruthvi-award.jpg")}
                alt="Pruthvi Krishna N G receiving a Certificate of Excellence and medal on stage"
                width={500}
                height={340}
                sizes="(max-width: 1024px) 100vw, 380px"
                className="aspect-[4/3] w-full rounded-[4px] object-cover"
              />
              <p className="font-mono-tech mt-2 text-[11px] text-[var(--ink-muted)]">
                Academic Certificate of Excellence &amp; Medal · Class XII (95.16%)
              </p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h3 className="text-lg font-bold text-[var(--ink-primary)]">
              Certifications &amp; Learning Programs ({CERTIFICATES.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "All"],
                  ["ai", "AI & LLMs"],
                  ["cloud", "Cloud & Dev"],
                  ["security-net", "Security & Net"],
                  ["competitions", "Competitions & Comm"],
                ] as [CertFilter, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCertFilter(id)}
                  className={`font-mono-tech rounded-[4px] border px-2.5 py-1 text-xs transition-colors duration-150 ${
                    certFilter === id
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {cert.title}
                  </p>
                  <p className="font-mono-tech mt-1 text-xs text-[var(--ink-muted)]">
                    {cert.issuer} · {cert.date}
                  </p>
                  {cert.note && (
                    <p className="font-mono-tech mt-1 text-xs text-[var(--accent-secondary)]">
                      {cert.note}
                    </p>
                  )}
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech mt-2.5 inline-flex items-center gap-1 text-xs text-[var(--accent-primary)] hover:underline"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 157+ Google Cloud Arcade Badges (Lazy-loaded Grid + Orbit) */}
        <div className="mt-8 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[var(--accent-secondary)]" />
                <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                  Google Cloud Arcade &amp; Skill Badges (157)
                </h3>
              </div>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Arcade Facilitator Program participant · Legend Tier (120+ points, 150+ badges).
              </p>
            </div>

            <button
              type="button"
              onClick={() => setBadgesOpen((o) => !o)}
              aria-expanded={badgesOpen}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-[var(--accent-primary-ink)] transition-opacity duration-150 hover:opacity-90"
            >
              {badgesOpen ? (
                <>
                  <X className="h-4 w-4" />
                  <span>Hide badges</span>
                </>
              ) : (
                <>
                  <OrbitIcon className="h-4 w-4" />
                  <span>Show badges</span>
                </>
              )}
            </button>
          </div>

          {badgesOpen && <BadgeExplorer />}
        </div>
      </div>
    </section>
  );
}
