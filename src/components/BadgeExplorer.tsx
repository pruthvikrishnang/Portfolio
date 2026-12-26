"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ExternalLink,
  LayoutGrid,
  Orbit as OrbitIcon,
  Pause,
  Play,
  Search,
} from "lucide-react";
import {
  ARCADE_BADGES,
  BADGE_CATEGORIES,
  type ArcadeBadge,
  type BadgeCategory,
} from "@/data/badges";

const RING_ORDER: BadgeCategory[] = [
  "ai-agents",
  "data-analytics",
  "cloud-infra",
  "security-devops",
  "arcade-games",
];

const RING_COLORS: Record<BadgeCategory, string> = {
  "ai-agents": "#10B981",
  "data-analytics": "#F59E0B",
  "cloud-infra": "#0EA5E9",
  "security-devops": "#EF4444",
  "arcade-games": "#14B8A6",

};

export function BadgeExplorer() {
  const [viewMode, setViewMode] = useState<"grid" | "orbit">("grid");
  const [category, setCategory] = useState<BadgeCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [paused, setPaused] = useState(false);
  const [selectedBadge, setSelectedBadge] = useState<ArcadeBadge | null>(
    ARCADE_BADGES[0]
  );

  // Orbit rotation & drag state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const angleOffsetRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const nodePositionsRef = useRef<
    { badge: ArcadeBadge; x: number; y: number; r: number }[]
  >([]);

  // Respect small screens & prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    if (reduced) setPaused(true);
    if (small || reduced) setViewMode("grid");
    else setViewMode("orbit");
  }, []);

  const filteredBadges = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCADE_BADGES.filter((b) => {
      if (category !== "all" && b.category !== category) return false;
      if (q && !b.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, query]);

  // 60fps Canvas Orbit Renderer for 157+ badges
  useEffect(() => {
    if (viewMode !== "orbit") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const grouped = new Map<BadgeCategory, ArcadeBadge[]>();
    for (const cat of RING_ORDER) grouped.set(cat, []);
    for (const b of filteredBadges) {
      grouped.get(b.category)?.push(b);
    }

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.min(canvas.parentElement?.clientWidth ?? 560, 560);
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size}px`;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";

      const ringRadii = [56, 98, 142, 188, 236].map((r) => (r * size) / 560);
      const positions: { badge: ArcadeBadge; x: number; y: number; r: number }[] =
        [];

      RING_ORDER.forEach((cat, ringIdx) => {
        const radius = ringRadii[ringIdx];
        const items = grouped.get(cat) ?? [];
        const color = RING_COLORS[cat];

        // Draw orbit ring track
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? "rgba(233, 239, 234, 0.12)"
          : "rgba(20, 24, 21, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw badges along ring
        const speedFactor = (ringIdx % 2 === 0 ? 1 : -0.7) * (1 + ringIdx * 0.12);
        items.forEach((badge, idx) => {
          const baseAngle = (idx / Math.max(items.length, 1)) * Math.PI * 2;
          const angle = baseAngle + angleOffsetRef.current * speedFactor;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          const isSelected = selectedBadge?.id === badge.id;
          const nodeR = isSelected ? 6.5 : 4;

          ctx.beginPath();
          ctx.arc(x, y, nodeR, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();

          if (isSelected) {
            ctx.strokeStyle = isDark ? "#FFFFFF" : "#141815";
            ctx.lineWidth = 2;
            ctx.stroke();
          }

          positions.push({ badge, x, y, r: 10 });
        });
      });

      nodePositionsRef.current = positions;

      if (!paused && !draggingRef.current) {
        angleOffsetRef.current += 0.0022;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, filteredBadges, paused, selectedBadge]);

  function handleCanvasPointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handleCanvasPointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    angleOffsetRef.current += dx * 0.006;
  }

  function handleCanvasPointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    let closest: ArcadeBadge | null = null;
    let bestDist = 18;
    for (const node of nodePositionsRef.current) {
      const d = Math.hypot(node.x - px, node.y - py);
      if (d < bestDist) {
        bestDist = d;
        closest = node.badge;
      }
    }
    if (closest) setSelectedBadge(closest);
  }

  function handleOrbitKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      angleOffsetRef.current += 0.12;
      const idx = filteredBadges.findIndex((b) => b.id === selectedBadge?.id);
      if (filteredBadges.length > 0) {
        setSelectedBadge(filteredBadges[(idx + 1) % filteredBadges.length]);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      angleOffsetRef.current -= 0.12;
      const idx = filteredBadges.findIndex((b) => b.id === selectedBadge?.id);
      if (filteredBadges.length > 0) {
        setSelectedBadge(
          filteredBadges[(idx - 1 + filteredBadges.length) % filteredBadges.length]
        );
      }
    } else if (e.key === " ") {
      e.preventDefault();
      setPaused((p) => !p);
    }
  }

  return (
    <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
      {/* Controls bar */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {BADGE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`font-mono-tech rounded-[4px] border px-2.5 py-1 text-xs transition-colors duration-150 ${
                    category === cat.id
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--ink-muted)]" />
                <input
                  id="badge-search"
                  name="badge-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter badges..."
                  aria-label="Search badges"
                  className="w-full rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-1.5 pl-8 pr-3 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                />
              </div>

              <div className="flex rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 text-xs font-medium ${
                    viewMode === "grid"
                      ? "bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("orbit")}
                  className={`inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 text-xs font-medium ${
                    viewMode === "orbit"
                      ? "bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  <OrbitIcon className="h-3.5 w-3.5" />
                  <span>Orbit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Orbit View */}
          {viewMode === "orbit" ? (
            <div
              tabIndex={0}
              onKeyDown={handleOrbitKeyDown}
              aria-label="Interactive badge orbit. Use left and right arrow keys to cycle badges, space to pause or resume."
              className="mt-5 grid grid-cols-1 items-center gap-6 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 lg:grid-cols-12"
            >
              <div className="flex flex-col items-center lg:col-span-7">
                <canvas
                  ref={canvasRef}
                  onPointerDown={handleCanvasPointerDown}
                  onPointerMove={handleCanvasPointerMove}
                  onPointerUp={handleCanvasPointerUp}
                  className="cursor-grab touch-none active:cursor-grabbing"
                />
                <div className="mt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-primary)]"
                  >
                    {paused ? (
                      <>
                        <Play className="h-3 w-3" />
                        <span>Resume Orbit</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" />
                        <span>Pause Orbit</span>
                      </>
                    )}
                  </button>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Drag rings or use ← / → keys · {filteredBadges.length} shown
                  </span>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
                  <p className="font-mono-tech text-[11px] uppercase text-[var(--ink-muted)]">
                    Selected Badge
                  </p>
                  {selectedBadge ? (
                    <>
                      <h4 className="mt-1 text-base font-bold text-[var(--ink-primary)]">
                        {selectedBadge.title}
                      </h4>
                      <p className="font-mono-tech mt-1 text-xs text-[var(--ink-muted)]">
                        #{selectedBadge.id} · {selectedBadge.provider} ·{" "}
                        {selectedBadge.category}
                      </p>
                      <a
                        href={selectedBadge.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-medium text-[var(--accent-primary-ink)]"
                      >
                        <span>Verify Badge</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </>
                  ) : (
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      Click any node on the rings to inspect and verify.
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                  <p className="font-mono-tech text-[11px] uppercase text-[var(--ink-muted)]">
                    Ring Legend (Inner → Outer)
                  </p>
                  {RING_ORDER.map((cat) => {
                    const label =
                      BADGE_CATEGORIES.find((c) => c.id === cat)?.label ?? cat;
                    return (
                      <div
                        key={cat}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="flex items-center gap-2 text-[var(--ink-primary)]">
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: RING_COLORS[cat] }}
                          />
                          {label}
                        </span>
                        <span className="font-mono-tech text-[var(--ink-muted)]">
                          {ARCADE_BADGES.filter((b) => b.category === cat).length}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* Grid View */
            <div className="mt-5 grid max-h-[420px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBadges.map((badge) => (
                <a
                  key={badge.id}
                  href={badge.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs transition-colors duration-150 hover:border-[var(--accent-primary)]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[var(--ink-primary)]">
                      {badge.title}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      #{badge.id} · {badge.provider}
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                </a>
              ))}
            </div>
          )}
    </div>
  );
}
