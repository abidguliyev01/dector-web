"use client";

import { useState } from "react";
import { Logo } from "@/components/Logo";
import { SITE_CONTENT } from "@/data/content";

export function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-[#1F1F1F] bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Icon-only logo, no wordmark */}
        <a
          href="#top"
          aria-label="DECTOR — Home"
          className="group inline-flex h-10 w-10 items-center justify-center transition-opacity duration-200 hover:opacity-80"
        >
          <Logo size={22} color="#FFFFFF" ariaLabel="" />
        </a>

        {/* Center: Minimal mono uppercase navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {SITE_CONTENT.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1] transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Presentation button + Primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("dector:toggle-presentation"))
            }
            title="Enter Presentation Mode (Press P)"
            aria-label="Enter Presentation Mode"
            className="hidden h-9 items-center gap-1.5 border border-[#1F1F1F] bg-black px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1A1] transition-colors duration-200 hover:border-white hover:text-white sm:inline-flex"
          >
            <span>Present</span>
            <kbd className="border border-[#1F1F1F] px-1 text-[9px] text-[#6B6B6B]">
              P
            </kbd>
          </button>

          <a
            href={SITE_CONTENT.navigation.ctaHref}
            className="inline-flex h-9 items-center gap-2 border border-[#1F1F1F] bg-[#0A0A0A] px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:border-[#FF2D2D] hover:bg-[#FF2D2D] hover:text-white"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#FF2D2D] transition-colors duration-200"
            />
            <span>{SITE_CONTENT.navigation.ctaLabel}</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#1F1F1F] bg-[#0A0A0A] text-white transition-colors duration-200 hover:border-[#6B6B6B] md:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              ) : (
                <path
                  d="M2 5H14M2 11H14"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#1F1F1F] bg-black px-4 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {SITE_CONTENT.navigation.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-[#1F1F1F] pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1A1] transition-colors hover:text-white"
                >
                  <span>{link.label}</span>
                  <span className="text-[10px] text-[#6B6B6B]">{link.code}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
