"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FileDown,
  Github,
  Hash,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { ROLES } from "@/data/roles";
import { SITE_CONFIG } from "@/data/site";
import { useActiveRole } from "@/components/RoleContext";
import { withBasePath } from "@/lib/paths";

interface CommandItem {
  id: string;
  group: "Actions" | "Switch Role" | "Jump to Section";
  label: string;
  hint: string;
  keywords: string;
  icon: "role" | "section" | "copy" | "resume" | "theme" | "github" | "linkedin";
  run: () => void;
}

export function CommandPalette() {
  const { activeRole, setActiveRole } = useActiveRole();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    function onOpenEvent() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const isDark =
      typeof document !== "undefined" &&
      document.documentElement.getAttribute("data-theme") === "dark";

    const actionItems: CommandItem[] = [
      {
        id: "action-resume",
        group: "Actions",
        label: `Download ${activeRole.resumeLabel}`,
        hint: "PDF",
        keywords: "resume cv pdf download",
        icon: "resume",
        run: () => {
          window.open(withBasePath(activeRole.resumeFile), "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: `Copy email (${SITE_CONFIG.email})`,
        hint: "Clipboard",
        keywords: "email copy mail contact",
        icon: "copy",
        run: async () => {
          try {
            await navigator.clipboard.writeText(SITE_CONFIG.email);
            setCopiedToast(true);
            setTimeout(() => setCopiedToast(false), 1800);
          } catch {
            // ignore clipboard failure
          }
          setOpen(false);
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: isDark ? "Switch to Light Mode (Drafting Vellum)" : "Switch to Dark Mode (Solder Mask)",
        hint: "Theme",
        keywords: "theme dark light mode toggle",
        icon: "theme",
        run: () => {
          const cur = document.documentElement.getAttribute("data-theme");
          const next = cur === "dark" ? "light" : "dark";
          document.documentElement.setAttribute("data-theme", next);
          try {
            localStorage.setItem("theme", next);
          } catch {
            // ignore storage errors
          }
          setOpen(false);
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub (@pruthvikrishnang)",
        hint: "External",
        keywords: "github repos code",
        icon: "github",
        run: () => {
          window.open(SITE_CONFIG.githubUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn (/in/pruthvikrishnang)",
        hint: "External",
        keywords: "linkedin profile",
        icon: "linkedin",
        run: () => {
          window.open(SITE_CONFIG.linkedinUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
    ];

    const roleItems: CommandItem[] = ROLES.map((role) => ({
      id: `role-${role.slug}`,
      group: "Switch Role",
      label: `Hire me as ${role.label}`,
      hint: `/for/${role.slug}`,
      keywords: `role ${role.label} ${role.slug} ${role.pinCode}`,
      icon: "role",
      run: () => {
        setActiveRole(role);
        window.history.replaceState(null, "", withBasePath(`/for/${role.slug}`));
        document.getElementById("hire-bus")?.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
      },
    }));

    const sectionItems: CommandItem[] = [
      { id: "sec-hire", group: "Jump to Section", label: "Hire me as... Signal Bus", hint: "#hire-bus", keywords: "roles signal bus", icon: "section", run: () => { document.getElementById("hire-bus")?.scrollIntoView({ behavior: "smooth" }); setOpen(false); } },
      { id: "sec-projects", group: "Jump to Section", label: "Selected Projects & Capsule Hub", hint: "#projects", keywords: "projects capsule hub github", icon: "section", run: () => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); setOpen(false); } },
      { id: "sec-skills", group: "Jump to Section", label: "Skills With Proof", hint: "#skills", keywords: "skills proof", icon: "section", run: () => { document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); setOpen(false); } },
      { id: "sec-credentials", group: "Jump to Section", label: "Experience, Education, Certs & 157 Badges", hint: "#credentials", keywords: "experience clubs startups education badges certs", icon: "section", run: () => { document.getElementById("credentials")?.scrollIntoView({ behavior: "smooth" }); setOpen(false); } },
      { id: "sec-contact", group: "Jump to Section", label: "Contact & Resume", hint: "#contact", keywords: "contact email phone", icon: "section", run: () => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); setOpen(false); } },
    ];

    return [...actionItems, ...roleItems, ...sectionItems];
  }, [activeRole, setActiveRole]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
    }
  }

  function renderIcon(kind: CommandItem["icon"]) {
    switch (kind) {
      case "role":
        return <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />;
      case "copy":
        return <Copy className="h-3.5 w-3.5 text-[var(--accent-primary)]" />;
      case "resume":
        return <FileDown className="h-3.5 w-3.5 text-[var(--accent-primary)]" />;
      case "theme":
        return <Sun className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />;
      case "github":
        return <Github className="h-3.5 w-3.5 text-[var(--ink-muted)]" />;
      case "linkedin":
        return <Linkedin className="h-3.5 w-3.5 text-[var(--ink-muted)]" />;
      default:
        return <Hash className="h-3.5 w-3.5 text-[var(--ink-muted)]" />;
    }
  }

  return (
    <>
      {copiedToast && (
        <div
          role="status"
          className="font-mono-tech fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-[4px] border border-[var(--accent-primary)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)] shadow-md"
        >
          <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>Copied {SITE_CONFIG.email}</span>
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-20 sm:pt-24"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] px-3.5 py-2.5">
              <Search className="h-4 w-4 text-[var(--ink-muted)]" />
              <input
                ref={inputRef}
                id="command-palette-input"
                name="command-palette-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command, role, or section..."
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="rounded-[4px] border border-[var(--border-hairline)] p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="font-mono-tech px-3 py-6 text-center text-xs text-[var(--ink-muted)]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between rounded-[4px] px-3 py-2 text-left text-sm transition-colors duration-100 ${
                        active
                          ? "bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                          : "text-[var(--ink-muted)] hover:bg-[var(--bg-surface)]/60"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        {renderIcon(item.icon)}
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="font-mono-tech ml-3 flex shrink-0 items-center gap-1 text-[11px] text-[var(--ink-muted)]">
                        <span>{item.hint}</span>
                        {active && <ArrowUpRight className="h-3 w-3 text-[var(--accent-primary)]" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="font-mono-tech flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-[11px] text-[var(--ink-muted)]">
              <span className="flex items-center gap-1">
                <Command className="h-3 w-3" />
                <span>↑↓ navigate · Enter run · Esc close</span>
              </span>
              <span>CLI_BUS</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
