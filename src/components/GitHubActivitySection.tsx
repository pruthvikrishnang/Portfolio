"use client";

import { useEffect, useState } from "react";
import { Activity, Clock, ExternalLink } from "lucide-react";
import type { ContributionCalendarData } from "@/lib/github-contributions";
import { SITE_CONFIG } from "@/data/site";

interface GitHubActivitySectionProps {
  calendar: ContributionCalendarData;
}

const LEVEL_COLORS_LIGHT: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[var(--bg-surface)] border border-[var(--border-hairline)]",
  1: "bg-[#9be9a8]",
  2: "bg-[#40c463]",
  3: "bg-[#30a14e]",
  4: "bg-[#0b6e50]",
};

export function GitHubActivitySection({ calendar }: GitHubActivitySectionProps) {
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());

    setLocalTime(fmt());
    const id = setInterval(() => setLocalTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-8 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[var(--accent-primary)]" />
          <h3 className="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
            GitHub Contribution Activity (26 Weeks)
          </h3>
        </div>

        <div className="font-mono-tech flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[var(--ink-primary)]">
            <Clock className="h-3 w-3 text-[var(--accent-primary)]" />
            <span>Bengaluru IST {localTime || "--:--:--"}</span>
          </span>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
          >
            <span>@{SITE_CONFIG.githubUsername}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* 26-week responsive green contribution grid */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div
          className="inline-grid grid-flow-col gap-1"
          role="img"
          aria-label="GitHub 26-week green contribution activity grid"
        >
          {calendar.weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-rows-7 gap-1">
              {week.map((day) => (
                <span
                  key={day.date}
                  title={`${day.date}`}
                  className={`h-3 w-3 rounded-[2px] ${LEVEL_COLORS_LIGHT[day.level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="font-mono-tech mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
        <span>
          {calendar.source === "cached-fallback"
            ? "Offline build snapshot · auto-syncs daily on Vercel & GitHub Actions"
            : `Synced from GitHub (${calendar.source}) · revalidates hourly`}
        </span>
        <div className="flex items-center gap-1">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`inline-block h-2.5 w-2.5 rounded-[2px] ${LEVEL_COLORS_LIGHT[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
