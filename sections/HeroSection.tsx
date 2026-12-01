"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HeroChevron3D } from "@/components/HeroChevron3D";
import { HeroCanvas } from "@/components/HeroCanvas";
import { SITE_CONTENT } from "@/data/content";

const DECTOR_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function formatUtcTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(
    date.getUTCDate()
  )} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(
    date.getUTCSeconds()
  )} GMT`;
}

export function HeroSection() {
  const [timestamp, setTimestamp] = useState<string>("---- -- -- --:--:-- GMT");

  useEffect(() => {
    setTimestamp(formatUtcTimestamp(new Date()));
    const intervalId = window.setInterval(() => {
      setTimestamp(formatUtcTimestamp(new Date()));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const { hero } = SITE_CONTENT;

  return (
    <section
      id="top"
      aria-label="DECTOR ZODIAC 4.0 Overview"
      className="relative -mt-16 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-black pt-16"
    >
      {/* Faint animated detection grid canvas */}
      <HeroCanvas />

      {/* Top HUD corners */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 pt-6 sm:px-6 lg:px-10">
        <div className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1A1] sm:text-[11px]">
          <span
            aria-hidden="true"
            className="animate-pulse-signal h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"
          />
          <span>{hero.hud.systemStatus}</span>
        </div>

        <time
          aria-live="off"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] tabular-nums sm:text-[11px]"
        >
          {timestamp}
        </time>
      </div>

      {/* Center hero composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6 lg:px-10">
        {/* 3D Wireframe + Particle Dector Chevron Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: DECTOR_EASE }}
          className="flex w-full justify-center"
        >
          <HeroChevron3D />
        </motion.div>

        {/* Mono eyebrow: DECTOR / ZODIAC 4.0 */}
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: DECTOR_EASE }}
            className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#A1A1A1]"
          >
            {hero.eyebrow}
          </motion.p>
        </div>

        {/* Display headline with staggered line-mask reveal and red draw-in underline on "sees" */}
        <h1 className="mt-5 max-w-4xl text-[clamp(2.35rem,6vw,4.9rem)] leading-[1.03] font-medium tracking-[-0.035em] text-white">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.78, delay: 0.24, ease: DECTOR_EASE }}
              className="inline-block"
            >
              {hero.headlinePrefix}{" "}
              <span className="relative inline-block">
                <span>{hero.headlineAccentWord}</span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, delay: 0.68, ease: DECTOR_EASE }}
                  className="absolute right-0 -bottom-1 left-0 h-[2px] origin-left bg-[#FF2D2D]"
                />
              </span>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.78, delay: 0.34, ease: DECTOR_EASE }}
              className="inline-block"
            >
              {hero.headlineSuffix}
            </motion.span>
          </span>
        </h1>

        {/* Sub-headline (max 2 lines) */}
        <div className="mt-6 max-w-2xl overflow-hidden">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.72, delay: 0.46, ease: DECTOR_EASE }}
            className="text-base leading-relaxed text-[#A1A1A1] sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>
        </div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.58, ease: DECTOR_EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={hero.primaryCta.href}
            className="inline-flex h-12 items-center justify-center bg-white px-7 font-mono text-xs font-medium uppercase tracking-[0.16em] text-black transition-colors duration-200 hover:bg-[#FF2D2D] hover:text-white"
          >
            {hero.primaryCta.label}
          </a>

          <a
            href={hero.secondaryCta.href}
            className="inline-flex h-12 items-center justify-center border border-[#1F1F1F] bg-black/70 px-7 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:border-white hover:bg-[#0A0A0A]"
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>
      </div>

      {/* Bottom HUD corners */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#1F1F1F]/70 px-4 py-5 sm:px-6 lg:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1A1] sm:text-[11px]">
          {hero.hud.modulesOnline}
        </span>

        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B] sm:text-[11px]">
          {hero.hud.simulationTag}
        </span>
      </div>
    </section>
  );
}
