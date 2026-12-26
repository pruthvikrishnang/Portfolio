import { ExternalLink } from "lucide-react";
import { LEARNING_SKILLS, PROVEN_SKILLS } from "@/data/skills";

interface SkillsSectionProps {
  highlightedSkills?: string[];
}

export function SkillsSection({ highlightedSkills = [] }: SkillsSectionProps) {
  const highlightSet = new Set(highlightedSkills.map((s) => s.toLowerCase()));

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            Evidence-Linked · Zero Skill Bars
          </p>
          <h2
            id="skills-heading"
            className="mt-1 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold text-[var(--ink-primary)]"
          >
            Skills With Proof
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm text-[var(--ink-muted)]">
            Every skill below opens its concrete evidence—a shipped repository, verified badge, or certificate.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROVEN_SKILLS.map((skill) => {
            const isRoleMatch = highlightSet.has(skill.name.toLowerCase());
            const isInternal = skill.proofUrl.startsWith("#");
            return (
              <a
                key={skill.name}
                href={skill.proofUrl}
                target={isInternal ? undefined : "_blank"}
                rel={isInternal ? undefined : "noopener noreferrer"}
                className={`group flex flex-col justify-between rounded-[6px] border p-4 transition-colors duration-150 ${
                  isRoleMatch
                    ? "border-[var(--accent-primary)] bg-[var(--bg-canvas)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                    {skill.name}
                  </h3>
                  <span className="font-mono-tech shrink-0 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--ink-muted)]">
                    {skill.proofType}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="truncate">{skill.proofLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]" />
                </div>
              </a>
            );
          })}
        </div>

        {/* Learning / Familiar separated cleanly */}
        <div className="mt-10 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            Learning &amp; Familiar (In Progress)
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_SKILLS.map((item) => (
              <div
                key={item.name}
                className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5"
              >
                <p className="text-sm font-medium text-[var(--ink-primary)]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
