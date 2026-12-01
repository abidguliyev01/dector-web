"use client";

import Image from "next/image";
import { SITE_CONTENT } from "@/data/content";
import { assetUrl } from "@/lib/assets";
import {
  SHL_CHECKOUT_STATIONS,
  SHL_PICKUP_MARKER,
  SHL_STATIC_SUBJECTS,
  SHL_TRACK_WAYPOINTS,
} from "@/data/poses";
import {
  ScenarioPlayer,
  type IncidentReportField,
  type ScenarioEventMarker,
} from "@/components/ScenarioPlayer";

const W = 1000;
const H = 562.5;
const px = (pct: number) => (pct / 100) * W;
const py = (pct: number) => (pct / 100) * H;

const SHL_EVENTS: readonly ScenarioEventMarker[] = [
  { time: 0.0, label: "Floor Tracking Active", severity: "normal" },
  { time: 3.2, label: "Product Picked Up", severity: "warning" },
  { time: 6.4, label: "Station 07 POS Mismatch", severity: "alert" },
  { time: 7.4, label: "Security Notified", severity: "alert" },
];

const SHL_FIELDS: readonly IncidentReportField[] = [
  { id: "zone", label: "Camera", value: "CAM / RETAIL FLOOR", revealAt: 0.4 },
  { id: "pickup", label: "Camera Feed", value: "1 item taken", revealAt: 3.2 },
  {
    id: "checkout",
    label: "Station",
    value: "Self-Checkout 07",
    revealAt: 6.4,
  },
  {
    id: "pos",
    label: "POS Feed",
    value: "0 items scanned",
    revealAt: 6.6,
    highlight: true,
  },
  {
    id: "severity",
    label: "Severity",
    value: "HIGH — POS MISMATCH",
    revealAt: 7.2,
    highlight: true,
  },
];

function interpolateTrack(time: number) {
  const first = SHL_TRACK_WAYPOINTS[0]!;
  const last = SHL_TRACK_WAYPOINTS[SHL_TRACK_WAYPOINTS.length - 1]!;

  if (time <= first.time) return first;
  if (time >= last.time) return last;

  for (let i = 0; i < SHL_TRACK_WAYPOINTS.length - 1; i++) {
    const a = SHL_TRACK_WAYPOINTS[i]!;
    const b = SHL_TRACK_WAYPOINTS[i + 1]!;
    if (time >= a.time && time <= b.time) {
      const t = (time - a.time) / Math.max(0.001, b.time - a.time);
      const smooth = t * t * (3 - 2 * t);
      return {
        time,
        cx: a.cx + (b.cx - a.cx) * smooth,
        cy: a.cy + (b.cy - a.cy) * smooth,
        w: a.w + (b.w - a.w) * smooth,
        h: a.h + (b.h - a.h) * smooth,
      };
    }
  }
  return last;
}

export function ShlScenario() {
  const shlModule = SITE_CONTENT.modules.find((m) => m.code === "SHL")!;

  return (
    <ScenarioPlayer
      id={shlModule.slug}
      sectionIndex="04"
      moduleCode={shlModule.code}
      moduleName={shlModule.name}
      fullName={shlModule.fullName}
      oneLinePurpose={shlModule.oneLinePurpose}
      capabilities={shlModule.capabilities}
      cameraId="CAM / RETAIL FLOOR"
      caseId="CASE #SHL-07-412"
      baseTimestampUtc="2026-12-01 16:42:10"
      durationSeconds={11.0}
      flagAtSeconds={6.4}
      toastAtSeconds={7.4}
      toastMessage="Security notified, Self-checkout 7"
      verificationActor="FLOOR SECURITY"
      verificationPrompt="Verify checkout basket at Self-Checkout 07 and assist customer before logging an incident."
      events={SHL_EVENTS}
      incidentFields={SHL_FIELDS}
      renderViewport={({ currentTime, isFlagged }) => {
        const currentPose = interpolateTrack(currentTime);
        const pickedUp = currentTime >= 3.2;

        // Build breadcrumb tracking trail up to current time
        const trailPoints: Array<{ x: number; y: number }> = [];
        const samples = 14;
        for (let i = 0; i <= samples; i++) {
          const sampleT = (currentTime * i) / samples;
          const pt = interpolateTrack(sampleT);
          trailPoints.push({ x: px(pt.cx), y: py(pt.cy + pt.h * 0.35) });
        }
        const trailD = trailPoints
          .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(" ");

        const bx = px(currentPose.cx - currentPose.w / 2);
        const by = py(currentPose.cy - currentPose.h / 2);
        const bw = px(currentPose.w);
        const bh = py(currentPose.h);
        const corner = 12;
        const primaryStroke = isFlagged ? "#FF2D2D" : "#FFFFFF";

        return (
          <>
            <Image
              src={assetUrl("/assets/retail-floor.webp")}
              alt="Illustrative retail shopping centre camera tracking view"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover grayscale-[0.88] brightness-[0.66] contrast-[1.16]"
              priority={false}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/35"
            />

            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Neutral background floor subjects */}
              {SHL_STATIC_SUBJECTS.map((subj) => {
                const sx = px(subj.box.x);
                const sy = py(subj.box.y);
                const sw = px(subj.box.w);
                const sh = py(subj.box.h);
                return (
                  <g key={subj.id} opacity="0.5">
                    <rect
                      x={sx}
                      y={sy}
                      width={sw}
                      height={sh}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1"
                    />
                    <text
                      x={sx}
                      y={sy - 5}
                      fill="#A1A1A1"
                      fontSize="9"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {subj.label}
                    </text>
                  </g>
                );
              })}

              {/* Tracking trail behind the subject */}
              {currentTime > 0.2 && (
                <path
                  d={trailD}
                  fill="none"
                  stroke={isFlagged ? "#FF2D2D" : "#FFFFFF"}
                  strokeOpacity="0.7"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  className="animate-dash-flow"
                />
              )}

              {/* Product-pickup marker */}
              {pickedUp && (
                <g>
                  <circle
                    cx={px(SHL_PICKUP_MARKER.x)}
                    cy={py(SHL_PICKUP_MARKER.y)}
                    r="11"
                    fill="#FF2D2D"
                    fillOpacity="0.16"
                    stroke="#FF2D2D"
                    strokeWidth="1.4"
                  />
                  <circle
                    cx={px(SHL_PICKUP_MARKER.x)}
                    cy={py(SHL_PICKUP_MARKER.y)}
                    r="3.2"
                    fill="#FF2D2D"
                  />
                  <rect
                    x={px(SHL_PICKUP_MARKER.x) + 14}
                    y={py(SHL_PICKUP_MARKER.y) - 11}
                    width="148"
                    height="20"
                    fill="#000000"
                    fillOpacity="0.9"
                    stroke="#FFFFFF"
                    strokeOpacity="0.4"
                    strokeWidth="1"
                  />
                  <text
                    x={px(SHL_PICKUP_MARKER.x) + 21}
                    y={py(SHL_PICKUP_MARKER.y) + 3}
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    ITEM PICKED UP · 1 UNIT
                  </text>
                </g>
              )}

              {/* Primary tracked subject bounding box */}
              <g>
                <rect
                  x={bx}
                  y={by}
                  width={bw}
                  height={bh}
                  fill={isFlagged ? "rgba(255, 45, 45, 0.14)" : "none"}
                  stroke={primaryStroke}
                  strokeOpacity={isFlagged ? 0.95 : 0.6}
                  strokeWidth={isFlagged ? 2 : 1.2}
                />
                <path
                  d={`M ${bx} ${by + corner} V ${by} H ${bx + corner} M ${bx + bw - corner} ${by} H ${bx + bw} V ${by + corner} M ${bx} ${by + bh - corner} V ${by + bh} H ${bx + corner} M ${bx + bw - corner} ${by + bh} H ${bx + bw} V ${by + bh - corner}`}
                  fill="none"
                  stroke={primaryStroke}
                  strokeWidth="2.2"
                />
                <rect
                  x={bx}
                  y={Math.max(8, by - 19)}
                  width={isFlagged ? 174 : pickedUp ? 132 : 98}
                  height="18"
                  fill={isFlagged ? "#FF2D2D" : "#000000"}
                  fillOpacity="0.92"
                />
                <text
                  x={bx + 6}
                  y={Math.max(21, by - 6)}
                  fill="#FFFFFF"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {isFlagged
                    ? "UNSCANNED · LANE 07"
                    : pickedUp
                      ? "TRACK-04 · 1 ITEM"
                      : "person 0.94"}
                </text>
              </g>

              {/* Connecting line down toward Self-Checkout Station 07 when flagged */}
              {isFlagged && (
                <g>
                  <line
                    x1={px(currentPose.cx)}
                    y1={by + bh}
                    x2={px(65.0)}
                    y2={H}
                    stroke="#FF2D2D"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                    className="animate-dash-flow"
                  />
                  <circle
                    cx={px(65.0)}
                    cy={H - 6}
                    r="4"
                    fill="#FF2D2D"
                  />
                </g>
              )}
            </svg>
          </>
        );
      }}
      renderEvidenceSnapshot={({ currentTime, isFlagged }) => {
        const pickedUp = currentTime >= 3.2;
        return (
          <div className="grid grid-cols-2 gap-2 font-mono">
            <div className="border border-[#1F1F1F] bg-[#0A0A0A] p-2.5">
              <span className="block text-[9px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                CAMERA FEED
              </span>
              <span className="mt-1 block text-xs text-white">
                {pickedUp ? "1 item taken" : "0 items taken"}
              </span>
            </div>
            <div
              className={`border p-2.5 ${
                isFlagged
                  ? "border-[#FF2D2D] bg-[#FF2D2D]/10"
                  : "border-[#1F1F1F] bg-[#0A0A0A]"
              }`}
            >
              <span className="block text-[9px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                SC-07 POS
              </span>
              <span
                className={`mt-1 block text-xs ${
                  isFlagged ? "font-semibold text-[#FF2D2D]" : "text-[#A1A1A1]"
                }`}
              >
                0 items scanned
              </span>
            </div>
          </div>
        );
      }}
      renderBelowViewport={({ currentTime, isFlagged }) => {
        const pickedUp = currentTime >= 3.2;
        return (
          <div className="border border-[#1F1F1F] bg-[#0A0A0A] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className="text-[#A1A1A1]">
                SELF-CHECKOUT TELEMETRY MAP // STATIONS 01–10
              </span>
              <span className={isFlagged ? "text-[#FF2D2D]" : "text-[#6B6B6B]"}>
                {isFlagged
                  ? "LINKED: CAM -> STATION 07 MISMATCH"
                  : "POS CORRELATION STANDBY"}
              </span>
            </div>

            {/* 10 Self-Checkout Stations in a row */}
            <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
              {SHL_CHECKOUT_STATIONS.map((station) => {
                const isStation7Alert = station.id === 7 && isFlagged;
                return (
                  <div
                    key={station.id}
                    className={`relative flex flex-col items-center justify-center border px-1.5 py-2.5 font-mono transition-colors ${
                      isStation7Alert
                        ? "border-[#FF2D2D] bg-[#FF2D2D]/15 text-white signal-glow"
                        : "border-[#1F1F1F] bg-black text-[#A1A1A1]"
                    }`}
                  >
                    {isStation7Alert && (
                      <span
                        aria-hidden="true"
                        className="animate-pulse-signal absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"
                      />
                    )}
                    <span className="text-[11px] font-semibold">
                      {String(station.id).padStart(2, "0")}
                    </span>
                    <span
                      className={`mt-0.5 text-[8.5px] uppercase tracking-[0.1em] ${
                        isStation7Alert ? "text-[#FF2D2D]" : "text-[#6B6B6B]"
                      }`}
                    >
                      {isStation7Alert ? "ALERT" : station.defaultStatus}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Live Station 7 Correlation Strip */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#1F1F1F] pt-3 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="text-[#A1A1A1]">
                SC-07 TRANSACTION FEED:{" "}
                <strong className={isFlagged ? "text-[#FF2D2D]" : "text-white"}>
                  0 ITEMS SCANNED
                </strong>
              </span>
              <span className="text-[#A1A1A1]">
                CAMERA OBSERVATION:{" "}
                <strong className="text-white">
                  {pickedUp ? "1 ITEM TAKEN" : "TRACKING"}
                </strong>
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
