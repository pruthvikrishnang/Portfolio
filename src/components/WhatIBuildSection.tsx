import { Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function WhatIBuildSection() {
  return (
    <section
      aria-labelledby="build-workflow-heading"
      className="border-b border-[var(--border-hairline)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* What I like building */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
              Focus &amp; Workflow
            </p>
            <h2
              id="build-workflow-heading"
              className="mt-1 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold text-[var(--ink-primary)]"
            >
              What I Like Building
            </h2>

            <div className="mt-6 space-y-4">
              {SITE_CONFIG.whatILikeBuilding.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-xs text-[var(--accent-primary)]">
                      {item.pin}
                    </span>
                    <h3 className="text-base font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Behind the scenes CLI workflow */}
            <div className="mt-6 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[var(--accent-primary)]" />
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  Behind the Scenes — How I Work
                </h3>
              </div>
              <ol className="mt-3 space-y-2 text-sm text-[var(--ink-muted)]">
                {SITE_CONFIG.dailyWorkflow.map((step, i) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="font-mono-tech text-xs text-[var(--accent-primary)]">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Daily Tools */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-secondary)]">
              Workbench
            </p>
            <h2 className="mt-1 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold text-[var(--ink-primary)]">
              Daily Tools
            </h2>

            <div className="mt-6 space-y-4">
              {SITE_CONFIG.dailyTools.map((group) => (
                <div
                  key={group.group}
                  className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                >
                  <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                    {group.group}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tech rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--ink-primary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
