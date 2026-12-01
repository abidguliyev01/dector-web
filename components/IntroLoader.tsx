"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONTENT } from "@/data/content";

const SESSION_KEY = "dector_zodiac_intro_seen";
const COUNT_DURATION_MS = 1050;
const SPLIT_DURATION_MS = 540;
const DECTOR_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type LoaderPhase = "playing" | "splitting" | "done";

export function IntroLoader() {
  const [phase, setPhase] = useState<LoaderPhase>("playing");
  const [count, setCount] = useState<number>(0);
  const splitTimeoutRef = useRef<number | null>(null);
  const doneTimeoutRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasTriggeredSplitRef = useRef(false);

  const triggerSplit = useCallback(() => {
    if (hasTriggeredSplitRef.current) return;
    hasTriggeredSplitRef.current = true;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (splitTimeoutRef.current !== null) {
      window.clearTimeout(splitTimeoutRef.current);
      splitTimeoutRef.current = null;
    }

    setCount(100);
    setPhase("splitting");

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in private browsing contexts
    }

    doneTimeoutRef.current = window.setTimeout(() => {
      setPhase("done");
    }, SPLIT_DURATION_MS);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const params = new URLSearchParams(window.location.search);
    const forceReplay = params.get("intro") === "1";

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || (alreadySeen && !forceReplay)) {
      setPhase("done");
      return;
    }

    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(elapsed / COUNT_DURATION_MS, 1);
      // Smooth ease-out cubic progression 000 -> 100
      const eased = 1 - Math.pow(1 - rawProgress, 3);
      setCount(Math.round(eased * 100));

      if (rawProgress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        splitTimeoutRef.current = window.setTimeout(() => {
          triggerSplit();
        }, 90);
      }
    };

    rafRef.current = window.requestAnimationFrame(step);

    const onKeyDown = () => {
      triggerSplit();
    };

    window.addEventListener("keydown", onKeyDown, { once: true });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (splitTimeoutRef.current !== null) {
        window.clearTimeout(splitTimeoutRef.current);
      }
      if (doneTimeoutRef.current !== null) {
        window.clearTimeout(doneTimeoutRef.current);
      }
    };
  }, [triggerSplit]);

  if (phase === "done") {
    return null;
  }

  const isSplitting = phase === "splitting";
  const formattedCount = String(count).padStart(3, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="DECTOR ZODIAC 4.0 initialization"
      onClick={triggerSplit}
      className="fixed inset-0 z-[100] select-none overflow-hidden"
    >
      {/* Top split curtain */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-100%" : "0%" }}
        transition={{ duration: SPLIT_DURATION_MS / 1000, ease: DECTOR_EASE }}
        className="absolute top-0 right-0 left-0 h-1/2 border-b border-[#1F1F1F] bg-black will-change-transform"
      />

      {/* Bottom split curtain */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "100%" : "0%" }}
        transition={{ duration: SPLIT_DURATION_MS / 1000, ease: DECTOR_EASE }}
        className="absolute right-0 bottom-0 left-0 h-1/2 border-t border-[#1F1F1F] bg-black will-change-transform"
      />

      {/* Centered icon draw-in + counter + ZODIAC 4.0 */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{
          opacity: isSplitting ? 0 : 1,
          scale: isSplitting ? 0.96 : 1,
        }}
        transition={{ duration: 0.28, ease: DECTOR_EASE }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        {/* Subtle corner reticle frame */}
        <div className="relative flex flex-col items-center px-12 py-10">
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-3 w-3 border-t border-l border-[#1F1F1F]"
          />
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 h-3 w-3 border-t border-r border-[#1F1F1F]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#1F1F1F]"
          />
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-0 h-3 w-3 border-r border-b border-[#1F1F1F]"
          />

          {/* Self-drawing white chevron SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 50 54"
            width={66}
            height={72}
            fill="none"
            role="img"
            aria-label="DECTOR"
            className="mb-8 overflow-visible"
          >
            {/* Stroke draw-in layer */}
            <motion.path
              d="M6 0H25L50 37H31L6 0Z"
              stroke="#FFFFFF"
              strokeWidth="1.25"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 0.65, ease: DECTOR_EASE }}
            />
            <motion.path
              d="M12 36H31L19 54H0L12 36Z"
              stroke="#FFFFFF"
              strokeWidth="1.25"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 0.55, delay: 0.22, ease: DECTOR_EASE }}
            />

            {/* Crisp fill reveal */}
            <motion.path
              d="M6 0H25L50 37H31L6 0Z"
              fill="#FFFFFF"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.5, ease: DECTOR_EASE }}
            />
            <motion.path
              d="M12 36H31L19 54H0L12 36Z"
              fill="#FFFFFF"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.62, ease: DECTOR_EASE }}
            />
          </svg>

          {/* Mono counter 000 -> 100 */}
          <div className="font-mono text-2xl tracking-[0.24em] text-white tabular-nums sm:text-3xl">
            {formattedCount}
          </div>

          {/* Hairline progress bar */}
          <div
            aria-hidden="true"
            className="mt-4 h-px w-36 overflow-hidden bg-[#1F1F1F]"
          >
            <div
              className="h-full w-full origin-left bg-white will-change-transform"
              style={{ transform: `scaleX(${count / 100})` }}
            />
          </div>

          {/* ZODIAC 4.0 label */}
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.34em] text-[#A1A1A1]">
            {SITE_CONTENT.loader.label}
          </p>
        </div>

        {/* Skip hint */}
        <p className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B6B6B]">
          {SITE_CONTENT.loader.skipHint}
        </p>
      </motion.div>
    </div>
  );
}
