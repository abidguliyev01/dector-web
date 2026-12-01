"use client";

import { useState } from "react";
import { SITE_CONTENT } from "@/data/content";

export function WhoItsForSection() {
  const { whoItsFor } = SITE_CONTENT;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="sectors"
      aria-label="Who Dector Is For"
      className="border-t border-[#1F1F1F] bg-black py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#1F1F1F] pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B6B6B]">
              {whoItsFor.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
              {whoItsFor.title}
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
            HOVER OR FOCUS A SECTOR TO VIEW SCENARIO
          </span>
        </div>

        <ul className="divide-y divide-[#1F1F1F] border-y border-[#1F1F1F]">
          {whoItsFor.rows.map((row, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <li
                key={row.moduleCode}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <a
                  href={`#${row.slug}`}
                  onFocus={() => setActiveIndex(idx)}
                  onBlur={() => setActiveIndex(null)}
                  className="group block py-5 transition-colors duration-200 hover:bg-[#0A0A0A]/70 focus-visible:bg-[#0A0A0A]/70 sm:px-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-[#6B6B6B]">
                        0{idx + 1}
                      </span>
                      <span className="text-lg font-medium tracking-[-0.02em] text-white sm:text-2xl">
                        {row.sector}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 font-mono">
                      <span className="border border-[#1F1F1F] bg-[#0A0A0A] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white group-hover:border-white/40">
                        {row.moduleCode}
                      </span>
                      <span className="hidden text-xs text-[#A1A1A1] sm:inline">
                        {row.moduleName}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xs text-[#6B6B6B] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                      >
                        -&gt;
                      </span>
                    </div>
                  </div>

                  {/* Hover / Focus one-line scenario reveal */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "mt-3 max-h-24 opacity-100"
                        : "max-h-0 opacity-0 sm:group-hover:mt-3 sm:group-hover:max-h-24 sm:group-hover:opacity-100"
                    }`}
                  >
                    <p className="border-l border-[#FF2D2D] pl-3.5 font-mono text-xs leading-relaxed text-[#A1A1A1]">
                      {row.exampleScenario}
                    </p>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
