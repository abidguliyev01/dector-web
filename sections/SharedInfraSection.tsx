import type { ReactNode } from "react";
import { SITE_CONTENT } from "@/data/content";

function getInfraIcon(id: string): ReactNode {
  switch (id) {
    case "ai":
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="7" y="7" width="14" height="14" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="11"
            y="11"
            width="6"
            height="6"
            stroke="#FF2D2D"
            strokeWidth="1.2"
            className="animate-pulse-signal"
          />
          <path
            d="M11 3V7M17 3V7M11 21V25M17 21V25M3 11H7M3 17H7M21 11H25M21 17H25"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
      );
    case "cv":
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M3 9V4H8M20 4H25V9M25 19V24H20M8 24H3V19"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="14" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.2" />
          <line
            x1="6"
            y1="14"
            x2="22"
            y2="14"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
            className="animate-dash-flow"
          />
        </svg>
      );
    case "data":
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <line x1="4" y1="23" x2="24" y2="23" stroke="currentColor" strokeWidth="1.2" />
          <rect x="6" y="15" width="3.5" height="8" stroke="currentColor" strokeWidth="1.2" />
          <rect x="12.2" y="10" width="3.5" height="13" stroke="currentColor" strokeWidth="1.2" />
          <rect x="18.5" y="6" width="3.5" height="17" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "anomaly":
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <polyline
            points="3,18 9,18 12,8 16,21 19,14 25,14"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="3 2"
            className="animate-dash-flow"
          />
          <circle cx="12" cy="8" r="2.2" fill="#FF2D2D" />
        </svg>
      );
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 3L23 7V14C23 19.5 18.8 23.4 14 25C9.2 23.4 5 19.5 5 14V7L14 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M10.5 14L13 16.5L18 11.5"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}

export function SharedInfraSection() {
  const { sharedInfra } = SITE_CONTENT;

  return (
    <section
      id="infrastructure"
      aria-label="Shared AI Infrastructure"
      className="border-t border-[#1F1F1F] bg-black py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1F1F1F] pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B6B6B]">
              {sharedInfra.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
              {sharedInfra.title}
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
            5 CORE LAYERS
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px border border-[#1F1F1F] bg-[#1F1F1F] sm:grid-cols-2 lg:grid-cols-5">
          {sharedInfra.items.map((item, idx) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between bg-black p-6 transition-colors duration-200 hover:bg-[#0A0A0A]"
            >
              <div className="flex items-center justify-between text-white">
                {getInfraIcon(item.id)}
                <span className="font-mono text-[10px] text-[#6B6B6B]">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-base font-medium text-white">
                  {item.label}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#6B6B6B]">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
