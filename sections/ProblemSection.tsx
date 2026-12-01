"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  const { problem } = SITE_CONTENT;
  const leadWords = problem.leadText.split(" ");
  const highlightWords = problem.highlightPhrase.split(" ");

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const pinEl = pinRef.current;
    if (!sectionEl || !pinEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-problem-word]");
      const statements = gsap.utils.toArray<HTMLElement>(
        "[data-problem-statement]"
      );

      gsap.set(words, { opacity: 0.16 });
      gsap.set(statements, { opacity: 0, y: 18 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "+=135%",
          pin: pinEl,
          scrub: 0.55,
          anticipatePin: 1,
        },
      });

      tl.to(words, {
        opacity: 1,
        stagger: 0.08,
        duration: 0.4,
        ease: "none",
      }).to(
        statements,
        {
          opacity: 1,
          y: 0,
          stagger: 0.25,
          duration: 0.55,
          ease: "power2.out",
        },
        "+=0.15"
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      aria-label="The Problem with Manual Security"
      className="relative border-t border-[#1F1F1F] bg-black"
    >
      <div
        ref={pinRef}
        className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
      >
        {/* Top mono section tag */}
        <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B6B]">
          <span>{problem.eyebrow}</span>
          <span>HUMAN CAPACITY LIMIT</span>
        </div>

        {/* Typographic-only scroll-revealed statement */}
        <div className="my-auto py-12 lg:py-16">
          <h2 className="max-w-5xl text-[clamp(1.85rem,4.6vw,4rem)] leading-[1.12] font-medium tracking-[-0.03em] text-white">
            {leadWords.map((word, index) => (
              <span
                key={`lead-${index}`}
                data-problem-word=""
                className="mr-[0.26em] inline-block will-change-[opacity]"
              >
                {word}
              </span>
            ))}
            <span className="inline-block text-[#FF2D2D]">
              {highlightWords.map((word, index) => (
                <span
                  key={`highlight-${index}`}
                  data-problem-word=""
                  className="mr-[0.26em] inline-block will-change-[opacity]"
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>
        </div>

        {/* Three short mono statements (editable in /data/content.ts) */}
        <div className="grid grid-cols-1 gap-px border border-[#1F1F1F] bg-[#1F1F1F] md:grid-cols-3">
          {problem.statements.map((item) => (
            <div
              key={item.id}
              data-problem-statement=""
              className="flex flex-col justify-between bg-black p-6 will-change-transform lg:p-7"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B]">
                <span>{item.code}</span>
                <span className="text-[#A1A1A1]">{item.category}</span>
              </div>
              <p className="mt-4 font-mono text-xs leading-relaxed text-[#A1A1A1] sm:text-[13px]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
