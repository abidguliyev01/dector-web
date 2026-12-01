"use client";

import { useEffect, useRef, useState } from "react";

interface WallPanelConfig {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly href: string;
  readonly metric: string;
}

const WALL_PANELS: readonly WallPanelConfig[] = [
  {
    id: "cam",
    code: "EDS",
    title: "Camera Feed",
    href: "#module-eds",
    metric: "25 SEATS · 360°",
  },
  {
    id: "txn",
    code: "ANTI",
    title: "Transaction Stream",
    href: "#module-anti",
    metric: "$9K -> $15K FLAG",
  },
  {
    id: "doc",
    code: "S-CAN",
    title: "Document Scan",
    href: "#module-scan",
    metric: "STAMP CHECK",
  },
  {
    id: "heat",
    code: "SHL",
    title: "Floor Heatmap",
    href: "#module-shl",
    metric: "LANE 07 DENSITY",
  },
  {
    id: "alerts",
    code: "POLI",
    title: "Triage Queue",
    href: "#module-poli",
    metric: "OFFICER GATED",
  },
  {
    id: "radar",
    code: "EDS",
    title: "360° Radar Sweep",
    href: "#module-eds",
    metric: "HALL 204 ACTIVE",
  },
  {
    id: "status",
    code: "CORE",
    title: "System Status Ring",
    href: "#platform-overview",
    metric: "5 MODULES ONLINE",
  },
];

export function CommandCenterWallSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [pulsingIndex, setPulsingIndex] = useState<number>(0);
  const [tick, setTick] = useState<number>(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let isVisible = false;
    let tickTimer: number | null = null;
    let pulseTimer: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(section);

    // Lightweight 10fps telemetry tick for crisp control-room motion with near-zero CPU cost
    tickTimer = window.setInterval(() => {
      if (isVisible && !document.hidden) {
        setTick((t) => (t + 1) % 360);
      }
    }, 120);

    // Strictly ONE red alert pulsing at a time, rotating cleanly across panels
    pulseTimer = window.setInterval(() => {
      if (isVisible && !document.hidden) {
        setPulsingIndex((i) => (i + 1) % WALL_PANELS.length);
      }
    }, 3400);

    return () => {
      observer.disconnect();
      if (tickTimer !== null) window.clearInterval(tickTimer);
      if (pulseTimer !== null) window.clearInterval(pulseTimer);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 4.5, ry: nx * 5.5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="command-center"
      aria-label="Live Command Center Wall"
      className="relative border-t border-[#1F1F1F] bg-black py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#1F1F1F] pb-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8A8A]">
              09 // LIVE COMMAND CENTER WALL
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Every module. One operational surface.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-[#A1A1A1]">CLICK ANY PANEL TO JUMP TO MODULE</span>
            <span className="border border-[#1F1F1F] bg-[#0A0A0A] px-2.5 py-1 text-[#8A8A8A]">
              Illustrative simulation
            </span>
          </div>
        </div>

        {/* 3D Tilt Perspective Wall */}
        <div
          ref={gridRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: "1200px" }}
        >
          <div
            style={{
              transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="grid grid-cols-1 gap-3 will-change-transform sm:grid-cols-2 lg:grid-cols-4"
          >
            {WALL_PANELS.map((panel, idx) => {
              const isAlerting = idx === pulsingIndex;
              const isWide = idx === 1 || idx === 6;

              return (
                <a
                  key={panel.id}
                  href={panel.href}
                  className={`group relative flex flex-col justify-between border bg-[#0A0A0A] p-4 transition-colors duration-200 hover:border-white ${
                    isAlerting ? "border-[#FF2D2D]" : "border-[#1F1F1F]"
                  } ${isWide ? "sm:col-span-2 lg:col-span-2" : ""}`}
                >
                  {/* Panel Header */}
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="flex items-center gap-2 text-white">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isAlerting
                            ? "animate-pulse-signal bg-[#FF2D2D]"
                            : "bg-[#6B6B6B]"
                        }`}
                      />
                      <span>{panel.code}</span>
                    </span>
                    <span className="text-[#8A8A8A]">{panel.title}</span>
                  </div>

                  {/* Mini Animated Visual Per Panel */}
                  <div className="my-3.5 h-28 w-full overflow-hidden border border-[#1F1F1F] bg-black p-2">
                    {panel.id === "cam" && (
                      <svg viewBox="0 0 200 96" className="h-full w-full" aria-hidden="true">
                        {[24, 72, 120, 168].map((x, i) => (
                          <rect
                            key={x}
                            x={x - 14 + Math.sin((tick + i * 20) * 0.12) * 3}
                            y={24 + (i % 2) * 24}
                            width="26"
                            height="32"
                            fill="none"
                            stroke={isAlerting && i === 2 ? "#FF2D2D" : "#FFFFFF"}
                            strokeOpacity={isAlerting && i === 2 ? 1 : 0.45}
                            strokeWidth="1.1"
                          />
                        ))}
                        {isAlerting && (
                          <line
                            x1="120"
                            y1="40"
                            x2="168"
                            y2="64"
                            stroke="#FF2D2D"
                            strokeDasharray="3 3"
                            strokeWidth="1.2"
                          />
                        )}
                      </svg>
                    )}

                    {panel.id === "txn" && (
                      <svg viewBox="0 0 360 96" className="h-full w-full" aria-hidden="true">
                        <line x1="0" y1="54" x2="360" y2="54" stroke="#1F1F1F" strokeDasharray="4 4" />
                        {Array.from({ length: 18 }, (_, i) => {
                          const phase = (tick + i) % 18;
                          const isSpike = phase >= 14;
                          const h = isSpike ? 66 + ((i * 7) % 14) : 26 + ((i * 11) % 14);
                          return (
                            <rect
                              key={i}
                              x={8 + i * 19}
                              y={88 - h}
                              width="11"
                              height={h}
                              fill={isSpike && isAlerting ? "#FF2D2D" : "#FFFFFF"}
                              fillOpacity={isSpike ? 0.85 : 0.28}
                            />
                          );
                        })}
                      </svg>
                    )}

                    {panel.id === "doc" && (
                      <svg viewBox="0 0 200 96" className="h-full w-full" aria-hidden="true">
                        <rect x="44" y="10" width="112" height="76" fill="none" stroke="#2A2A2A" />
                        <line x1="56" y1="26" x2="132" y2="26" stroke="#6B6B6B" strokeWidth="2" />
                        <line x1="56" y1="38" x2="118" y2="38" stroke="#2A2A2A" strokeWidth="2" />
                        <circle
                          cx="132"
                          cy="66"
                          r="11"
                          fill="none"
                          stroke={isAlerting ? "#FF2D2D" : "#6B6B6B"}
                          strokeDasharray="2 2"
                        />
                        <line
                          x1="40"
                          y1={14 + ((tick * 3) % 68)}
                          x2="160"
                          y2={14 + ((tick * 3) % 68)}
                          stroke={isAlerting ? "#FF2D2D" : "#FFFFFF"}
                          strokeWidth="1.4"
                        />
                      </svg>
                    )}

                    {panel.id === "heat" && (
                      <div className="grid h-full grid-cols-8 gap-1">
                        {Array.from({ length: 24 }, (_, i) => {
                          const hot = i === 13 || i === 14 || i === 21;
                          const pulse = ((tick + i) % 10) / 10;
                          return (
                            <div
                              key={i}
                              style={{
                                opacity: hot ? 0.45 + pulse * 0.5 : 0.1 + pulse * 0.18,
                              }}
                              className={
                                hot && isAlerting ? "bg-[#FF2D2D]" : "bg-white"
                              }
                            />
                          );
                        })}
                      </div>
                    )}

                    {panel.id === "alerts" && (
                      <div className="flex h-full flex-col justify-between font-mono text-[9px]">
                        {[
                          ["#F-4029", "POLI REVIEW"],
                          ["#SC-07", "POS MISMATCH"],
                          ["#MC-884", "STAMP FLAG"],
                          ["#AN-491", "AML INFLOW"],
                        ].map(([id, lbl], i) => (
                          <div
                            key={id}
                            className={`flex items-center justify-between border-b border-[#1F1F1F] pb-1 last:border-b-0 ${
                              i === 0 && isAlerting
                                ? "text-[#FF2D2D]"
                                : "text-[#A1A1A1]"
                            }`}
                          >
                            <span>{id}</span>
                            <span>{lbl}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {panel.id === "radar" && (
                      <svg viewBox="0 0 200 96" className="h-full w-full" aria-hidden="true">
                        <g transform="translate(100, 48)">
                          <circle r="38" fill="none" stroke="#1F1F1F" />
                          <circle r="24" fill="none" stroke="#1F1F1F" strokeDasharray="3 3" />
                          <g transform={`rotate(${(tick * 12) % 360})`}>
                            <line
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="-36"
                              stroke={isAlerting ? "#FF2D2D" : "#FFFFFF"}
                              strokeWidth="1.4"
                            />
                          </g>
                          <circle cx="14" cy="-16" r="2.5" fill={isAlerting ? "#FF2D2D" : "#FFFFFF"} />
                        </g>
                      </svg>
                    )}

                    {panel.id === "status" && (
                      <div className="flex h-full items-center justify-between px-4 font-mono">
                        <svg viewBox="0 0 88 88" className="h-20 w-20 shrink-0" aria-hidden="true">
                          <circle cx="44" cy="44" r="34" fill="none" stroke="#1F1F1F" strokeWidth="4" />
                          <circle
                            cx="44"
                            cy="44"
                            r="34"
                            fill="none"
                            stroke={isAlerting ? "#FF2D2D" : "#FFFFFF"}
                            strokeWidth="4"
                            strokeDasharray="140 74"
                            transform={`rotate(${(tick * 6) % 360} 44 44)`}
                          />
                          <text x="44" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="11">
                            5/5
                          </text>
                        </svg>
                        <div className="text-right text-[10px] uppercase tracking-[0.14em]">
                          <p className="text-white">ZODIAC 4.0 CORE</p>
                          <p className="mt-1 text-[#8A8A8A]">HUMAN-GATED PIPELINE</p>
                          <p className="mt-1 text-[#A1A1A1]">ALL MODULES NOMINAL</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Panel Footer */}
                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#8A8A8A]">
                    <span>{panel.metric}</span>
                    <span className="text-white transition-transform group-hover:translate-x-0.5">
                      OPEN -&gt;
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
