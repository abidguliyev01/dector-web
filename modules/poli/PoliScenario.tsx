"use client";

import Image from "next/image";
import { SITE_CONTENT } from "@/data/content";
import { POLI_DATA } from "@/data/scenarios";
import { assetUrl } from "@/lib/assets";
import {
  ScenarioPlayer,
  type IncidentReportField,
  type ScenarioEventMarker,
} from "@/components/ScenarioPlayer";

const POLI_EVENTS: readonly ScenarioEventMarker[] = [
  { time: 0.0, label: "ID Card Scanned", severity: "normal" },
  { time: 1.4, label: "Document Validated", severity: "normal" },
  { time: 3.1, label: "Authorized DB Query", severity: "warning" },
  { time: 5.0, label: "Record Flagged for Review", severity: "alert" },
];

const POLI_FIELDS: readonly IncidentReportField[] = [
  { id: "doc", label: "Document ID", value: POLI_DATA.idNumber, revealAt: 0.5 },
  { id: "subject", label: "Subject", value: POLI_DATA.subjectName, revealAt: 1.4 },
  {
    id: "auth",
    label: "Officer Token",
    value: "OFF-712 (AUTHORIZED)",
    revealAt: 3.1,
  },
  {
    id: "match",
    label: "Camera Match",
    value: `Potential match ${POLI_DATA.potentialMatchScore}`,
    revealAt: 5.0,
  },
  {
    id: "status",
    label: "Record Status",
    value: "REVIEW REQUIRED",
    revealAt: 5.2,
    highlight: true,
  },
];

export function PoliScenario() {
  const poliModule = SITE_CONTENT.modules.find((m) => m.code === "POLI")!;

  return (
    <ScenarioPlayer
      id={poliModule.slug}
      sectionIndex="05"
      moduleCode={poliModule.code}
      moduleName={poliModule.name}
      fullName={poliModule.fullName}
      oneLinePurpose={poliModule.oneLinePurpose}
      capabilities={poliModule.capabilities}
      cameraId="TERM-POLI-04 / OFFICER CONSOLE"
      caseId="CASE #POLI-4029"
      baseTimestampUtc="2026-12-01 18:10:00"
      durationSeconds={10.0}
      flagAtSeconds={5.0}
      toastAtSeconds={6.0}
      toastMessage="Lawful authorization & officer confirmation required"
      verificationActor="AUTHORIZED OFFICER"
      verificationPrompt="Confirm subject identity against official registry and lawful warrant before taking any action."
      events={POLI_EVENTS}
      incidentFields={POLI_FIELDS}
      prominentVerification={true}
      viewportAspectClass="min-h-[380px] sm:min-h-[410px]"
      renderViewport={({ currentTime, isFlagged }) => (
        <div className="relative h-full">
          {/* Subtle monochrome surveillance texture behind officer console */}
          <Image
            src={assetUrl("/assets/poli-surveillance.jpg")}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            aria-hidden="true"
            className="pointer-events-none object-cover opacity-[0.11] grayscale contrast-125 blur-[2px]"
          />
          <div className="relative z-10 grid h-full grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-3">
          {/* LEFT: Fictional ID Document Card */}
          <div className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B6B6B]">
                <span>OFFICIAL ID CARD</span>
                <span>FICTIONAL</span>
              </div>

              <div className="mt-3.5 flex items-start gap-3">
                {/* Abstract geometric silhouette (no real face photo) */}
                <div className="flex h-20 w-16 shrink-0 items-center justify-center border border-[#1F1F1F] bg-black">
                  <svg
                    viewBox="0 0 64 80"
                    className="h-16 w-12"
                    aria-label="Abstracted silhouette placeholder"
                  >
                    <circle
                      cx="32"
                      cy="26"
                      r="12"
                      fill="#1F1F1F"
                      stroke="#6B6B6B"
                      strokeWidth="1"
                    />
                    <path
                      d="M12 68C12 52 20 44 32 44C44 44 52 52 52 68"
                      fill="#1F1F1F"
                      stroke="#6B6B6B"
                      strokeWidth="1"
                    />
                    <line
                      x1="8"
                      y1="26"
                      x2="56"
                      y2="26"
                      stroke="#FFFFFF"
                      strokeOpacity="0.2"
                      strokeDasharray="2 2"
                    />
                  </svg>
                </div>

                <div className="min-w-0 font-mono">
                  <p className="text-[9px] uppercase tracking-[0.14em] text-[#6B6B6B]">
                    SURNAME / GIVEN
                  </p>
                  <p className="mt-0.5 truncate text-xs font-medium text-white">
                    {POLI_DATA.subjectName}
                  </p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.14em] text-[#6B6B6B]">
                    DOCUMENT NO.
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#A1A1A1]">
                    {POLI_DATA.idNumber}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-[#1F1F1F] pt-3 font-mono text-[9px]">
                <div>
                  <span className="block text-[#6B6B6B]">ISSUED</span>
                  <span className="text-[#A1A1A1]">{POLI_DATA.issuedDate}</span>
                </div>
                <div>
                  <span className="block text-[#6B6B6B]">EXPIRES</span>
                  <span className="text-[#A1A1A1]">{POLI_DATA.expiryDate}</span>
                </div>
              </div>
            </div>

            {/* Machine Readable Zone (MRZ) */}
            <div className="mt-4 border-t border-[#1F1F1F] pt-2.5 font-mono text-[8px] leading-tight tracking-[0.1em] text-[#6B6B6B]">
              <p className="truncate">{POLI_DATA.mrzLine1}</p>
              <p className="truncate">{POLI_DATA.mrzLine2}</p>
            </div>
          </div>

          {/* CENTER: Animated Verification Checklist */}
          <div className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B6B6B]">
                <span>VERIFICATION</span>
                <span>3 CHECKS</span>
              </div>

              <ul className="mt-3.5 flex flex-col gap-3">
                {POLI_DATA.checklist.map((step) => {
                  const completed = currentTime >= step.revealAt;
                  const alertHit = completed && step.isAlert;
                  return (
                    <li
                      key={step.id}
                      className={`border p-3 font-mono transition-colors duration-300 ${
                        alertHit
                          ? "border-[#FF2D2D] bg-[#FF2D2D]/10"
                          : completed
                            ? "border-white/25 bg-black"
                            : "border-[#1F1F1F] bg-black/50 opacity-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={
                            alertHit
                              ? "font-semibold text-[#FF2D2D]"
                              : completed
                                ? "text-white"
                                : "text-[#6B6B6B]"
                          }
                        >
                          {step.label}
                        </span>
                        <span
                          className={`text-[10px] uppercase ${
                            alertHit
                              ? "text-[#FF2D2D]"
                              : completed
                                ? "text-white"
                                : "text-[#6B6B6B]"
                          }`}
                        >
                          {alertHit ? "FLAG" : completed ? "OK" : "..."}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[10px] leading-relaxed text-[#A1A1A1]">
                        {completed ? step.detail : "Awaiting check…"}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B6B6B]">
              AUDIT LOG // ENCRYPTED SESSION
            </p>
          </div>

          {/* RIGHT: Alert Panel */}
          <div
            className={`flex flex-col justify-between border p-4 transition-colors duration-300 ${
              isFlagged
                ? "border-[#FF2D2D] bg-[#FF2D2D]/[0.07]"
                : "border-[#1F1F1F] bg-[#0A0A0A]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-2 font-mono text-[9px] uppercase tracking-[0.18em]">
                <span className={isFlagged ? "text-[#FF2D2D]" : "text-[#6B6B6B]"}>
                  ALERT PANEL
                </span>
                <span className="text-[#6B6B6B]">
                  {isFlagged ? "PRIORITY" : "STANDBY"}
                </span>
              </div>

              {isFlagged ? (
                <div className="mt-4">
                  <div className="inline-flex items-center gap-2 border border-[#FF2D2D]/60 bg-black px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF2D2D]">
                    <span
                      aria-hidden="true"
                      className="animate-pulse-signal h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"
                    />
                    MATCH ALERT
                  </div>
                  <h3 className="mt-3.5 text-base font-medium leading-snug text-[#FF2D2D]">
                    {POLI_DATA.alertTitle}
                  </h3>
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#A1A1A1]">
                    {POLI_DATA.alertSummary}
                  </p>
                </div>
              ) : (
                <div className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                  QUERYING AUTHORIZED REGISTRY…
                </div>
              )}
            </div>

            <div className="mt-4 border-t border-[#1F1F1F] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1A1]">
              {isFlagged
                ? "ACTION LOCKED UNTIL OFFICER CONFIRMS"
                : "NO ACTIVE ALERTS"}
            </div>
          </div>
          </div>
        </div>
      )}
      renderBelowViewport={({ isFlagged }) => (
        <div className="border border-[#1F1F1F] bg-[#0A0A0A] p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Blurred, abstracted camera-match concept frame using adapted surveillance feed */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-28 shrink-0 overflow-hidden border border-[#1F1F1F] bg-black">
                <Image
                  src={assetUrl("/assets/poli-surveillance.jpg")}
                  alt="Blurred and abstracted crowd surveillance frame"
                  fill
                  sizes="112px"
                  className="object-cover grayscale brightness-[0.58] contrast-125 blur-[2.5px] scale-110"
                />
                <svg
                  viewBox="0 0 112 64"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {/* Corner targeting reticle */}
                  <rect
                    x="36"
                    y="8"
                    width="40"
                    height="46"
                    fill="none"
                    stroke={isFlagged ? "#FF2D2D" : "#FFFFFF"}
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                </svg>
                <span className="absolute right-1 bottom-1 bg-black/85 px-1 font-mono text-[8px] uppercase text-[#A1A1A1]">
                  ABSTRACTED
                </span>
              </div>

              <div className="font-mono">
                <span className="inline-flex items-center gap-1.5 border border-[#1F1F1F] bg-black px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isFlagged ? "bg-[#FF2D2D]" : "bg-[#6B6B6B]"
                    }`}
                  />
                  Potential match {POLI_DATA.potentialMatchScore}
                </span>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  CAMERA-BASED IDENTIFICATION CONCEPT // FACE ABSTRACTED
                </p>
              </div>
            </div>

            {/* Locked Lawful Authorization Banner */}
            <div className="flex items-center gap-2.5 border border-[#FF2D2D]/70 bg-black px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.13em] text-white">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#FF2D2D]"
              >
                <rect
                  x="5"
                  y="11"
                  width="14"
                  height="10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M8 11V7a4 4 0 0 1 8 0v4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
              <span>{POLI_DATA.lockedBanner}</span>
            </div>
          </div>
        </div>
      )}
    />
  );
}
