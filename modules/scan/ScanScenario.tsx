"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE_CONTENT } from "@/data/content";
import { SCAN_DATA } from "@/data/scenarios";
import { assetUrl } from "@/lib/assets";
import {
  ScenarioPlayer,
  type IncidentReportField,
  type ScenarioEventMarker,
} from "@/components/ScenarioPlayer";

const SCAN_EVENTS: readonly ScenarioEventMarker[] = [
  { time: 0.0, label: "Certificate Uploaded", severity: "normal" },
  { time: 2.2, label: "QR & Layout Checked", severity: "normal" },
  { time: 4.5, label: "Font Consistency Verified", severity: "normal" },
  { time: 5.8, label: "Issuer Stamp Flagged", severity: "alert" },
];

const SCAN_FIELDS: readonly IncidentReportField[] = [
  { id: "file", label: "Document", value: SCAN_DATA.fileName, revealAt: 0.4 },
  { id: "qr", label: "QR Integrity", value: "VALID (MC-88412)", revealAt: 2.2 },
  { id: "layout", label: "Alignment & Font", value: "CONSISTENT", revealAt: 4.5 },
  {
    id: "stamp",
    label: "Issuer Stamp",
    value: "INCONSISTENT",
    revealAt: 5.8,
    highlight: true,
  },
  {
    id: "verdict",
    label: "Assessment",
    value: "POSSIBLE FORGERY",
    revealAt: 6.4,
    highlight: true,
  },
];

interface DocumentForensicStageProps {
  readonly showAnalysisOverlay: boolean;
  readonly currentTime: number;
}

function DocumentForensicStage({
  showAnalysisOverlay,
  currentTime,
}: DocumentForensicStageProps) {
  const qrChecked = currentTime >= 2.2;
  const alignChecked = currentTime >= 3.4;
  const fontChecked = currentTime >= 4.5;
  const stampFlagged = currentTime >= 5.8;

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* Adapted High-Resolution Document Photo (Original paper vs Edge-detection map) */}
      <Image
        src={assetUrl(
          showAnalysisOverlay
            ? "/assets/scan-edges.png"
            : "/assets/scan-original.png"
        )}
        alt={
          showAnalysisOverlay
            ? "Forensic edge-detection scan of uploaded document"
            : "Original photographed paper document"
        }
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className={
          showAnalysisOverlay
            ? "object-cover object-center grayscale brightness-[0.95] contrast-[1.35]"
            : "object-cover object-center grayscale-[0.55] brightness-[0.76] contrast-[1.08]"
        }
      />

      {/* Subtle dark vignette for crisp HUD legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35"
      />

      {/* Forensic SVG Callout Overlays */}
      {showAnalysisOverlay && (
        <svg
          viewBox="0 0 420 270"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
          aria-hidden="true"
        >
          {/* Subtle structural alignment grid */}
          <rect
            x="24"
            y="24"
            width="372"
            height="222"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeDasharray="4 4"
          />
          <line x1="210" y1="24" x2="210" y2="246" stroke="#FFFFFF" strokeOpacity="0.14" strokeDasharray="2 3" />

          {/* Callout 1: QR / Document ID check */}
          {qrChecked && (
            <g>
              <rect
                x="312"
                y="176"
                width="68"
                height="56"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              <rect x="288" y="158" width="96" height="15" fill="#000000" fillOpacity="0.9" stroke="#FFFFFF" strokeWidth="0.8" />
              <text
                x="294"
                y="168.5"
                fill="#FFFFFF"
                fontSize="7.5"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                ✓ QR / ID VALID
              </text>
            </g>
          )}

          {/* Callout 2: Field Alignment */}
          {alignChecked && (
            <g>
              <rect
                x="38"
                y="54"
                width="160"
                height="72"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.55"
                strokeDasharray="4 3"
              />
              <rect x="206" y="54" width="108" height="15" fill="#000000" fillOpacity="0.9" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.8" />
              <text
                x="212"
                y="64.5"
                fill="#A1A1A1"
                fontSize="7.5"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                ✓ ALIGNMENT OK
              </text>
            </g>
          )}

          {/* Callout 3: Font Consistency */}
          {fontChecked && (
            <g>
              <rect x="206" y="76" width="108" height="15" fill="#000000" fillOpacity="0.9" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.8" />
              <text
                x="212"
                y="86.5"
                fill="#A1A1A1"
                fontSize="7.5"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                ✓ FONTS MATCH
              </text>
            </g>
          )}

          {/* Callout 4: Issuer Stamp Anomaly (FLAGGED RED) */}
          {stampFlagged && (
            <g>
              <rect
                x="184"
                y="168"
                width="74"
                height="62"
                fill="rgba(255, 45, 45, 0.16)"
                stroke="#FF2D2D"
                strokeWidth="1.6"
              />
              <line x1="221" y1="168" x2="221" y2="146" stroke="#FF2D2D" strokeWidth="1.2" />
              <rect x="132" y="128" width="178" height="18" fill="#FF2D2D" />
              <text
                x="140"
                y="140"
                fill="#FFFFFF"
                fontSize="8"
                fontWeight="600"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                ✕ ISSUER STAMP INCONSISTENT
              </text>
            </g>
          )}
        </svg>
      )}
    </div>
  );
}

export function ScanScenario() {
  const scanModule = SITE_CONTENT.modules.find((m) => m.code === "S-CAN")!;
  const [sliderPct, setSliderPct] = useState<number>(78);

  return (
    <ScenarioPlayer
      id={scanModule.slug}
      sectionIndex="06"
      moduleCode={scanModule.code}
      moduleName={scanModule.name}
      fullName={scanModule.fullName}
      oneLinePurpose={scanModule.oneLinePurpose}
      capabilities={scanModule.capabilities}
      cameraId="S-CAN / WEB & MOBILE ENGINE"
      caseId="CASE #SCAN-88412"
      baseTimestampUtc="2026-12-01 19:05:00"
      durationSeconds={9.5}
      flagAtSeconds={5.8}
      toastAtSeconds={6.5}
      toastMessage="Possible forgery indicators detected — human review required"
      verificationActor="DOCUMENT REVIEWER"
      verificationPrompt="Inspect the flagged issuer stamp anomaly and verify directly with the issuing clinic before rejecting."
      events={SCAN_EVENTS}
      incidentFields={SCAN_FIELDS}
      viewportAspectClass="min-h-[410px]"
      renderViewport={({ currentTime, isFlagged }) => {
        // Red scan pass (0.8s -> 3.6s), then White scan pass (3.6s -> 5.8s)
        const isRedSweep = currentTime >= 0.8 && currentTime < 3.6;
        const isWhiteSweep = currentTime >= 3.6 && currentTime < 5.8;
        const scanPct = isRedSweep
          ? ((currentTime - 0.8) / 2.8) * 100
          : isWhiteSweep
            ? ((currentTime - 3.6) / 2.2) * 100
            : -10;

        return (
          <div className="grid h-full grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-12 md:items-center">
            {/* CSS Phone Mockup (4 cols) */}
            <div className="flex flex-col items-center justify-center md:col-span-4">
              <div className="w-full max-w-[205px] rounded-[22px] border border-[#2F2F2F] bg-[#0A0A0A] p-2.5 shadow-2xl">
                {/* Speaker notch */}
                <div className="mx-auto mb-2.5 h-1 w-12 rounded-full bg-[#1F1F1F]" />

                {/* Phone screen */}
                <div className="border border-[#1F1F1F] bg-black p-2.5 font-mono">
                  <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.14em] text-[#6B6B6B]">
                    <span>S-CAN MOBILE</span>
                    <span className={isFlagged ? "text-[#FF2D2D]" : "text-white"}>
                      {isFlagged ? "FLAGGED" : "SCANNING"}
                    </span>
                  </div>

                  {/* Mini document capture preview */}
                  <div className="relative mt-2 aspect-[4/3] overflow-hidden border border-[#1F1F1F] bg-[#0A0A0A]">
                    <Image
                      src={assetUrl("/assets/scan-original.png")}
                      alt="Mobile captured paper document preview"
                      fill
                      sizes="180px"
                      className="object-cover grayscale-[0.45] brightness-[0.8] contrast-[1.08]"
                    />
                    {(isRedSweep || isWhiteSweep) && (
                      <div
                        aria-hidden="true"
                        style={{ top: `${scanPct}%` }}
                        className={`pointer-events-none absolute right-0 left-0 h-[2px] ${
                          isRedSweep ? "bg-[#FF2D2D]" : "bg-white"
                        }`}
                      />
                    )}
                  </div>

                  <p className="mt-2 truncate text-[8.5px] text-[#A1A1A1]">
                    {SCAN_DATA.fileName}
                  </p>
                  <div className="mt-1.5 h-1 w-full bg-[#1F1F1F]">
                    <div
                      className={`h-full transition-all duration-150 ${
                        isFlagged ? "bg-[#FF2D2D]" : "bg-white"
                      }`}
                      style={{
                        width: `${Math.min(100, (currentTime / 6.0) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
              <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B6B6B]">
                MOBILE CAPTURE
              </span>
            </div>

            {/* Desktop Inspection Window with Draggable Before/After Slider (8 cols) */}
            <div className="flex flex-col md:col-span-8">
              <div className="border border-[#1F1F1F] bg-[#0A0A0A]">
                {/* Desktop window chrome */}
                <div className="flex items-center justify-between border-b border-[#1F1F1F] bg-black px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                  <span>DESKTOP INSPECTOR // {SCAN_DATA.fileName}</span>
                  <span className="text-[#A1A1A1]">
                    DRAG SLIDER: ORIGINAL ↔ ANALYSIS
                  </span>
                </div>

                {/* Before / After Comparison Container */}
                <div className="relative aspect-[420/270] w-full overflow-hidden bg-black">
                  {/* Base Layer: Original Document */}
                  <div className="absolute inset-0">
                    <DocumentForensicStage
                      showAnalysisOverlay={false}
                      currentTime={currentTime}
                    />
                  </div>

                  {/* Clipped Layer: Forensic Analysis Overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: `inset(0 0 0 ${100 - sliderPct}%)`,
                    }}
                  >
                    <DocumentForensicStage
                      showAnalysisOverlay={true}
                      currentTime={currentTime}
                    />
                  </div>

                  {/* Animated Scan Line (Red then White) */}
                  {(isRedSweep || isWhiteSweep) && (
                    <div
                      aria-hidden="true"
                      style={{ top: `${scanPct}%` }}
                      className={`pointer-events-none absolute right-0 left-0 z-10 h-[2px] ${
                        isRedSweep
                          ? "bg-[#FF2D2D] shadow-[0_0_14px_rgba(255,45,45,0.8)]"
                          : "bg-white shadow-[0_0_12px_rgba(255,255,255,0.7)]"
                      }`}
                    />
                  )}

                  {/* Vertical Divider Handle */}
                  <div
                    aria-hidden="true"
                    style={{ left: `${100 - sliderPct}%` }}
                    className="pointer-events-none absolute top-0 bottom-0 z-20 w-px bg-white/80"
                  >
                    <div className="absolute top-1/2 left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-white bg-black font-mono text-[9px] text-white">
                      ↔
                    </div>
                  </div>

                  {/* Corner Labels */}
                  <span className="pointer-events-none absolute top-2 left-2 z-10 bg-black/85 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#A1A1A1]">
                    ORIGINAL
                  </span>
                  <span className="pointer-events-none absolute top-2 right-2 z-10 bg-black/85 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white">
                    ANALYSIS OVERLAY
                  </span>

                  {/* Accessible Full-Area Drag Input */}
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={100 - sliderPct}
                    onChange={(e) => setSliderPct(100 - Number(e.target.value))}
                    aria-label="Compare original medical certificate with forensic analysis overlay"
                    className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      }}
      renderBelowViewport={({ currentTime, isFlagged }) => (
        <div className="border border-[#1F1F1F] bg-[#0A0A0A] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1F1F] pb-3.5 font-mono">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
                VERIFICATION REPORT CARD
              </p>
              <p
                className={`mt-1 text-xs font-medium ${
                  isFlagged ? "text-[#FF2D2D]" : "text-[#A1A1A1]"
                }`}
              >
                {isFlagged
                  ? SCAN_DATA.verdict
                  : "Scanning document features…"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="border border-[#1F1F1F] bg-black px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#A1A1A1]">
                AUTHENTICITY SCORE:{" "}
                <span className="text-white">{SCAN_DATA.placeholderScore}</span>
              </div>

              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Concept UI — report download disabled in illustrative simulation"
                className="cursor-not-allowed border border-[#1F1F1F] bg-black px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]"
              >
                Download report
              </button>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {SCAN_DATA.findings.map((finding) => {
              const revealed = currentTime >= finding.revealAt;
              const isFlag = revealed && finding.status === "flag";
              return (
                <div
                  key={finding.id}
                  className={`flex items-start justify-between gap-3 border px-3 py-2.5 font-mono text-[11px] ${
                    isFlag
                      ? "border-[#FF2D2D] bg-[#FF2D2D]/10 text-white"
                      : revealed
                        ? "border-[#1F1F1F] bg-black text-[#A1A1A1]"
                        : "border-[#1F1F1F] bg-black/40 text-[#6B6B6B] opacity-50"
                  }`}
                >
                  <div>
                    <span className="block text-white">{finding.label}</span>
                    <span className="mt-0.5 block text-[10px] text-[#A1A1A1]">
                      {revealed ? finding.detail : "Pending…"}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] uppercase ${
                      isFlag
                        ? "font-semibold text-[#FF2D2D]"
                        : revealed
                          ? "text-white"
                          : "text-[#6B6B6B]"
                    }`}
                  >
                    {isFlag ? "FLAG" : revealed ? "PASS" : "—"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    />
  );
}
