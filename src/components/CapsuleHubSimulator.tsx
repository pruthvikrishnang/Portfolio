"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

type LlmTarget = "ChatGPT" | "Claude" | "Gemini" | "DeepSeek";

const MODELS: LlmTarget[] = ["ChatGPT", "Claude", "Gemini", "DeepSeek"];

const CAPSULE_SNAPSHOT: Record<
  LlmTarget,
  {
    contextGoal: string;
    constraints: string[];
    nextPrompt: string;
  }
> = {
  ChatGPT: {
    contextGoal: "Design an MQTT broker config screen for ESP32 Smart Home PWA.",
    constraints: [
      "Persist broker URL & topic prefix in localStorage",
      "Reconnect cleanly on WebSocket drop",
    ],
    nextPrompt: "Continue implementing the reconnect backoff hook in TypeScript.",
  },
  Claude: {
    contextGoal: "Refactor Node.js + MySQL query builder for FreelanceHub 2.0 filtering.",
    constraints: [
      "Use parameterized queries only (zero SQL injection)",
      "Support multi-tag skill filtering + pagination",
    ],
    nextPrompt: "Review the generated SQL index plan and add unit tests.",
  },
  Gemini: {
    contextGoal: "Classify & route support tickets using Google ADK 2.0 graph nodes.",
    constraints: [
      "Separate billing, technical, and escalation specialist nodes",
      "Return structured JSON intent + confidence",
    ],
    nextPrompt: "Add fallback edge when intent confidence < 0.7.",
  },
  DeepSeek: {
    contextGoal: "Optimize hydraulic cooler feature engineering without target leakage.",
    constraints: [
      "Exclude virtual cooling sensors & condition labels",
      "Use 5-fold cross-validation + held-out test split",
    ],
    nextPrompt: "Compare Ridge CV RMSE before and after calculus-based features.",
  },
};

export function CapsuleHubSimulator() {
  const [source, setSource] = useState<LlmTarget>("ChatGPT");
  const [target, setTarget] = useState<LlmTarget>("Claude");
  const [transferred, setTransferred] = useState(false);

  const snapshot = CAPSULE_SNAPSHOT[source];

  function handleTransfer() {
    setTransferred(true);
    setTimeout(() => setTransferred(false), 2400);
  }

  return (
    <div className="rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Capsule Hub — Context Handoff Walkthrough
          </span>
        </div>
        <span className="font-mono-tech rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
          Interactive Simulation
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Source & Target selectors */}
        <div className="space-y-3 md:col-span-5">
          <div>
            <p className="font-mono-tech mb-1.5 text-[11px] uppercase text-[var(--ink-muted)]">
              1. Capture Context From
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {MODELS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setSource(m);
                    if (m === target) {
                      setTarget(MODELS.find((x) => x !== m) ?? "Claude");
                    }
                    setTransferred(false);
                  }}
                  className={`rounded-[4px] border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    source === m
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono-tech mb-1.5 text-[11px] uppercase text-[var(--ink-muted)]">
              2. Inject Capsule Into
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {MODELS.filter((m) => m !== source).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setTarget(m);
                    setTransferred(false);
                  }}
                  className={`rounded-[4px] border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    target === m
                      ? "border-[var(--accent-secondary)] bg-[var(--bg-elevated)] text-[var(--accent-secondary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleTransfer}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-[4px] bg-[var(--accent-primary)] px-3 py-2 text-xs font-medium text-[var(--accent-primary-ink)] transition-opacity duration-150 hover:opacity-90"
          >
            {transferred ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Context loaded in {target}</span>
              </>
            ) : (
              <>
                <span>
                  Transfer {source} → {target}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        {/* Serialized Context Capsule Preview */}
        <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 md:col-span-7">
          <div className="font-mono-tech flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
            <span>CAPSULE_PAYLOAD.JSON</span>
            <span className="text-[var(--accent-primary)]">
              {transferred ? `ACTIVE IN ${target.toUpperCase()}` : `CAPTURED FROM ${source.toUpperCase()}`}
            </span>
          </div>

          <div className="mt-2.5 space-y-2 text-xs">
            <div>
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">goal: </span>
              <span className="text-[var(--ink-primary)]">{snapshot.contextGoal}</span>
            </div>
            <div>
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                constraints:
              </span>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-muted)]">
                {snapshot.constraints.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-2">
              <span className="font-mono-tech text-[11px] text-[var(--accent-primary)]">
                handoff_prompt →{" "}
              </span>
              <span className="text-[var(--ink-primary)]">{snapshot.nextPrompt}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
