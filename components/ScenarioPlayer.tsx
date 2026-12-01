"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ModuleCode } from "@/data/content";

export interface ScenarioEventMarker {
  readonly time: number;
  readonly label: string;
  readonly severity?: "normal" | "warning" | "alert";
}

export interface IncidentReportField {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly revealAt: number;
  readonly highlight?: boolean;
}

export type CaseStatus = "monitoring" | "flagged" | "confirmed" | "dismissed";

export interface ScenarioRenderState {
  readonly currentTime: number;
  readonly duration: number;
  readonly progress: number;
  readonly isPlaying: boolean;
  readonly isFlagged: boolean;
  readonly caseStatus: CaseStatus;
}

export interface ScenarioPlayerProps {
  readonly id: string;
  readonly sectionIndex: string;
  readonly moduleCode: ModuleCode;
  readonly moduleName: string;
  readonly fullName: string;
  readonly oneLinePurpose: string;
  readonly capabilities: readonly [string, string, string, string];
  readonly cameraId: string;
  readonly caseId: string;
  readonly baseTimestampUtc: string;
  readonly durationSeconds: number;
  readonly flagAtSeconds: number;
  readonly toastAtSeconds: number;
  readonly toastMessage: string;
  readonly verificationActor: string;
  readonly verificationPrompt: string;
  readonly events: readonly ScenarioEventMarker[];
  readonly incidentFields: readonly IncidentReportField[];
  readonly renderViewport: (state: ScenarioRenderState) => ReactNode;
  readonly renderEvidenceSnapshot?: (state: ScenarioRenderState) => ReactNode;
  readonly renderBelowViewport?: (state: ScenarioRenderState) => ReactNode;
  /** Optional honest status chip shown in module header (e.g. ANTI DEC "In active development") */
  readonly statusChip?: string;
  /** Emphasizes the Human Verification panel with stronger visual prominence */
  readonly prominentVerification?: boolean;
  /** Optional aspect class override for code-built console viewports */
  readonly viewportAspectClass?: string;
}

function formatClockOffset(baseTimeStr: string, offsetSeconds: number): string {
  // Expects "YYYY-MM-DD HH:MM:SS"
  const parts = baseTimeStr.split(" ");
  const datePart = parts[0] ?? "2026-12-01";
  const timePart = parts[1] ?? "14:20:00";
  const [h = 14, m = 20, s = 0] = timePart.split(":").map(Number);
  const totalSec = h * 3600 + m * 60 + s + Math.floor(offsetSeconds);
  const nh = Math.floor(totalSec / 3600) % 24;
  const nm = Math.floor((totalSec % 3600) / 60);
  const ns = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${datePart} ${pad(nh)}:${pad(nm)}:${pad(ns)} GMT`;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ScenarioPlayer({
  id,
  sectionIndex,
  moduleCode,
  moduleName,
  fullName,
  oneLinePurpose,
  capabilities,
  cameraId,
  caseId,
  baseTimestampUtc,
  durationSeconds,
  flagAtSeconds,
  toastAtSeconds,
  toastMessage,
  verificationActor,
  verificationPrompt,
  events,
  incidentFields,
  renderViewport,
  renderEvidenceSnapshot,
  renderBelowViewport,
  statusChip,
  prominentVerification = false,
  viewportAspectClass = "aspect-video",
}: ScenarioPlayerProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAutoPlayedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [humanDecision, setHumanDecision] = useState<
    "confirmed" | "dismissed" | null
  >(null);

  const isFlagged = currentTime >= flagAtSeconds;
  const showToast = currentTime >= toastAtSeconds && humanDecision === null;

  const caseStatus: CaseStatus = humanDecision
    ? humanDecision
    : isFlagged
      ? "flagged"
      : "monitoring";

  // Scroll-triggered autoplay once
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting || hasAutoPlayedRef.current) return;
        hasAutoPlayedRef.current = true;

        if (prefersReducedMotion) {
          setCurrentTime(Math.min(toastAtSeconds + 0.5, durationSeconds));
          setIsPlaying(false);
        } else {
          setIsPlaying(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [durationSeconds, toastAtSeconds]);

  // Autoplay cleanly when this module's slide opens in Presentation Mode
  useEffect(() => {
    const onSlideEnter = (event: Event) => {
      const custom = event as CustomEvent<{ slideId?: string }>;
      if (custom.detail?.slideId !== id) return;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setHumanDecision(null);
      if (prefersReducedMotion) {
        setCurrentTime(Math.min(toastAtSeconds + 0.5, durationSeconds));
        setIsPlaying(false);
      } else {
        setCurrentTime(0);
        setIsPlaying(true);
      }
    };

    window.addEventListener("dector:slide-enter", onSlideEnter);
    return () => window.removeEventListener("dector:slide-enter", onSlideEnter);
  }, [id, durationSeconds, toastAtSeconds]);

  // Smooth 60fps timeline playback loop
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= durationSeconds) {
          setIsPlaying(false);
          return durationSeconds;
        }
        return next;
      });

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [isPlaying, durationSeconds]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && currentTime >= durationSeconds - 0.05) {
        setCurrentTime(0);
        setHumanDecision(null);
      }
      return !prev;
    });
  }, [currentTime, durationSeconds]);

  const handleReplay = useCallback(() => {
    setHumanDecision(null);
    setCurrentTime(0);
    setIsPlaying(true);
  }, []);

  const handleSeek = useCallback((nextTime: number) => {
    setCurrentTime(nextTime);
    if (nextTime < flagAtSeconds) {
      setHumanDecision(null);
    }
  }, [flagAtSeconds]);

  const renderState: ScenarioRenderState = {
    currentTime,
    duration: durationSeconds,
    progress: durationSeconds > 0 ? currentTime / durationSeconds : 0,
    isPlaying,
    isFlagged,
    caseStatus,
  };

  const statusBadge = {
    monitoring: {
      label: "MONITORING",
      dotClass: "bg-white",
      textClass: "text-[#A1A1A1]",
    },
    flagged: {
      label: "ALERT FLAGGED",
      dotClass: "bg-[#FF2D2D] animate-pulse-signal",
      textClass: "text-[#FF2D2D]",
    },
    confirmed: {
      label: "HUMAN CONFIRMED",
      dotClass: "bg-[#FF2D2D]",
      textClass: "text-white",
    },
    dismissed: {
      label: "DISMISSED",
      dotClass: "bg-[#6B6B6B]",
      textClass: "text-[#A1A1A1]",
    },
  }[caseStatus];

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={`${moduleName} — ${fullName}`}
      className="relative border-t border-[#1F1F1F] bg-black py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Module Header */}
        <div className="mb-8 grid grid-cols-1 gap-6 border-b border-[#1F1F1F] pb-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="border border-white/25 bg-[#0A0A0A] px-2.5 py-1 text-white">
                {moduleCode}
              </span>
              <span className="text-[#8A8A8A]">
                {sectionIndex} {"//"} {fullName}
              </span>
            </div>

            <div className="mt-3.5 flex flex-wrap items-baseline gap-3">
              <h2 className="text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.6rem]">
                {moduleName}
              </h2>
              {statusChip && (
                <span className="inline-flex items-center gap-1.5 border border-[#2A2A2A] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1A1A1]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#A1A1A1]"
                  />
                  {statusChip}
                </span>
              )}
            </div>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
              {oneLinePurpose}
            </p>
          </div>

          {/* 4 Key Capabilities as a uniform tight grid */}
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5">
            {capabilities.map((cap, idx) => (
              <li
                key={cap}
                className="flex h-full items-start gap-2.5 border border-[#1F1F1F] bg-[#0A0A0A]/60 px-3.5 py-2.5 font-mono text-[11px] leading-snug text-[#A1A1A1]"
              >
                <span className="text-[#8A8A8A]">0{idx + 1}</span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Scenario Theatre: 12-Column Grid (8 cols viewport / 4 cols Incident Report) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Framed Viewport + Controls + Optional Extra Panel */}
          <div className="flex flex-col gap-4 lg:col-span-8">
            {/* Framed Demo Viewport — restrained neutral border with surgical top red signal rule when flagged */}
            <div className="relative overflow-hidden border border-[#1F1F1F] bg-[#0A0A0A]">
              <div
                aria-hidden="true"
                className={`h-[2px] w-full transition-colors duration-300 ${
                  caseStatus === "flagged" ? "bg-[#FF2D2D]" : "bg-transparent"
                }`}
              />

              {/* Top Mono HUD Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1F1F] bg-black/90 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] sm:text-[11px]">
                <div className="flex items-center gap-3">
                  <span className="text-white">{cameraId}</span>
                  <span className="hidden text-[#8A8A8A] sm:inline">
                    {formatClockOffset(baseTimestampUtc, currentTime)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${statusBadge.dotClass}`}
                    />
                    <span className={statusBadge.textClass}>
                      {statusBadge.label}
                    </span>
                  </span>
                  <span className="border border-[#1F1F1F] bg-[#0A0A0A] px-2 py-0.5 text-[9px] text-[#8A8A8A]">
                    Illustrative simulation
                  </span>
                </div>
              </div>

              {/* Main Visual Stage */}
              <div className={`relative w-full overflow-hidden bg-black ${viewportAspectClass}`}>
                {renderViewport(renderState)}

                {/* Corner Brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-white/35"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-white/35"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-white/35"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-white/35"
                />
              </div>

              {/* Dedicated Non-Overlapping Alert Notification Strip */}
              {showToast && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-center justify-between gap-3 border-t border-[#FF2D2D]/60 bg-[#0A0A0A] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2D2D]"
                    />
                    <span>{toastMessage}</span>
                  </span>
                  <span className="hidden text-[9.5px] text-[#8A8A8A] sm:inline">
                    AWAITING HUMAN DECISION
                  </span>
                </div>
              )}

              {/* Playback Controls & Full-Width Mobile Scrubber */}
              <div className="border-t border-[#1F1F1F] bg-black px-4 py-3.5">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Play / Pause */}
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Pause scenario" : "Play scenario"}
                    className="inline-flex h-8 min-w-[74px] items-center justify-center border border-[#1F1F1F] bg-[#0A0A0A] px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:border-white"
                  >
                    {isPlaying ? "Pause" : "Play"}
                  </button>

                  {/* Replay */}
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay scenario from start"
                    className="inline-flex h-8 items-center justify-center border border-[#1F1F1F] bg-[#0A0A0A] px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1A1] transition-colors hover:border-white hover:text-white"
                  >
                    Replay
                  </button>

                  {/* Timeline Scrubber — full-width top row on mobile, inline flex-1 on sm+ */}
                  <div className="relative order-first flex w-full items-center py-2 sm:order-none sm:w-auto sm:flex-1">
                    <div className="relative h-1 w-full bg-[#1F1F1F]">
                      <div
                        className="h-full origin-left bg-white"
                        style={{
                          width: `${Math.min(100, (currentTime / durationSeconds) * 100)}%`,
                        }}
                      />

                      {/* Event Markers (red reserved strictly for alert ticks) */}
                      {events.map((ev) => {
                        const pct = (ev.time / durationSeconds) * 100;
                        const isAlert = ev.severity === "alert";
                        return (
                          <button
                            key={`${ev.time}-${ev.label}`}
                            type="button"
                            title={`${formatDuration(ev.time)} — ${ev.label}`}
                            aria-label={`Jump to ${ev.label} at ${formatDuration(ev.time)}`}
                            onClick={() => handleSeek(ev.time)}
                            style={{ left: `${pct}%` }}
                            className={`absolute top-1/2 z-10 h-3 w-1.5 -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 ${
                              isAlert ? "bg-[#FF2D2D]" : "bg-white/80"
                            }`}
                          />
                        );
                      })}
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={durationSeconds}
                      step={0.1}
                      value={currentTime}
                      aria-label={`${moduleName} scenario timeline`}
                      onChange={(e) => handleSeek(parseFloat(e.target.value))}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </div>

                  {/* Time Readout */}
                  <span className="ml-auto font-mono text-[11px] text-[#A1A1A1] tabular-nums sm:ml-0">
                    {formatDuration(currentTime)} /{" "}
                    {formatDuration(durationSeconds)}
                  </span>
                </div>

                {/* Clickable Event Pill Legend (monochrome restraint with tiny red dot for alerts) */}
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#1F1F1F]/70 pt-2.5">
                  {events.map((ev) => {
                    const reached = currentTime >= ev.time;
                    const isAlert = ev.severity === "alert";
                    return (
                      <button
                        key={`pill-${ev.time}-${ev.label}`}
                        type="button"
                        onClick={() => handleSeek(ev.time)}
                        className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                          reached
                            ? "border-[#404040] bg-[#0A0A0A] text-white"
                            : "border-[#1F1F1F] bg-black text-[#8A8A8A] hover:text-[#A1A1A1]"
                        }`}
                      >
                        {isAlert && (
                          <span
                            aria-hidden="true"
                            className={`h-1 w-1 rounded-full ${
                              reached ? "bg-[#FF2D2D]" : "bg-[#6B6B6B]"
                            }`}
                          />
                        )}
                        <span className="tabular-nums">
                          {formatDuration(ev.time)}
                        </span>
                        <span>{ev.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Optional Extra Panel Below Viewport (e.g. EDS detection types or SHL checkout stations 1–10) */}
            {renderBelowViewport ? renderBelowViewport(renderState) : null}
          </div>

          {/* Right Column: Progressive Incident Report + Human Verification */}
          <aside
            aria-label={`${moduleName} Incident Report`}
            className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-5 sm:p-6 lg:col-span-4"
          >
            <div>
              {/* Report Header */}
              <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-3.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-white">INCIDENT REPORT</span>
                <span className="text-[#6B6B6B]">{caseId}</span>
              </div>

              {/* Progressive Fields */}
              <dl className="mt-4 divide-y divide-[#1F1F1F]">
                {incidentFields.map((field) => {
                  const visible = currentTime >= field.revealAt;
                  return (
                    <div
                      key={field.id}
                      className="flex items-baseline justify-between gap-4 py-3 font-mono text-xs"
                    >
                      <dt className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                        {field.label}
                      </dt>
                      <dd
                        className={`text-right transition-opacity duration-300 ${
                          visible
                            ? field.highlight
                              ? "font-medium text-[#FF2D2D]"
                              : "text-white"
                            : "text-[#1F1F1F]"
                        }`}
                      >
                        {visible ? field.value : "PENDING…"}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              {/* Evidence Snapshot Slot */}
              {renderEvidenceSnapshot && (
                <div className="mt-4 border border-[#1F1F1F] bg-black p-3.5">
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
                    EVIDENCE SNAPSHOT
                  </p>
                  {renderEvidenceSnapshot(renderState)}
                </div>
              )}
            </div>

            {/* Final Step: Human Verification */}
            <div className="mt-6 border-t border-[#1F1F1F] pt-5">
              <div
                className={`bg-black p-4 ${
                  prominentVerification
                    ? "border border-[#FF2D2D] signal-glow"
                    : "border-l-2 border-[#FF2D2D]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-1.5 text-[#FF2D2D]">
                    {prominentVerification && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"
                      />
                    )}
                    HUMAN VERIFICATION
                  </span>
                  <span className="text-[#6B6B6B]">{verificationActor}</span>
                </div>

                <p className="mt-2 font-mono text-xs leading-relaxed text-[#A1A1A1]">
                  {humanDecision === "confirmed"
                    ? "Case confirmed by human reviewer. Logged to official incident record."
                    : humanDecision === "dismissed"
                      ? "Flag dismissed by human reviewer. Marked as false positive — no action taken."
                      : isFlagged
                        ? verificationPrompt
                        : "Awaiting flagged event before human verification is required."}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={!isFlagged}
                    onClick={() => setHumanDecision("confirmed")}
                    className={`h-9 border font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      humanDecision === "confirmed"
                        ? "border-[#FF2D2D] bg-[#FF2D2D] text-white"
                        : isFlagged
                          ? "border-white bg-white text-black hover:border-[#FF2D2D] hover:bg-[#FF2D2D] hover:text-white"
                          : "cursor-not-allowed border-[#1F1F1F] bg-[#0A0A0A] text-[#6B6B6B]"
                    }`}
                  >
                    Confirm
                  </button>

                  <button
                    type="button"
                    disabled={!isFlagged}
                    onClick={() => setHumanDecision("dismissed")}
                    className={`h-9 border font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      humanDecision === "dismissed"
                        ? "border-white bg-white/15 text-white"
                        : isFlagged
                          ? "border-[#1F1F1F] bg-[#0A0A0A] text-white hover:border-white"
                          : "cursor-not-allowed border-[#1F1F1F] bg-[#0A0A0A] text-[#6B6B6B]"
                    }`}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
