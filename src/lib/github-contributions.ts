import { SITE_CONFIG } from "@/data/site";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendarData {
  totalContributions: number;
  weeks: ContributionDay[][];
  source: "graphql" | "public" | "cached-fallback";
  syncedAtIso: string;
}

let cachedCalendar: ContributionCalendarData | null = null;

function toLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function buildFallbackCalendar(): ContributionCalendarData {
  const weeks: ContributionDay[][] = [];
  const now = new Date();
  const totalWeeks = 26;
  const start = new Date(now);
  start.setDate(start.getDate() - totalWeeks * 7);

  let total = 0;
  for (let w = 0; w < totalWeeks; w++) {
    const days: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const cur = new Date(start);
      cur.setDate(start.getDate() + w * 7 + d);
      const iso = cur.toISOString().slice(0, 10);
      const seed = (w * 7 + d) % 11;
      const count = seed === 0 || seed === 4 ? 0 : (seed % 4) + 1;
      total += count;
      days.push({ date: iso, count, level: toLevel(count) });
    }
    weeks.push(days);
  }

  return {
    totalContributions: total,
    weeks,
    source: "cached-fallback",
    syncedAtIso: now.toISOString(),
  };
}

export async function getGitHubContributions(): Promise<ContributionCalendarData> {
  const token = process.env.GITHUB_TOKEN;

  // 1. Authenticated GraphQL fetch (most accurate when GITHUB_TOKEN is configured)
  if (token) {
    try {
      const query = `
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                  }
                }
              }
            }
          }
        }
      `;
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "pruthvi-portfolio",
        },
        body: JSON.stringify({
          query,
          variables: { login: SITE_CONFIG.githubUsername },
        }),
        next: { revalidate: 3600 },
      });

      if (res.ok) {
        const json = await res.json();
        const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
        if (cal?.weeks?.length) {
          const weeks: ContributionDay[][] = cal.weeks.slice(-26).map(
            (w: { contributionDays: { date: string; contributionCount: number }[] }) =>
              w.contributionDays.map((d) => ({
                date: d.date,
                count: d.contributionCount,
                level: toLevel(d.contributionCount),
              }))
          );
          const data: ContributionCalendarData = {
            totalContributions: cal.totalContributions,
            weeks,
            source: "graphql",
            syncedAtIso: new Date().toISOString(),
          };
          cachedCalendar = data;
          return data;
        }
      }
    } catch {
      // fall through cleanly to public fetch
    }
  }

  // 2. Public GitHub contributions HTML fragment (no token required)
  try {
    const res = await fetch(
      `https://github.com/users/${SITE_CONFIG.githubUsername}/contributions`,
      {
        headers: { "User-Agent": "pruthvi-portfolio" },
        next: { revalidate: 3600 },
      }
    );
    if (res.ok) {
      const html = await res.text();
      const dayRegex = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
      const days: ContributionDay[] = [];
      let match: RegExpExecArray | null;
      while ((match = dayRegex.exec(html)) !== null) {
        const level = Number(match[2]) as 0 | 1 | 2 | 3 | 4;
        days.push({
          date: match[1],
          count: level,
          level,
        });
      }
      if (days.length >= 70) {
        days.sort((a, b) => a.date.localeCompare(b.date));
        const recent = days.slice(-26 * 7);
        const weeks: ContributionDay[][] = [];
        for (let i = 0; i < recent.length; i += 7) {
          weeks.push(recent.slice(i, i + 7));
        }
        const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
        const total = totalMatch
          ? Number(totalMatch[1].replace(/,/g, ""))
          : recent.reduce((acc, d) => acc + d.count, 0);

        const data: ContributionCalendarData = {
          totalContributions: total,
          weeks,
          source: "public",
          syncedAtIso: new Date().toISOString(),
        };
        cachedCalendar = data;
        return data;
      }
    }
  } catch {
    // fall through cleanly to cached fallback
  }

  return cachedCalendar ?? buildFallbackCalendar();
}
