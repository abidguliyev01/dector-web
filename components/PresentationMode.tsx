"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface SlideDefinition {
  readonly id: string;
  readonly title: string;
  readonly shortcut?: string;
}

export const PRESENTATION_SLIDES: readonly SlideDefinition[] = [
  { id: "top", title: "Hero — DECTOR ZODIAC 4.0" },
  { id: "problem", title: "The Blind Spot" },
  { id: "platform-overview", title: "Platform Architecture" },
  { id: "threat-map", title: "Global Threat Intelligence Map" },
  { id: "data-flow", title: "Signal Processing Pipeline" },
  { id: "module-eds", title: "Module 01 — EDS", shortcut: "1" },
  { id: "module-shl", title: "Module 02 — SHL DEC", shortcut: "2" },
  { id: "module-poli", title: "Module 03 — POLI", shortcut: "3" },
  { id: "module-scan", title: "Module 04 — S-CAN", shortcut: "4" },
  { id: "module-anti", title: "Module 05 — ANTI DEC", shortcut: "5" },
  { id: "command-center", title: "Live Command Center Wall" },
  { id: "trust", title: "Human-in-the-Loop Governance" },
  { id: "infrastructure", title: "Shared AI Infrastructure" },
  { id: "sectors", title: "Who It's For" },
  { id: "vision", title: "Vision" },
  { id: "roadmap", title: "Roadmap" },
  { id: "request-demo", title: "See Dector in Action" },
];

const MODULE_KEY_TO_INDEX: Record<string, number> = {
  "1": 5,
  "2": 6,
  "3": 7,
  "4": 8,
  "5": 9,
};

export function PresentationMode() {
  const [active, setActive] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const totalSlides = PRESENTATION_SLIDES.length;
  const currentSlide = PRESENTATION_SLIDES[slideIndex] ?? PRESENTATION_SLIDES[0]!;

  const applyActiveSlide = useCallback((index: number) => {
    const slides = document.querySelectorAll<HTMLElement>("[data-slide]");
    const targetDef = PRESENTATION_SLIDES[index];
    if (!targetDef) return;

    slides.forEach((el) => {
      if (el.getAttribute("data-slide") === targetDef.id) {
        el.setAttribute("data-slide-active", "true");
      } else {
        el.removeAttribute("data-slide-active");
      }
    });

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    // Notify module players to autoplay when their slide opens
    window.dispatchEvent(
      new CustomEvent("dector:slide-enter", {
        detail: { slideId: targetDef.id },
      })
    );
  }, []);

  const enterPresentation = useCallback(() => {
    setActive(true);
    setShowHelp(false);
    document.documentElement.classList.add("presentation-mode");
    document.documentElement.requestFullscreen?.().catch(() => {
      // Fullscreen may be declined in embedded or automated contexts
    });
  }, []);

  const exitPresentation = useCallback(() => {
    setActive(false);
    setShowHelp(false);
    document.documentElement.classList.remove("presentation-mode");
    const slides = document.querySelectorAll<HTMLElement>("[data-slide]");
    slides.forEach((el) => el.removeAttribute("data-slide-active"));

    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }

    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const goNext = useCallback(() => {
    setSlideIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setSlideIndex((prev) => Math.max(0, prev - 1));
  }, []);

  // Sync active slide attribute whenever slideIndex or active changes
  useEffect(() => {
    if (!active) return;
    applyActiveSlide(slideIndex);
  }, [active, slideIndex, applyActiveSlide]);

  // Listen for custom toggle button event from TopBar
  useEffect(() => {
    const onToggle = () => {
      setActive((prev) => {
        if (prev) {
          exitPresentation();
          return false;
        }
        enterPresentation();
        return true;
      });
    };
    window.addEventListener("dector:toggle-presentation", onToggle);
    return () =>
      window.removeEventListener("dector:toggle-presentation", onToggle);
  }, [enterPresentation, exitPresentation]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (isTyping) return;

      if (!active) {
        if (
          (event.key === "p" || event.key === "P") &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.altKey
        ) {
          event.preventDefault();
          enterPresentation();
        }
        return;
      }

      // Active Presentation Mode shortcuts
      if (event.key === "Escape") {
        event.preventDefault();
        if (showHelp) {
          setShowHelp(false);
        } else {
          exitPresentation();
        }
        return;
      }

      if (event.key === "?") {
        event.preventDefault();
        setShowHelp((prev) => !prev);
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") {
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        goPrev();
        return;
      }

      const jumpIdx = MODULE_KEY_TO_INDEX[event.key];
      if (jumpIdx !== undefined) {
        event.preventDefault();
        setSlideIndex(jumpIdx);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, showHelp, enterPresentation, exitPresentation, goNext, goPrev]);

  // Touch swipe navigation when active
  useEffect(() => {
    if (!active) return;

    const onTouchStart = (e: TouchEvent) => {
      touchStartXRef.current = e.touches[0]?.clientX ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartXRef.current === null) return;
      const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
      const delta = endX - touchStartXRef.current;
      touchStartXRef.current = null;
      if (Math.abs(delta) < 55) return;
      if (delta < 0) goNext();
      else goPrev();
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [active, goNext, goPrev]);

  if (!active) {
    return null;
  }

  const counterText = `${String(slideIndex + 1).padStart(2, "0")} / ${String(
    totalSlides
  ).padStart(2, "0")}`;
  const progressRatio = (slideIndex + 1) / totalSlides;

  return (
    <>
      {/* Slim top slide progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-[110] h-[2px] bg-[#1F1F1F]"
      >
        <div
          className="h-full origin-left bg-[#FF2D2D] transition-transform duration-300"
          style={{ transform: `scaleX(${progressRatio})` }}
        />
      </div>

      {/* Bottom Presentation Control HUD */}
      <div
        role="region"
        aria-label="Presentation mode controls"
        className="fixed right-4 bottom-4 left-4 z-[110] mx-auto flex max-w-2xl items-center justify-between gap-3 border border-[#1F1F1F] bg-black/92 px-4 py-2.5 font-mono text-[11px] backdrop-blur-md"
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="shrink-0 font-semibold tracking-[0.18em] text-white tabular-nums">
            {counterText}
          </span>
          <span className="hidden truncate text-[10px] uppercase tracking-[0.14em] text-[#A1A1A1] sm:inline">
            {currentSlide.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            disabled={slideIndex === 0}
            aria-label="Previous slide"
            className="h-7 border border-[#1F1F1F] bg-[#0A0A0A] px-2.5 text-white transition-colors hover:border-white disabled:opacity-35"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={slideIndex === totalSlides - 1}
            aria-label="Next slide"
            className="h-7 border border-[#1F1F1F] bg-[#0A0A0A] px-2.5 text-white transition-colors hover:border-white disabled:opacity-35"
          >
            →
          </button>
          <button
            type="button"
            onClick={() => setShowHelp((prev) => !prev)}
            aria-label="Toggle keyboard shortcuts"
            aria-expanded={showHelp}
            className="h-7 border border-[#1F1F1F] bg-[#0A0A0A] px-2.5 text-[#A1A1A1] transition-colors hover:border-white hover:text-white"
          >
            ?
          </button>
          <button
            type="button"
            onClick={exitPresentation}
            aria-label="Exit presentation mode"
            className="h-7 border border-[#FF2D2D]/70 bg-[#FF2D2D]/10 px-2.5 text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#FF2D2D]"
          >
            ESC
          </button>
        </div>
      </div>

      {/* Shortcuts Help Overlay (?) */}
      {showHelp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Presentation keyboard shortcuts"
          onClick={() => setShowHelp(false)}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md border border-[#1F1F1F] bg-[#0A0A0A] p-6 font-mono"
          >
            <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-3">
              <span className="text-xs uppercase tracking-[0.2em] text-white">
                PRESENTATION SHORTCUTS
              </span>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className="text-xs text-[#6B6B6B] hover:text-white"
              >
                CLOSE
              </button>
            </div>
            <dl className="mt-4 space-y-2.5 text-xs">
              {[
                ["→ / ↓ / Space", "Next slide"],
                ["← / ↑", "Previous slide"],
                ["1 – 5", "Jump directly to EDS, SHL, POLI, S-CAN, ANTI"],
                ["?", "Show / hide this shortcut sheet"],
                ["Esc", "Exit presentation mode"],
                ["Swipe", "Navigate slides on touch devices"],
              ].map(([key, desc]) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-4 border-b border-[#1F1F1F]/60 pb-2"
                >
                  <dt className="border border-[#1F1F1F] bg-black px-2 py-0.5 text-[10px] text-white">
                    {key}
                  </dt>
                  <dd className="text-right text-[11px] text-[#A1A1A1]">
                    {desc}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </>
  );
}
