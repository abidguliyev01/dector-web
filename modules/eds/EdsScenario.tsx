"use client";

import Image from "next/image";
import { SITE_CONTENT } from "@/data/content";
import { EDS_STUDENTS } from "@/data/poses";
import { assetUrl } from "@/lib/assets";
import {
  ScenarioPlayer,
  type IncidentReportField,
  type ScenarioEventMarker,
} from "@/components/ScenarioPlayer";

const W = 1000;
const H = 562.5;
const px = (pct: number) => (pct / 100) * W;
const py = (pct: number) => (pct / 100) * H;

const EDS_EVENTS: readonly ScenarioEventMarker[] = [
  { time: 0.0, label: "360° Normal Monitoring", severity: "normal" },
  { time: 4.2, label: "Repeated Communication Flagged", severity: "alert" },
  { time: 7.2, label: "Sent to Professor", severity: "alert" },
];

const EDS_FIELDS: readonly IncidentReportField[] = [
  { id: "room", label: "Room", value: "Hall 204 — North Wing", revealAt: 0.4 },
  { id: "time", label: "Time", value: "14:20:04 GMT", revealAt: 4.2 },
  { id: "students", label: "Subjects", value: "Seat B3, Seat B4", revealAt: 4.6 },
  {
    id: "pattern",
    label: "Pattern",
    value: "Repeated communication (6s)",
    revealAt: 5.4,
  },
  {
    id: "severity",
    label: "Severity",
    value: "HIGH — REVIEW REQUIRED",
    revealAt: 6.2,
    highlight: true,
  },
];

const DETECTION_TYPES = [
  {
    id: "movement",
    label: "Suspicious movement",
    activeOnFlag: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M7 11.5L12 9L17 11.5M12 9V16M9 20L12 16L15 20"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    ),
  },
  {
    id: "communication",
    label: "Communication",
    activeOnFlag: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6.5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="17.5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M9.5 12H14.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="2 2"
        />
      </svg>
    ),
  },
  {
    id: "device",
    label: "Unauthorized device",
    activeOnFlag: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="7"
          y="3.5"
          width="10"
          height="17"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <line
          x1="10.5"
          y1="17.5"
          x2="13.5"
          y2="17.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
] as const;

export function EdsScenario() {
  const edsModule = SITE_CONTENT.modules.find((m) => m.code === "EDS")!;
  const seatB3 = EDS_STUDENTS.find((s) => s.id === "seat-b3")!;
  const seatB4 = EDS_STUDENTS.find((s) => s.id === "seat-b4")!;

  return (
    <ScenarioPlayer
      id={edsModule.slug}
      sectionIndex="03"
      moduleCode={edsModule.code}
      moduleName={edsModule.name}
      fullName={edsModule.fullName}
      oneLinePurpose={edsModule.oneLinePurpose}
      capabilities={edsModule.capabilities}
      cameraId="CAM-EDS-360 / HALL 204"
      caseId="CASE #EDS-204-091"
      baseTimestampUtc="2026-12-01 14:20:00"
      durationSeconds={10.5}
      flagAtSeconds={4.2}
      toastAtSeconds={7.2}
      toastMessage="Sent to Professor for verification"
      verificationActor="PROFESSOR"
      verificationPrompt="Review flagged exchange between Seat B3 and Seat B4 before recording an academic incident."
      events={EDS_EVENTS}
      incidentFields={EDS_FIELDS}
      renderViewport={({ currentTime, isFlagged }) => {
        const rotationDeg = (currentTime * 48) % 360;
        const commSeconds = isFlagged
          ? Math.min(6, Math.max(1, Math.floor((currentTime - 4.2) * 2) + 1))
          : 0;

        return (
          <>
            <Image
              src={assetUrl("/assets/exam.png")}
              alt="Illustrative top-down exam room monitoring view"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover brightness-[0.78] contrast-[1.08]"
              priority={false}
            />

            {/* Subtle dark control-room vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/35"
            />

            {/* SVG Bounding Boxes, Skeleton Keypoints & 360° Camera HUD */}
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Dashed red communication link between Seat B3 and Seat B4 */}
              {isFlagged && (
                <g>
                  <line
                    x1={px(seatB3.keypoints.head.x)}
                    y1={py(seatB3.keypoints.head.y)}
                    x2={px(seatB4.keypoints.head.x)}
                    y2={py(seatB4.keypoints.head.y)}
                    stroke="#FF2D2D"
                    strokeWidth="2.2"
                    strokeDasharray="6 4"
                    className="animate-dash-flow"
                  />
                  {/* Callout pill above the link */}
                  <rect
                    x={px(46.2)}
                    y={py(13.2)}
                    width="212"
                    height="24"
                    fill="#000000"
                    fillOpacity="0.9"
                    stroke="#FF2D2D"
                    strokeWidth="1.2"
                  />
                  <circle cx={px(47.4)} cy={py(15.3)} r="3" fill="#FF2D2D" />
                  <text
                    x={px(48.6)}
                    y={py(16.0)}
                    fill="#FFFFFF"
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="0.08em"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {`REPEATED COMMUNICATION, ${commSeconds}S`}
                  </text>
                </g>
              )}

              {/* Student Bounding Boxes & Skeleton Keypoints */}
              {EDS_STUDENTS.map((student) => {
                const flaggedNow = Boolean(student.flagged && isFlagged);
                const stroke = flaggedNow ? "#FF2D2D" : "#FFFFFF";
                const bx = px(student.box.x);
                const by = py(student.box.y);
                const bw = px(student.box.w);
                const bh = py(student.box.h);
                const corner = 10;

                const kp = student.keypoints;

                return (
                  <g key={student.id}>
                    {/* Box perimeter */}
                    <rect
                      x={bx}
                      y={by}
                      width={bw}
                      height={bh}
                      fill={flaggedNow ? "rgba(255, 45, 45, 0.14)" : "none"}
                      stroke={stroke}
                      strokeOpacity={flaggedNow ? 0.95 : 0.45}
                      strokeWidth={flaggedNow ? 1.8 : 1}
                    />
                    {/* Corner brackets */}
                    <path
                      d={`M ${bx} ${by + corner} V ${by} H ${bx + corner} M ${bx + bw - corner} ${by} H ${bx + bw} V ${by + corner} M ${bx} ${by + bh - corner} V ${by + bh} H ${bx + corner} M ${bx + bw - corner} ${by + bh} H ${bx + bw} V ${by + bh - corner}`}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={flaggedNow ? 2.2 : 1.5}
                    />

                    {/* Skeleton limbs */}
                    <g
                      stroke={stroke}
                      strokeOpacity={flaggedNow ? 0.9 : 0.65}
                      strokeWidth="1.3"
                    >
                      <line
                        x1={px(kp.shoulderL.x)}
                        y1={py(kp.shoulderL.y)}
                        x2={px(kp.shoulderR.x)}
                        y2={py(kp.shoulderR.y)}
                      />
                      <line
                        x1={px(kp.shoulderL.x)}
                        y1={py(kp.shoulderL.y)}
                        x2={px(kp.elbowL.x)}
                        y2={py(kp.elbowL.y)}
                      />
                      <line
                        x1={px(kp.elbowL.x)}
                        y1={py(kp.elbowL.y)}
                        x2={px(kp.handL.x)}
                        y2={py(kp.handL.y)}
                      />
                      <line
                        x1={px(kp.shoulderR.x)}
                        y1={py(kp.shoulderR.y)}
                        x2={px(kp.elbowR.x)}
                        y2={py(kp.elbowR.y)}
                      />
                      <line
                        x1={px(kp.elbowR.x)}
                        y1={py(kp.elbowR.y)}
                        x2={px(kp.handR.x)}
                        y2={py(kp.handR.y)}
                      />
                    </g>

                    {/* Skeleton keypoints */}
                    {[
                      kp.head,
                      kp.shoulderL,
                      kp.shoulderR,
                      kp.elbowL,
                      kp.elbowR,
                      kp.handL,
                      kp.handR,
                    ].map((pt, i) => (
                      <circle
                        key={`${student.id}-kp-${i}`}
                        cx={px(pt.x)}
                        cy={py(pt.y)}
                        r={i === 0 ? 3.2 : 2.1}
                        fill={stroke}
                      />
                    ))}

                    {/* Label badge */}
                    <rect
                      x={bx}
                      y={by - 17}
                      width={flaggedNow ? 96 : 84}
                      height="16"
                      fill={flaggedNow ? "#FF2D2D" : "#000000"}
                      fillOpacity={flaggedNow ? 0.95 : 0.8}
                    />
                    <text
                      x={bx + 5}
                      y={by - 5}
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="500"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {flaggedNow
                        ? `${student.seatLabel.toUpperCase()} FLAG`
                        : `student ${student.confidence}`}
                    </text>
                  </g>
                );
              })}

              {/* Small Rotating 360° Camera HUD Indicator (Top-Right) */}
              <g transform="translate(932, 62)">
                <circle
                  cx="0"
                  cy="0"
                  r="34"
                  fill="#000000"
                  fillOpacity="0.82"
                  stroke="#1F1F1F"
                  strokeWidth="1.2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="22"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.18"
                  strokeDasharray="3 3"
                />
                <g transform={`rotate(${rotationDeg})`}>
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="-30"
                    stroke={isFlagged ? "#FF2D2D" : "#FFFFFF"}
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 0 0 L 0 -30 A 30 30 0 0 1 21 -21 Z"
                    fill={isFlagged ? "#FF2D2D" : "#FFFFFF"}
                    fillOpacity="0.18"
                  />
                </g>
                <circle
                  cx="0"
                  cy="0"
                  r="2.5"
                  fill={isFlagged ? "#FF2D2D" : "#FFFFFF"}
                />
                <text
                  x="0"
                  y="48"
                  textAnchor="middle"
                  fill="#A1A1A1"
                  fontSize="9"
                  letterSpacing="0.14em"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  360° CAMERA
                </text>
              </g>
            </svg>
          </>
        );
      }}
      renderEvidenceSnapshot={({ isFlagged }) => (
        <div className="flex items-center justify-between gap-4">
          <svg
            viewBox="0 0 180 64"
            className="h-14 w-44 shrink-0 border border-[#1F1F1F] bg-[#0A0A0A]"
            aria-label="Schematic snapshot of Seat B3 and Seat B4"
          >
            <rect
              x="16"
              y="14"
              width="48"
              height="36"
              fill="none"
              stroke={isFlagged ? "#FF2D2D" : "#6B6B6B"}
              strokeWidth="1.2"
            />
            <text
              x="40"
              y="36"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              B3
            </text>
            <rect
              x="116"
              y="14"
              width="48"
              height="36"
              fill="none"
              stroke={isFlagged ? "#FF2D2D" : "#6B6B6B"}
              strokeWidth="1.2"
            />
            <text
              x="140"
              y="36"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              B4
            </text>
            <line
              x1="64"
              y1="32"
              x2="116"
              y2="32"
              stroke={isFlagged ? "#FF2D2D" : "#1F1F1F"}
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
          </svg>
          <p className="font-mono text-[10px] leading-relaxed text-[#6B6B6B]">
            {isFlagged
              ? "ANONYMIZED CLIP LOCKED // 6S EXCHANGE BETWEEN B3 & B4"
              : "NO FLAGGED FRAMES CAPTURED"}
          </p>
        </div>
      )}
      renderBelowViewport={({ isFlagged }) => (
        <div className="border border-[#1F1F1F] bg-[#0A0A0A] p-4">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
            <span>DETECTION TYPES</span>
            <span>ICONOGRAPHY ONLY</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {DETECTION_TYPES.map((dt) => {
              const triggered = isFlagged && dt.activeOnFlag;
              return (
                <div
                  key={dt.id}
                  className={`flex items-center gap-3 border px-3.5 py-2.5 font-mono text-[11px] transition-colors ${
                    triggered
                      ? "border-[#FF2D2D] bg-[#FF2D2D]/10 text-white"
                      : "border-[#1F1F1F] bg-black text-[#A1A1A1]"
                  }`}
                >
                  <span className={triggered ? "text-[#FF2D2D]" : "text-white"}>
                    {dt.icon}
                  </span>
                  <span>{dt.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    />
  );
}
