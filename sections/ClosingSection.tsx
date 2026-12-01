"use client";

import { useState } from "react";
import { Logo } from "@/components/Logo";
import { SITE_CONTENT } from "@/data/content";

export function ClosingSection() {
  const { closing, brand } = SITE_CONTENT;
  const [requested, setRequested] = useState(false);

  return (
    <section
      id="request-demo"
      aria-label="Request a DECTOR Demonstration"
      className="relative flex min-h-[85svh] flex-col justify-between border-t border-[#1F1F1F] bg-black"
    >
      {/* Centered Final CTA */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-10">
        <Logo size={64} color="#FFFFFF" ariaLabel="DECTOR" />

        <h2 className="mt-8 text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.04] font-medium tracking-[-0.035em] text-white">
          {closing.headline}
        </h2>

        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
          {closing.subtext}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => setRequested(true)}
            className="inline-flex h-12 items-center justify-center bg-white px-8 font-mono text-xs font-medium uppercase tracking-[0.18em] text-black transition-colors duration-200 hover:bg-[#FF2D2D] hover:text-white"
          >
            {requested ? "Demo inquiry logged ✓" : closing.ctaLabel}
          </button>

          {requested && (
            <p
              role="status"
              aria-live="polite"
              className="max-w-md border border-[#1F1F1F] bg-[#0A0A0A] px-4 py-2.5 font-mono text-[11px] text-[#A1A1A1]"
            >
              Concept UI — no form data transmitted. Press{" "}
              <kbd className="border border-[#6B6B6B] px-1.5 py-0.5 text-white">
                P
              </kbd>{" "}
              at any time to launch live Presentation Mode.
            </p>
          )}
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="border-t border-[#1F1F1F]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B] sm:flex-row sm:px-6 lg:px-10">
          <span className="text-[#A1A1A1]">{closing.footerBrand}</span>
          <span>{brand.coreMessage}</span>
          <span>ILLUSTRATIVE SIMULATION // CONCEPT UI</span>
        </div>
      </footer>
    </section>
  );
}
