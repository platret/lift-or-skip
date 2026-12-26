"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { buildScenario, judge, randomSeed, type Scenario, type Decision } from "../lib/engine";

type Phase = "idle" | "rolling" | "done";

const ROWS: { key: keyof Scenario; label: string; weighted: boolean }[] = [
  { key: "weather", label: "Weather", weighted: true },
  { key: "sleep", label: "Sleep", weighted: true },
  { key: "soreness", label: "Body", weighted: true },
  { key: "mental", label: "Mindset", weighted: true },
  { key: "lifeEvent", label: "Life", weighted: true },
  { key: "schedule", label: "Clock", weighted: true },
  { key: "temptation", label: "Temptation", weighted: false },
];

const ROLL_MS = 950;
const TICK_MS = 65;

function Pips({ weight }: { weight: number }) {
  return (
    <span className="flex gap-[3px]" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="h-[6px] w-[6px] rounded-[1px]"
          style={{
            background: i < weight ? "var(--volt-dim)" : "rgba(255,255,255,0.12)",
            boxShadow: i < weight ? "0 0 5px rgba(198,241,53,0.4)" : "none",
          }}
        />
      ))}
    </span>
  );
}

export default function Generator() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [view, setView] = useState<Scenario | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [copied, setCopied] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const settle = useCallback((seed: number) => {
    setView(buildScenario(seed).scenario);
    setDecision(judge(seed));
    setPhase("done");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("s", seed.toString(36));
      window.history.replaceState(null, "", url.toString());
    }
  }, []);

  // Restore a shared dilemma from the URL on first load.
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("s");
    if (!raw) return;
    const seed = parseInt(raw, 36);
    if (!Number.isFinite(seed)) return;
    // The page is prerendered without the query string, so this has to wait
    // until after hydration.
    const frame = requestAnimationFrame(() => settle(seed >>> 0));
    return () => cancelAnimationFrame(frame);
  }, [settle]);

  const clearTimers = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => clearTimers, []);

  const roll = useCallback(() => {
    clearTimers();
    setCopied(false);
    setDecision(null);
    setPhase("rolling");
    // Churn through random scenarios for a slot-machine flicker.
    intervalRef.current = setInterval(() => {
      setView(buildScenario(randomSeed()).scenario);
    }, TICK_MS);
    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      settle(randomSeed());
    }, ROLL_MS);
  }, [settle]);

  const share = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — no-op */
    }
  }, []);

  const isLift = decision?.verdict === "LIFT";
  const accent = decision ? (isLift ? "var(--volt)" : "var(--blood)") : "var(--volt)";
  const rolling = phase === "rolling";

  return (
    <div className="w-full">
      <div
        className="relative overflow-hidden border bg-panel/70 backdrop-blur-sm"
        style={{ borderColor: "var(--line-strong)" }}
      >
        {/* top hazard rail */}
        <div className="hazard h-[6px] w-full opacity-80" />

        <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
          {/* INTAKE REPORT */}
          <div className="border-b p-6 md:border-b-0 md:border-r md:p-8" style={{ borderColor: "var(--line)" }}>
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-mute">
                Intake Report
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                {view && decision ? `#${view.seed.toString(36).toUpperCase().slice(0, 6)}` : "#------"}
              </span>
            </div>

            <ul className="divide-y" style={{ borderColor: "var(--line)" }}>
              {ROWS.map((row, i) => {
                const item = view?.[row.key] as { text: string; weight?: number } | undefined;
                return (
                  <li key={row.key} className="flex items-center gap-4 py-3">
                    <span className="w-6 shrink-0 font-mono text-[11px] text-mute/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="w-[78px] shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                      {row.label}
                    </span>
                    <span
                      className={`flex-1 text-[15px] leading-snug text-bone/90 ${rolling ? "churn" : ""}`}
                    >
                      {item ? item.text : <span className="text-mute/50">—</span>}
                    </span>
                    {row.weighted && item && !rolling ? (
                      <Pips weight={item.weight ?? 0} />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* VERDICT */}
          <div className="relative flex min-h-[340px] flex-col items-center justify-center p-6 text-center md:p-8">
            {phase === "idle" && (
              <div className="rise">
                <div className="display text-5xl text-stroke">PULL</div>
                <div className="display text-5xl" style={{ color: "var(--volt)" }}>
                  THE LEVER
                </div>
                <p className="mx-auto mt-4 max-w-[16rem] text-sm text-mute">
                  Generate a brutal gym scenario. The iron decides if you go.
                </p>
              </div>
            )}

            {rolling && (
              <div className="flex flex-col items-center gap-3">
                <div className="display text-6xl churn" style={{ color: "var(--volt)" }}>
                  ······
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-mute">
                  Consulting the iron
                </span>
              </div>
            )}

            {phase === "done" && decision && (
              <div className="flex w-full flex-col items-center" aria-live="polite">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-mute">
                  Verdict
                </span>
                <div
                  className="slam my-1 display text-[5.5rem] leading-none sm:text-[7rem]"
                  style={{ color: accent, textShadow: `0 0 44px ${isLift ? "rgba(198,241,53,0.35)" : "rgba(255,54,54,0.35)"}` }}
                >
                  {decision.verdict}
                </div>

                <div
                  className="shock mb-3 inline-block -rotate-2 border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em]"
                  style={{ borderColor: accent, color: accent }}
                >
                  {decision.stamp}
                </div>

                <p className="mb-5 max-w-[22rem] text-[15px] leading-relaxed text-bone/90 rise">
                  {decision.line}
                </p>

                {isLift ? (
                  <p className="mb-5 max-w-[22rem] border-l-2 pl-3 text-left text-[13px] italic leading-snug text-mute rise" style={{ borderColor: "var(--line-strong)" }}>
                    {decision.roast}
                  </p>
                ) : (
                  <p className="mb-5 max-w-[22rem] text-[12px] uppercase tracking-wider text-mute rise">
                    Logged as {decision.legitReason}. Even the coach agrees — this once.
                  </p>
                )}

                {/* Excuse-o-meter */}
                <div className="w-full max-w-[22rem] rise">
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                      Excuse-o-meter
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color: accent }}>
                      {decision.excuseLabel}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden border" style={{ borderColor: "var(--line)" }}>
                    <div
                      className="h-full origin-left"
                      style={{
                        width: `${Math.max(6, decision.excusePct)}%`,
                        background: accent,
                        animation: "meter 0.6s 0.1s cubic-bezier(0.2,0.8,0.2,1) both",
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hazard h-[6px] w-full opacity-80" />
      </div>

      {/* Controls */}
      <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row">
        <button
          onClick={roll}
          disabled={rolling}
          className="btn-volt flex-1 px-6 py-4 font-mono text-sm font-bold uppercase tracking-[0.2em]"
        >
          {phase === "done" ? "Roll again" : rolling ? "Rolling…" : "Roll the situation"}
        </button>
        <button
          onClick={share}
          disabled={phase !== "done"}
          className="flex items-center justify-center border px-6 py-4 font-mono text-sm font-bold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-white/5 disabled:opacity-40"
          style={{ borderColor: "var(--line-strong)" }}
        >
          {copied ? "Copied ✓" : "Share dilemma"}
        </button>
      </div>
    </div>
  );
}
