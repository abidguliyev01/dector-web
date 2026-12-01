"use client";

import { useEffect, useRef, useState } from "react";
import type { ModuleCode } from "@/data/content";

interface CityNode {
  readonly id: string;
  readonly name: string;
  /** Normalized equirectangular coordinates (0..1) */
  readonly x: number;
  readonly y: number;
}

interface FictionalThreatEvent {
  readonly id: number;
  readonly from: string;
  readonly to: string;
  readonly moduleCode: ModuleCode;
  readonly title: string;
  readonly status: "flagged" | "verified";
  readonly timestamp: string;
}

const CITIES: readonly CityNode[] = [
  { id: "nyc", name: "New York", x: 0.27, y: 0.37 },
  { id: "tor", name: "Toronto", x: 0.25, y: 0.33 },
  { id: "lon", name: "London", x: 0.48, y: 0.31 },
  { id: "fra", name: "Frankfurt", x: 0.51, y: 0.32 },
  { id: "zur", name: "Zurich", x: 0.51, y: 0.35 },
  { id: "bak", name: "Baku", x: 0.62, y: 0.37 },
  { id: "dxb", name: "Dubai", x: 0.64, y: 0.46 },
  { id: "sgp", name: "Singapore", x: 0.77, y: 0.57 },
  { id: "tyo", name: "Tokyo", x: 0.87, y: 0.39 },
  { id: "syd", name: "Sydney", x: 0.89, y: 0.73 },
];

const ARCS: ReadonlyArray<{
  from: string;
  to: string;
  moduleCode: ModuleCode;
  title: string;
}> = [
  { from: "lon", to: "bak", moduleCode: "EDS", title: "EDS / exam anomaly" },
  { from: "nyc", to: "lon", moduleCode: "SHL", title: "SHL / checkout mismatch" },
  { from: "fra", to: "dxb", moduleCode: "ANTI", title: "ANTI / unusual transfer" },
  { from: "zur", to: "sgp", moduleCode: "S-CAN", title: "S-CAN / stamp forgery" },
  { from: "tor", to: "fra", moduleCode: "POLI", title: "POLI / ID review alert" },
  { from: "dxb", to: "tyo", moduleCode: "ANTI", title: "ANTI / cross-border flag" },
  { from: "sgp", to: "syd", moduleCode: "SHL", title: "SHL / lane 07 mismatch" },
];

// Simplified continental silhouettes in normalized (0..1) map space for crisp dot-matrix land
const LAND_BOXES: ReadonlyArray<[number, number, number, number]> = [
  // North America
  [0.10, 0.16, 0.29, 0.36],
  [0.14, 0.36, 0.28, 0.46],
  [0.18, 0.46, 0.25, 0.52],
  // South America
  [0.24, 0.54, 0.35, 0.68],
  [0.27, 0.68, 0.33, 0.82],
  // Europe
  [0.45, 0.20, 0.59, 0.37],
  // Africa
  [0.45, 0.40, 0.60, 0.58],
  [0.49, 0.58, 0.58, 0.74],
  // Asia
  [0.59, 0.18, 0.86, 0.38],
  [0.61, 0.38, 0.84, 0.52],
  [0.72, 0.52, 0.82, 0.60],
  // Australia
  [0.80, 0.65, 0.92, 0.78],
];

function isLand(nx: number, ny: number): boolean {
  for (const [x1, y1, x2, y2] of LAND_BOXES) {
    if (nx >= x1 && nx <= x2 && ny >= y1 && ny <= y2) {
      // Soft organic corner rounding via deterministic hash
      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2;
      const rx = (x2 - x1) / 2;
      const ry = (y2 - y1) / 2;
      const d =
        Math.pow((nx - cx) / rx, 2) + Math.pow((ny - cy) / ry, 2);
      if (d <= 1.18) return true;
    }
  }
  return false;
}

export function GlobalThreatMapSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeArcIdx, setActiveArcIdx] = useState<number>(0);
  const [arcPhase, setArcPhase] = useState<"flagged" | "verified">("flagged");
  const [eventCount, setEventCount] = useState<number>(14);
  const [verifiedCount, setVerifiedCount] = useState<number>(13);
  const [feed, setFeed] = useState<readonly FictionalThreatEvent[]>([
    {
      id: 14,
      from: "London",
      to: "Baku",
      moduleCode: "EDS",
      title: "EDS / exam anomaly",
      status: "flagged",
      timestamp: "LIVE",
    },
    {
      id: 13,
      from: "New York",
      to: "London",
      moduleCode: "SHL",
      title: "SHL / checkout mismatch",
      status: "verified",
      timestamp: "-00:04",
    },
    {
      id: 12,
      from: "Frankfurt",
      to: "Dubai",
      moduleCode: "ANTI",
      title: "ANTI / unusual transfer",
      status: "verified",
      timestamp: "-00:09",
    },
    {
      id: 11,
      from: "Zurich",
      to: "Singapore",
      moduleCode: "S-CAN",
      title: "S-CAN / stamp forgery",
      status: "verified",
      timestamp: "-00:14",
    },
  ]);

  const activeArcRef = useRef(0);
  const phaseRef = useRef<"flagged" | "verified">("flagged");

  useEffect(() => {
    activeArcRef.current = activeArcIdx;
    phaseRef.current = arcPhase;
  }, [activeArcIdx, arcPhase]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let initialized = false;
    let isVisible = false;
    let width = 800;
    let height = 420;
    let rafId = 0;
    let cycleTimer: number | null = null;
    let verifyTimer: number | null = null;
    let nextId = 15;

    const cityById = new Map(CITIES.map((c) => [c.id, c]));

    // Precompute land dots once on init
    const landDots: Array<{ nx: number; ny: number }> = [];
    const cols = isMobile ? 48 : 78;
    const rows = isMobile ? 24 : 38;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c + 0.5) / cols;
        const ny = (r + 0.5) / rows;
        if (isLand(nx, ny)) {
          landDots.push({ nx, ny });
        }
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(200, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawMap = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle latitude/longitude grid
      ctx.strokeStyle = "rgba(31, 31, 31, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i < 6; i++) {
        const y = Math.round((height * i) / 6) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      for (let j = 1; j < 8; j++) {
        const x = Math.round((width * j) / 8) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      ctx.stroke();

      // 2. Dotted world map
      ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
      const dotSize = isMobile ? 1.4 : 1.7;
      for (const dot of landDots) {
        ctx.fillRect(dot.nx * width, dot.ny * height, dotSize, dotSize);
      }

      // 3. Connection arcs between cities
      const curArc = activeArcRef.current;
      const curPhase = phaseRef.current;
      const pulseT = (now % 2200) / 2200;

      ARCS.forEach((arc, idx) => {
        const fromCity = cityById.get(arc.from);
        const toCity = cityById.get(arc.to);
        if (!fromCity || !toCity) return;

        const x1 = fromCity.x * width;
        const y1 = fromCity.y * height;
        const x2 = toCity.x * width;
        const y2 = toCity.y * height;
        const mx = (x1 + x2) / 2;
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const my = Math.min(y1, y2) - Math.min(95, dist * 0.28);

        const isActive = idx === curArc;
        const isRed = isActive && curPhase === "flagged";

        ctx.save();
        ctx.strokeStyle = isRed
          ? "rgba(255, 45, 45, 0.9)"
          : isActive
            ? "rgba(255, 255, 255, 0.72)"
            : "rgba(255, 255, 255, 0.2)";
        ctx.lineWidth = isActive ? 1.5 : 0.9;
        if (isRed) {
          ctx.shadowColor = "rgba(255, 45, 45, 0.55)";
          ctx.shadowBlur = 10;
        }
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(mx, my, x2, y2);
        ctx.stroke();
        ctx.restore();

        // Traveling telemetry dot along active arc
        if (isActive && !prefersReducedMotion) {
          const t = pulseT;
          const inv = 1 - t;
          const px = inv * inv * x1 + 2 * inv * t * mx + t * t * x2;
          const py = inv * inv * y1 + 2 * inv * t * my + t * t * y2;
          ctx.fillStyle = isRed ? "#FF2D2D" : "#FFFFFF";
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 4. City hubs
      const activeArcObj = ARCS[curArc];
      for (const city of CITIES) {
        const cx = city.x * width;
        const cy = city.y * height;
        const isTarget = activeArcObj?.to === city.id;
        const isRed = isTarget && curPhase === "flagged";

        if (isTarget) {
          ctx.strokeStyle = isRed
            ? "rgba(255, 45, 45, 0.55)"
            : "rgba(255, 255, 255, 0.5)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, 8 + Math.sin(now * 0.006) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = isRed ? "#FF2D2D" : "#FFFFFF";
        ctx.beginPath();
        ctx.arc(cx, cy, isTarget ? 3.2 : 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startCycle = () => {
      if (prefersReducedMotion || cycleTimer !== null) return;
      cycleTimer = window.setInterval(() => {
        if (!isVisible || document.hidden) return;
        const nextIdx = (activeArcRef.current + 1) % ARCS.length;
        const arc = ARCS[nextIdx]!;
        const fromName = cityById.get(arc.from)?.name ?? "Node A";
        const toName = cityById.get(arc.to)?.name ?? "Node B";
        const id = nextId++;

        setActiveArcIdx(nextIdx);
        setArcPhase("flagged");
        setEventCount((c) => c + 1);
        setFeed((prev) => [
          {
            id,
            from: fromName,
            to: toName,
            moduleCode: arc.moduleCode,
            title: arc.title,
            status: "flagged",
            timestamp: "LIVE",
          },
          ...prev.slice(0, 3).map((item) => ({
            ...item,
            status: "verified" as const,
            timestamp: item.timestamp === "LIVE" ? "-00:04" : item.timestamp,
          })),
        ]);

        if (verifyTimer !== null) window.clearTimeout(verifyTimer);
        verifyTimer = window.setTimeout(() => {
          setArcPhase("verified");
          setVerifiedCount((c) => c + 1);
          setFeed((prev) =>
            prev.map((item) =>
              item.id === id ? { ...item, status: "verified" } : item
            )
          );
        }, 2100);
      }, 3800);
    };

    const loop = (now: number) => {
      if (isVisible && !document.hidden) {
        drawMap(now);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !initialized) {
          initialized = true;
          resize();
          if (prefersReducedMotion) {
            drawMap(0);
          } else {
            rafId = window.requestAnimationFrame(loop);
            startCycle();
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (cycleTimer !== null) window.clearInterval(cycleTimer);
      if (verifyTimer !== null) window.clearTimeout(verifyTimer);
    };
  }, []);

  const currentArc = ARCS[activeArcIdx] ?? ARCS[0]!;
  const targetCity = CITIES.find((c) => c.id === currentArc.to) ?? CITIES[0]!;

  return (
    <section
      ref={sectionRef}
      id="threat-map"
      aria-label="Global Threat Intelligence Map"
      className="relative border-t border-[#1F1F1F] bg-black py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#1F1F1F] pb-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8A8A]">
              03 // GLOBAL TELEMETRY NETWORK
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Multi-site detection. Verified locally.
            </h2>
          </div>
          <span className="border border-[#1F1F1F] bg-[#0A0A0A] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
            Illustrative simulation · Fictional events
          </span>
        </div>

        {/* 12-Col Grid: Map Canvas (8 cols) + Live Feed (4 cols) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Dotted World Map Stage */}
          <div className="relative overflow-hidden border border-[#1F1F1F] bg-[#0A0A0A]/70 lg:col-span-8">
            <div className="flex items-center justify-between border-b border-[#1F1F1F] bg-black px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
              <span>ZODIAC 4.0 // GLOBAL ROUTING FABRIC</span>
              <span className="text-[#A1A1A1]">10 SIMULATED HUBS</span>
            </div>

            <div className="relative aspect-[16/9] w-full bg-black">
              <canvas
                ref={canvasRef}
                role="img"
                aria-label="Dotted world map showing simulated security telemetry arcs and human verification events"
                className="h-full w-full"
              />

              {/* Floating Event Card near active city */}
              <div
                style={{
                  left: `${Math.min(72, Math.max(6, targetCity.x * 100 - 12))}%`,
                  top: `${Math.min(72, Math.max(8, targetCity.y * 100 - 20))}%`,
                }}
                className={`pointer-events-none absolute z-10 max-w-[220px] border bg-black/92 px-3 py-2 font-mono backdrop-blur-sm transition-all duration-300 ${
                  arcPhase === "flagged"
                    ? "border-[#FF2D2D]"
                    : "border-white/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.16em]">
                  <span
                    className={
                      arcPhase === "flagged" ? "text-[#FF2D2D]" : "text-white"
                    }
                  >
                    {arcPhase === "flagged" ? "● FLAGGED" : "✓ HUMAN VERIFIED"}
                  </span>
                  <span className="text-[#8A8A8A]">{targetCity.name}</span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-white">
                  {currentArc.title}
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: Counters + Live Event Feed */}
          <aside className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-5 lg:col-span-4">
            <div>
              {/* Counters */}
              <div className="grid grid-cols-2 gap-px border border-[#1F1F1F] bg-[#1F1F1F] font-mono">
                <div className="bg-black p-3.5">
                  <span className="block text-[9.5px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                    SIMULATED FLAGS
                  </span>
                  <span className="mt-1.5 block text-2xl font-medium text-white tabular-nums">
                    {String(eventCount).padStart(3, "0")}
                  </span>
                </div>
                <div className="bg-black p-3.5">
                  <span className="block text-[9.5px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                    HUMAN VERIFIED
                  </span>
                  <span className="mt-1.5 block text-2xl font-medium text-white tabular-nums">
                    {String(verifiedCount).padStart(3, "0")}
                  </span>
                </div>
              </div>

              {/* Event Feed */}
              <div className="mt-5">
                <p className="border-b border-[#1F1F1F] pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                  LIVE EVENT FEED (FICTIONAL)
                </p>
                <ul className="mt-3 space-y-2">
                  {feed.map((ev) => (
                    <li
                      key={ev.id}
                      className={`border px-3 py-2.5 font-mono transition-colors ${
                        ev.status === "flagged"
                          ? "border-[#FF2D2D]/70 bg-[#FF2D2D]/[0.08]"
                          : "border-[#1F1F1F] bg-black"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.14em]">
                        <span className="text-[#A1A1A1]">
                          {ev.from} → {ev.to}
                        </span>
                        <span
                          className={
                            ev.status === "flagged"
                              ? "text-[#FF2D2D]"
                              : "text-[#8A8A8A]"
                          }
                        >
                          {ev.status === "flagged" ? "FLAGGED" : "VERIFIED"}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-white">{ev.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 border-t border-[#1F1F1F] pt-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8A8A8A]">
              EVERY ROUTED EVENT RESOLVES TO HUMAN VERIFICATION
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
