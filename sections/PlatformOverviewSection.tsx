"use client";

import { useState, type KeyboardEvent } from "react";
import { SITE_CONTENT, type ModuleCode } from "@/data/content";

const MODULE_NODE_CENTERS = [86, 258, 430, 602, 774] as const;

export function PlatformOverviewSection() {
  const { platformOverview, modules } = SITE_CONTENT;

  // Hover/focus controls highlight & dimming; selected keeps side panel informative
  const [hoveredCode, setHoveredCode] = useState<ModuleCode | null>(null);
  const [selectedCode, setSelectedCode] = useState<ModuleCode>("EDS");

  const activeCode: ModuleCode = hoveredCode ?? selectedCode;
  const activeModule =
    modules.find((m) => m.code === activeCode) ?? modules[0]!;
  const isFiltering = hoveredCode !== null;

  const handleModuleKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    code: ModuleCode
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedCode(code);
      setHoveredCode(code);
    }
  };

  return (
    <section
      id="platform-overview"
      aria-label="DECTOR ZODIAC 4.0 Platform Architecture"
      className="relative border-t border-[#1F1F1F] bg-black py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#1F1F1F] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B6B6B]">
              {platformOverview.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              {platformOverview.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#A1A1A1] sm:text-base lg:col-span-5">
            {platformOverview.subtitle}
          </p>
        </div>

        {/* DESKTOP (lg+): Interactive SVG Architecture Diagram + Side Panel */}
        <div className="hidden gap-8 lg:grid lg:grid-cols-12 lg:items-stretch">
          {/* Interactive SVG Diagram (8 cols) */}
          <div
            className="relative border border-[#1F1F1F] bg-[#0A0A0A]/50 p-6 lg:col-span-8"
            onMouseLeave={() => setHoveredCode(null)}
          >
            {/* Corner brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-[#6B6B6B]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-[#6B6B6B]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#6B6B6B]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b border-[#6B6B6B]"
            />

            <svg
              viewBox="0 0 860 540"
              className="h-auto w-full select-none"
              role="region"
              aria-label="Interactive DECTOR ZODIAC 4.0 architecture diagram"
            >
              <defs>
                <filter
                  id="red-glow"
                  x="-20%"
                  y="-40%"
                  width="140%"
                  height="180%"
                >
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* LAYER 1: Top Central Node — DECTOR ZODIAC 4.0 */}
              <g>
                <rect
                  x="230"
                  y="14"
                  width="400"
                  height="74"
                  fill="#0A0A0A"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                />
                {/* Small centered chevron mark inside top node */}
                <g transform="translate(254, 37) scale(0.52)">
                  <path d="M6 0H25L50 37H31L6 0Z" fill="#FFFFFF" />
                  <path d="M12 36H31L19 54H0L12 36Z" fill="#FFFFFF" />
                </g>
                <text
                  x="298"
                  y="47"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="600"
                  letterSpacing="0.14em"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {platformOverview.topNodeTitle}
                </text>
                <text
                  x="298"
                  y="68"
                  fill="#6B6B6B"
                  fontSize="9.5"
                  letterSpacing="0.16em"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {platformOverview.topNodeSubtitle}
                </text>
              </g>

              {/* CONNECTORS: Top Node -> 5 Modules */}
              <g>
                <line
                  x1="430"
                  y1="88"
                  x2="430"
                  y2="128"
                  stroke="#6B6B6B"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  className="animate-dash-flow"
                />
                <line
                  x1="86"
                  y1="128"
                  x2="774"
                  y2="128"
                  stroke="#1F1F1F"
                  strokeWidth="1"
                />
                {modules.map((mod, idx) => {
                  const cx = MODULE_NODE_CENTERS[idx] ?? 430;
                  const isHighlighted = !isFiltering || hoveredCode === mod.code;
                  return (
                    <path
                      key={`top-conn-${mod.code}`}
                      d={`M 430 128 L ${cx} 128 L ${cx} 164`}
                      fill="none"
                      stroke={
                        hoveredCode === mod.code
                          ? "#FFFFFF"
                          : isHighlighted
                            ? "#6B6B6B"
                            : "#1F1F1F"
                      }
                      strokeWidth={hoveredCode === mod.code ? 1.4 : 1}
                      strokeDasharray="4 4"
                      className="animate-dash-flow transition-opacity duration-200"
                      style={{ opacity: isHighlighted ? 1 : 0.25 }}
                    />
                  );
                })}
              </g>

              {/* LAYER 2: Five Interactive Module Nodes */}
              {modules.map((mod, idx) => {
                const cx = MODULE_NODE_CENTERS[idx] ?? 430;
                const x = cx - 76;
                const y = 164;
                const isSelected = activeCode === mod.code;
                const isDimmed = isFiltering && hoveredCode !== mod.code;
                const isInDev = mod.status === "In active development";

                return (
                  <g
                    key={mod.code}
                    role="button"
                    tabIndex={0}
                    aria-label={`${mod.name} — ${mod.fullName}`}
                    aria-pressed={isSelected}
                    data-cursor="interactive"
                    onMouseEnter={() => {
                      setHoveredCode(mod.code);
                      setSelectedCode(mod.code);
                    }}
                    onFocus={() => {
                      setHoveredCode(mod.code);
                      setSelectedCode(mod.code);
                    }}
                    onBlur={() => setHoveredCode(null)}
                    onClick={() => setSelectedCode(mod.code)}
                    onKeyDown={(e) => handleModuleKeyDown(e, mod.code)}
                    className="cursor-pointer outline-none transition-opacity duration-200"
                    style={{ opacity: isDimmed ? 0.28 : 1 }}
                  >
                    <rect
                      x={x}
                      y={y}
                      width="152"
                      height="86"
                      fill={isSelected ? "#111111" : "#0A0A0A"}
                      stroke={isSelected ? "#FFFFFF" : "#1F1F1F"}
                      strokeWidth={isSelected ? 1.25 : 1}
                    />
                    {/* Active corner ticks */}
                    {isSelected && (
                      <>
                        <path
                          d={`M ${x} ${y + 10} V ${y} H ${x + 10}`}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <path
                          d={`M ${x + 142} ${y} H ${x + 152} V ${y + 10}`}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                      </>
                    )}
                    {/* Mono code pill */}
                    <text
                      x={x + 14}
                      y={y + 24}
                      fill={isSelected ? "#FFFFFF" : "#6B6B6B"}
                      fontSize="10"
                      letterSpacing="0.2em"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {mod.code}
                    </text>
                    {isInDev && (
                      <text
                        x={x + 138}
                        y={y + 24}
                        textAnchor="end"
                        fill="#6B6B6B"
                        fontSize="8.5"
                        letterSpacing="0.12em"
                        fontFamily="var(--font-jetbrains-mono), monospace"
                      >
                        DEV
                      </text>
                    )}
                    {/* Module Name */}
                    <text
                      x={x + 14}
                      y={y + 52}
                      fill="#FFFFFF"
                      fontSize="15"
                      fontWeight="500"
                      fontFamily="var(--font-space-grotesk), sans-serif"
                    >
                      {mod.name}
                    </text>
                    {/* Domain micro-label */}
                    <text
                      x={x + 14}
                      y={y + 72}
                      fill="#A1A1A1"
                      fontSize="9"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {mod.domain.length > 21
                        ? `${mod.domain.slice(0, 20)}…`
                        : mod.domain}
                    </text>
                  </g>
                );
              })}

              {/* CONNECTORS: 5 Modules -> Shared AI Infrastructure */}
              {modules.map((mod, idx) => {
                const cx = MODULE_NODE_CENTERS[idx] ?? 430;
                const isHighlighted = !isFiltering || hoveredCode === mod.code;
                return (
                  <line
                    key={`mid-conn-${mod.code}`}
                    x1={cx}
                    y1="250"
                    x2={cx}
                    y2="310"
                    stroke={
                      hoveredCode === mod.code
                        ? "#FFFFFF"
                        : isHighlighted
                          ? "#6B6B6B"
                          : "#1F1F1F"
                    }
                    strokeWidth={hoveredCode === mod.code ? 1.4 : 1}
                    strokeDasharray="4 4"
                    className="animate-dash-flow transition-opacity duration-200"
                    style={{ opacity: isHighlighted ? 1 : 0.25 }}
                  />
                );
              })}

              {/* LAYER 3: Wide Bar — Shared AI Infrastructure */}
              <g>
                <rect
                  x="10"
                  y="310"
                  width="840"
                  height="80"
                  fill="#0A0A0A"
                  stroke="#1F1F1F"
                  strokeWidth="1"
                />
                <text
                  x="26"
                  y="334"
                  fill="#6B6B6B"
                  fontSize="10"
                  letterSpacing="0.22em"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {platformOverview.sharedInfraTitle}
                </text>
                {platformOverview.sharedInfraItems.map((cap, idx) => {
                  const colW = 840 / 5;
                  const cellX = 10 + idx * colW;
                  return (
                    <g key={cap}>
                      {idx > 0 && (
                        <line
                          x1={cellX}
                          y1="346"
                          x2={cellX}
                          y2="380"
                          stroke="#1F1F1F"
                          strokeWidth="1"
                        />
                      )}
                      <text
                        x={cellX + colW / 2}
                        y="367"
                        textAnchor="middle"
                        fill="#A1A1A1"
                        fontSize="11"
                        fontFamily="var(--font-jetbrains-mono), monospace"
                      >
                        {cap}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* CONNECTORS: Shared AI Infrastructure -> Security & Risk Intelligence */}
              {platformOverview.outputItems.map((item, idx) => {
                const cx = MODULE_NODE_CENTERS[idx] ?? 430;
                const isHumanVerification =
                  item === platformOverview.humanVerificationLabel;
                return (
                  <line
                    key={`base-conn-${item}`}
                    x1={cx}
                    y1="390"
                    x2={cx}
                    y2="444"
                    stroke={isHumanVerification ? "#FF2D2D" : "#6B6B6B"}
                    strokeWidth={isHumanVerification ? 1.4 : 1}
                    strokeDasharray="4 4"
                    className="animate-dash-flow"
                  />
                );
              })}

              {/* LAYER 4: Base Bar — Security and Risk Intelligence */}
              <g>
                <rect
                  x="10"
                  y="444"
                  width="840"
                  height="84"
                  fill="#000000"
                  stroke="#1F1F1F"
                  strokeWidth="1"
                />
                <text
                  x="26"
                  y="466"
                  fill="#6B6B6B"
                  fontSize="10"
                  letterSpacing="0.22em"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {platformOverview.outputTitle}
                </text>

                {platformOverview.outputItems.map((item, idx) => {
                  const cx = MODULE_NODE_CENTERS[idx] ?? 430;
                  const boxX = cx - 72;
                  const isHumanVerification =
                    item === platformOverview.humanVerificationLabel;

                  return (
                    <g
                      key={item}
                      filter={isHumanVerification ? "url(#red-glow)" : undefined}
                    >
                      <rect
                        x={boxX}
                        y="478"
                        width="144"
                        height="38"
                        fill={
                          isHumanVerification
                            ? "rgba(255, 45, 45, 0.12)"
                            : "#0A0A0A"
                        }
                        stroke={isHumanVerification ? "#FF2D2D" : "#1F1F1F"}
                        strokeWidth={isHumanVerification ? 1.25 : 1}
                      />
                      {isHumanVerification && (
                        <circle cx={boxX + 14} cy="497" r="2.5" fill="#FF2D2D" />
                      )}
                      <text
                        x={isHumanVerification ? cx + 5 : cx}
                        y="501"
                        textAnchor="middle"
                        fill={isHumanVerification ? "#FFFFFF" : "#A1A1A1"}
                        fontSize="10.5"
                        fontWeight={isHumanVerification ? "600" : "400"}
                        fontFamily="var(--font-jetbrains-mono), monospace"
                      >
                        {item}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Side Detail Panel (4 cols) */}
          <aside
            aria-live="polite"
            className="flex flex-col justify-between border border-[#1F1F1F] bg-[#0A0A0A] p-7 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-4 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="border border-white/20 bg-black px-2.5 py-1 text-white">
                  {activeModule.code}
                </span>
                <span
                  className={
                    activeModule.status === "In active development"
                      ? "text-[#A1A1A1]"
                      : "text-[#6B6B6B]"
                  }
                >
                  {activeModule.status}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-white">
                {activeModule.fullName}
              </h3>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                {activeModule.domain}
              </p>

              <p className="mt-6 text-sm leading-relaxed text-[#A1A1A1]">
                {activeModule.oneLinePurpose}
              </p>

              {/* Human Verification callout */}
              <div className="mt-6 border-l-2 border-[#FF2D2D] bg-black/70 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF2D2D]">
                  Human Verification Step
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#A1A1A1]">
                  {activeModule.humanVerificationStep}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#1F1F1F] pt-6">
              <a
                href={`#${activeModule.slug}`}
                className="inline-flex h-11 w-full items-center justify-between border border-white bg-white px-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-black transition-colors duration-200 hover:border-[#FF2D2D] hover:bg-[#FF2D2D] hover:text-white"
              >
                <span>
                  {platformOverview.openModuleLabel} {activeModule.name}
                </span>
                <span aria-hidden="true">-&gt;</span>
              </a>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                {platformOverview.panelPrompt}
              </p>
            </div>
          </aside>
        </div>

        {/* MOBILE & TABLET (< lg): Vertical Interactive Stack */}
        <div className="flex flex-col gap-4 lg:hidden">
          {/* Top Node */}
          <div className="border border-white bg-[#0A0A0A] p-5 text-center">
            <p className="font-mono text-sm font-semibold tracking-[0.16em] text-white">
              {platformOverview.topNodeTitle}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]">
              {platformOverview.topNodeSubtitle}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto h-6 w-px border-l border-dashed border-[#6B6B6B]"
          />

          {/* Interactive 5-Module Vertical Stack */}
          <div className="flex flex-col gap-2">
            {modules.map((mod) => {
              const isSelected = selectedCode === mod.code;
              return (
                <div
                  key={mod.code}
                  className={`border transition-all duration-200 ${
                    isSelected
                      ? "border-white bg-[#0A0A0A]"
                      : "border-[#1F1F1F] bg-black opacity-75"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() => setSelectedCode(mod.code)}
                    className="flex w-full items-center justify-between p-4 text-left"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B]">
                        {mod.code}
                      </span>
                      <p className="mt-0.5 text-base font-medium text-white">
                        {mod.name} — {mod.fullName}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#A1A1A1]">
                      {isSelected ? "−" : "+"}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="border-t border-[#1F1F1F] px-4 pt-4 pb-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                        {mod.status}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A1]">
                        {mod.oneLinePurpose}
                      </p>
                      <div className="mt-4 border-l-2 border-[#FF2D2D] bg-black p-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF2D2D]">
                          Human Verification
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#A1A1A1]">
                          {mod.humanVerificationStep}
                        </p>
                      </div>
                      <a
                        href={`#${mod.slug}`}
                        className="mt-4 inline-flex h-10 w-full items-center justify-between bg-white px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-black transition-colors hover:bg-[#FF2D2D] hover:text-white"
                      >
                        <span>
                          {platformOverview.openModuleLabel} {mod.name}
                        </span>
                        <span aria-hidden="true">-&gt;</span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            className="mx-auto h-6 w-px border-l border-dashed border-[#6B6B6B]"
          />

          {/* Shared AI Infrastructure */}
          <div className="border border-[#1F1F1F] bg-[#0A0A0A] p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B]">
              {platformOverview.sharedInfraTitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {platformOverview.sharedInfraItems.map((cap) => (
                <span
                  key={cap}
                  className="border border-[#1F1F1F] bg-black px-2.5 py-1 font-mono text-[11px] text-[#A1A1A1]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto h-6 w-px border-l border-dashed border-[#FF2D2D]"
          />

          {/* Base Bar: Security & Risk Intelligence */}
          <div className="border border-[#1F1F1F] bg-black p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B]">
              {platformOverview.outputTitle}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {platformOverview.outputItems.map((item) => {
                const isHumanVerification =
                  item === platformOverview.humanVerificationLabel;
                return (
                  <div
                    key={item}
                    className={`flex items-center justify-center gap-1.5 border px-3 py-2.5 text-center font-mono text-[11px] ${
                      isHumanVerification
                        ? "col-span-2 border-[#FF2D2D] bg-[#FF2D2D]/10 font-semibold text-white signal-glow sm:col-span-1"
                        : "border-[#1F1F1F] bg-[#0A0A0A] text-[#A1A1A1]"
                    }`}
                  >
                    {isHumanVerification && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"
                      />
                    )}
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
