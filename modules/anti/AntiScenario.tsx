"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE_CONTENT } from "@/data/content";
import { ANTI_DATA } from "@/data/scenarios";
import { assetUrl } from "@/lib/assets";
import {
  ScenarioPlayer,
  type IncidentReportField,
  type ScenarioEventMarker,
} from "@/components/ScenarioPlayer";

type AntiTab = "corrupt" | "ml";

const ANTI_EVENTS: readonly ScenarioEventMarker[] = [
  { time: 0.0, label: "Screening Initialized", severity: "normal" },
  { time: 2.4, label: "Cross-Lingual & Baseline Sync", severity: "normal" },
  { time: 5.2, label: "Anomaly & Court Flag Surfaced", severity: "alert" },
  { time: 6.8, label: "Compliance Risk Report Ready", severity: "alert" },
];

const ANTI_FIELDS: readonly IncidentReportField[] = [
  {
    id: "entity",
    label: "Entity / Account",
    value: "Vektor Meridian / ACCT-491",
    revealAt: 0.5,
  },
  {
    id: "corrupt",
    label: "Anti Corrupt",
    value: "1 court order flag (ES/PA)",
    revealAt: 5.2,
    highlight: true,
  },
  {
    id: "declared",
    label: "Declared Income",
    value: "$9,000 / month",
    revealAt: 2.4,
  },
  {
    id: "received",
    label: "Observed Inflow",
    value: "$15,000 / month",
    revealAt: 5.4,
    highlight: true,
  },
  {
    id: "action",
    label: "Compliance Step",
    value: "DOCUMENTATION REQUEST",
    revealAt: 6.8,
  },
];

export function AntiScenario() {
  const antiModule = SITE_CONTENT.modules.find((m) => m.code === "ANTI")!;
  const [activeTab, setActiveTab] = useState<AntiTab>("corrupt");
  const [query, setQuery] = useState<string>(ANTI_DATA.defaultEntityQuery);
  const [docRequested, setDocRequested] = useState<boolean>(false);

  return (
    <ScenarioPlayer
      id={antiModule.slug}
      sectionIndex="07"
      moduleCode={antiModule.code}
      moduleName={antiModule.name}
      fullName={antiModule.fullName}
      oneLinePurpose={antiModule.oneLinePurpose}
      capabilities={antiModule.capabilities}
      statusChip={ANTI_DATA.statusChip}
      cameraId="ANTI DEC / COMPLIANCE ENGINE"
      caseId="CASE #ANTI-491-08"
      baseTimestampUtc="2026-12-01 20:15:00"
      durationSeconds={10.0}
      flagAtSeconds={5.2}
      toastAtSeconds={6.8}
      toastMessage="Risk report generated — compliance documentation review required"
      verificationActor="COMPLIANCE OFFICER"
      verificationPrompt="Verify flagged court record and unexplained incoming transfers through lawful compliance channels."
      events={ANTI_EVENTS}
      incidentFields={ANTI_FIELDS}
      viewportAspectClass="min-h-[430px]"
      renderViewport={({ currentTime, isFlagged }) => {
        const showMlSpike = currentTime >= 5.2;

        return (
          <div className="flex h-full flex-col bg-black">
            {/* Adapted Monochrome AI Analysts Visual Strip + Tab Switcher */}
            <div className="relative overflow-hidden border-b border-[#1F1F1F] bg-[#0A0A0A]">
              <Image
                src={assetUrl("/assets/anti-intelligence.jpg")}
                alt="Automated AI financial and compliance intelligence engine"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="pointer-events-none object-cover object-[center_28%] grayscale brightness-[0.34] contrast-[1.22]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/92 via-black/70 to-black/35"
              />

              <div
                role="tablist"
                aria-label="ANTI DEC analytical engines"
                className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "corrupt"}
                    onClick={() => setActiveTab("corrupt")}
                    className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                      activeTab === "corrupt"
                        ? "border-white bg-white font-semibold text-black"
                        : "border-[#2A2A2A] bg-black/80 text-[#A1A1A1] hover:border-white hover:text-white"
                    }`}
                  >
                    ANTI CORRUPT
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "ml"}
                    onClick={() => setActiveTab("ml")}
                    className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                      activeTab === "ml"
                        ? "border-white bg-white font-semibold text-black"
                        : "border-[#2A2A2A] bg-black/80 text-[#A1A1A1] hover:border-white hover:text-white"
                    }`}
                  >
                    ANTI ML
                  </button>
                </div>

                <span className="hidden bg-black/75 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A1A1A1] sm:inline">
                  {activeTab === "corrupt"
                    ? "AUTOMATED CROSS-LINGUAL SCREENING"
                    : "AUTOMATED CARD-TO-CARD ANOMALY ENGINE"}
                </span>
              </div>
            </div>

            {/* TAB 1: ANTI CORRUPT */}
            {activeTab === "corrupt" ? (
              <div className="grid flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-12">
                {/* Screening Input + Multilingual Results Table (8 cols) */}
                <div className="flex flex-col md:col-span-8">
                  <div className="flex items-center gap-2 border border-[#1F1F1F] bg-[#0A0A0A] px-3 py-2 font-mono">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                      ENTITY:
                    </span>
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label="Fictional company screening query"
                      className="w-full bg-transparent text-xs text-white focus:outline-none"
                    />
                    <span className="shrink-0 text-[9px] uppercase tracking-[0.14em] text-[#6B6B6B]">
                      5 LANGS
                    </span>
                  </div>

                  {/* Streaming Result Rows */}
                  <div className="mt-3 flex flex-col gap-1.5">
                    {ANTI_DATA.corruptRows.map((row) => {
                      const visible = currentTime >= row.revealAt;
                      const isRowFlagged = visible && row.flagged;
                      return (
                        <div
                          key={row.id}
                          className={`flex flex-col justify-between gap-2 border px-3 py-2 font-mono transition-opacity duration-300 sm:flex-row sm:items-center ${
                            isRowFlagged
                              ? "border-[#FF2D2D] bg-[#FF2D2D]/12"
                              : visible
                                ? "border-[#1F1F1F] bg-[#0A0A0A]"
                                : "border-[#1F1F1F]/40 bg-black opacity-25"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="border border-[#1F1F1F] bg-black px-1.5 py-0.5 text-[9px] text-white">
                              {row.langCode}/{row.region}
                            </span>
                            <span className="text-[9.5px] uppercase tracking-[0.12em] text-[#6B6B6B]">
                              {row.sourceType}
                            </span>
                          </div>
                          <span
                            className={`text-[10.5px] sm:text-right ${
                              isRowFlagged
                                ? "font-semibold text-[#FF2D2D]"
                                : "text-[#A1A1A1]"
                            }`}
                          >
                            {visible ? row.snippet : "Scanning source…"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Small SVG Entity Relationship Graph (4 cols) */}
                <div className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-3 md:col-span-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#6B6B6B]">
                    ENTITY GRAPH
                  </p>
                  <svg
                    viewBox="0 0 220 220"
                    className="my-2 h-48 w-full"
                    aria-label="Fictional entity relationship graph"
                  >
                    {/* Edges drawing in */}
                    <line
                      x1="110"
                      y1="110"
                      x2="45"
                      y2="46"
                      stroke="#6B6B6B"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                      opacity={currentTime >= 1.2 ? 1 : 0.15}
                    />
                    <line
                      x1="110"
                      y1="110"
                      x2="175"
                      y2="46"
                      stroke="#6B6B6B"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                      opacity={currentTime >= 2.4 ? 1 : 0.15}
                    />
                    <line
                      x1="110"
                      y1="110"
                      x2="45"
                      y2="176"
                      stroke="#6B6B6B"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                      opacity={currentTime >= 3.6 ? 1 : 0.15}
                    />
                    <line
                      x1="110"
                      y1="110"
                      x2="175"
                      y2="176"
                      stroke={isFlagged ? "#FF2D2D" : "#6B6B6B"}
                      strokeWidth={isFlagged ? 1.8 : 1}
                      strokeDasharray="4 3"
                      className={isFlagged ? "animate-dash-flow" : undefined}
                      opacity={currentTime >= 5.2 ? 1 : 0.15}
                    />

                    {/* Outer Nodes */}
                    <g fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8">
                      <circle cx="45" cy="46" r="14" fill="#000000" stroke="#6B6B6B" />
                      <text x="45" y="49" textAnchor="middle" fill="#A1A1A1">UK</text>

                      <circle cx="175" cy="46" r="14" fill="#000000" stroke="#6B6B6B" />
                      <text x="175" y="49" textAnchor="middle" fill="#A1A1A1">T-19</text>

                      <circle cx="45" cy="176" r="14" fill="#000000" stroke="#6B6B6B" />
                      <text x="45" y="179" textAnchor="middle" fill="#A1A1A1">CH</text>

                      <circle
                        cx="175"
                        cy="176"
                        r="16"
                        fill={isFlagged ? "rgba(255,45,45,0.16)" : "#000000"}
                        stroke={isFlagged ? "#FF2D2D" : "#6B6B6B"}
                        strokeWidth={isFlagged ? 1.5 : 1}
                      />
                      <text
                        x="175"
                        y="179"
                        textAnchor="middle"
                        fill={isFlagged ? "#FF2D2D" : "#A1A1A1"}
                      >
                        PA
                      </text>

                      {/* Center Entity Node */}
                      <rect
                        x="72"
                        y="96"
                        width="76"
                        height="28"
                        fill="#000000"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                      <text x="110" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="8.5">
                        VEKTOR LLC
                      </text>
                    </g>
                  </svg>
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6B6B6B]">
                    {isFlagged
                      ? "1 FLAGGED LINK // COURT ORDER PA"
                      : "MAPPING LINKED ENTITIES…"}
                  </p>
                </div>
              </div>
            ) : (
              /* TAB 2: ANTI ML */
              <div className="grid flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-12">
                {/* Monthly Incoming Transfers SVG Chart (7 cols) */}
                <div className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-4 md:col-span-7">
                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em]">
                    <span className="text-[#A1A1A1]">
                      MONTHLY INCOMING TRANSFERS (USD)
                    </span>
                    <span className="text-[#6B6B6B]">THRESHOLD: $9,000</span>
                  </div>

                  <svg
                    viewBox="0 0 420 220"
                    className="my-3 h-48 w-full"
                    role="img"
                    aria-label="Monthly incoming transfers chart showing jump from $9,000 baseline to $15,000"
                  >
                    {/* Y-Axis grid lines */}
                    {[0, 5000, 10000, 15000, 18000].map((val) => {
                      const y = 190 - (val / 18000) * 165;
                      return (
                        <g key={val}>
                          <line
                            x1="44"
                            y1={y}
                            x2="404"
                            y2={y}
                            stroke="#1F1F1F"
                            strokeWidth="1"
                          />
                          <text
                            x="38"
                            y={y + 3}
                            textAnchor="end"
                            fill="#6B6B6B"
                            fontSize="8"
                            fontFamily="var(--font-jetbrains-mono), monospace"
                          >
                            {val === 0 ? "$0" : `$${val / 1000}k`}
                          </text>
                        </g>
                      );
                    })}

                    {/* $9,000 Declared Income Threshold Band */}
                    <rect
                      x="44"
                      y={190 - (10000 / 18000) * 165}
                      width="360"
                      height={(2000 / 18000) * 165}
                      fill="#FFFFFF"
                      fillOpacity="0.04"
                    />
                    <line
                      x1="44"
                      y1={190 - (9000 / 18000) * 165}
                      x2="404"
                      y2={190 - (9000 / 18000) * 165}
                      stroke="#A1A1A1"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />

                    {/* Bars */}
                    {ANTI_DATA.mlSeries.map((pt, idx) => {
                      const colW = 360 / ANTI_DATA.mlSeries.length;
                      const barW = 24;
                      const x = 44 + idx * colW + (colW - barW) / 2;
                      const effectiveAmount =
                        pt.flagged && !showMlSpike ? 9000 : pt.amount;
                      const barH = (effectiveAmount / 18000) * 165;
                      const y = 190 - barH;
                      const isRed = Boolean(pt.flagged && showMlSpike);

                      return (
                        <g key={pt.month}>
                          <rect
                            x={x}
                            y={y}
                            width={barW}
                            height={barH}
                            fill={isRed ? "#FF2D2D" : "#FFFFFF"}
                            fillOpacity={isRed ? 0.85 : 0.25}
                            stroke={isRed ? "#FF2D2D" : "#6B6B6B"}
                            strokeWidth="1"
                          />
                          {isRed && (
                            <text
                              x={x + barW / 2}
                              y={y - 5}
                              textAnchor="middle"
                              fill="#FF2D2D"
                              fontSize="8"
                              fontWeight="600"
                              fontFamily="var(--font-jetbrains-mono), monospace"
                            >
                              ${(pt.amount / 1000).toFixed(1)}k
                            </text>
                          )}
                          <text
                            x={x + barW / 2}
                            y="206"
                            textAnchor="middle"
                            fill={isRed ? "#FFFFFF" : "#6B6B6B"}
                            fontSize="8.5"
                            fontFamily="var(--font-jetbrains-mono), monospace"
                          >
                            {pt.month}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6B6B6B]">
                    CARD-TO-CARD VELOCITY // BASELINE $9,000 VS PEAK $15,400
                  </p>
                </div>

                {/* Anti ML Side Panel (5 cols) */}
                <div className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-4 font-mono md:col-span-5">
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.18em] text-[#FF2D2D]">
                      RISK ANOMALY SUMMARY
                    </p>
                    <p className="mt-2.5 text-sm font-medium text-white">
                      Declared income $9,000 vs received $15,000
                    </p>
                    <p className="mt-1.5 text-[11px] text-[#A1A1A1]">
                      Unexplained sources — 3 consecutive months exceeding
                      declared income threshold (+66%).
                    </p>

                    <div className="mt-4 border border-[#1F1F1F] bg-black p-3 text-[10px] leading-relaxed text-[#A1A1A1]">
                      <span className="block text-[#6B6B6B]">
                        GENERATED RISK REPORT
                      </span>
                      Structured card-to-card inflows from unlinked senders.
                      Compliance officer documentation request recommended.
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDocRequested(true)}
                    className={`mt-4 h-10 w-full border px-3 text-[10px] font-medium uppercase tracking-[0.15em] transition-colors ${
                      docRequested
                        ? "border-[#FF2D2D] bg-[#141414] text-white"
                        : "border-white bg-white text-black hover:border-[#FF2D2D] hover:bg-[#FF2D2D] hover:text-white"
                    }`}
                  >
                    {docRequested
                      ? "Documentation requested ✓"
                      : "Request supporting documentation"}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      }}
      renderBelowViewport={({ isFlagged, caseStatus }) => {
        // 0: Flag, 1: Review, 2: Documentation requested, 3: Decision
        const activeStepIndex =
          caseStatus === "confirmed" || caseStatus === "dismissed"
            ? 3
            : docRequested
              ? 2
              : isFlagged
                ? 1
                : 0;

        return (
          <div className="border border-[#1F1F1F] bg-[#0A0A0A] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className="text-[#A1A1A1]">
                COMPLIANCE WORKFLOW STEPPER
              </span>
              <span className="text-[#6B6B6B]">
                LAWFUL COMPLIANCE REVIEW REQUIRED
              </span>
            </div>

            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {ANTI_DATA.complianceSteps.map((step, idx) => {
                const reached = idx <= activeStepIndex;
                const isCurrent = idx === activeStepIndex;
                return (
                  <li
                    key={step}
                    className={`flex items-center gap-2 border px-3 py-2 font-mono text-[10.5px] transition-colors ${
                      isCurrent
                        ? "border-[#FF2D2D] bg-[#FF2D2D]/10 text-white"
                        : reached
                          ? "border-white/30 bg-black text-white"
                          : "border-[#1F1F1F] bg-black text-[#6B6B6B]"
                    }`}
                  >
                    <span className="text-[9px] text-[#6B6B6B]">
                      0{idx + 1}
                    </span>
                    <span className="truncate">{step}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      }}
    />
  );
}
