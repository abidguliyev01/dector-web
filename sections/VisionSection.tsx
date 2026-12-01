"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function VisionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { vision } = SITE_CONTENT;
  const words = vision.body.split(" ");

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const wordEls = gsap.utils.toArray<HTMLElement>("[data-vision-word]");
      gsap.set(wordEls, { opacity: 0.18 });

      gsap.to(wordEls, {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 72%",
          end: "bottom 68%",
          scrub: 0.45,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vision"
      aria-label="DECTOR Vision"
      className="border-t border-[#1F1F1F] bg-black py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B6B6B]">
          {vision.eyebrow}
        </p>

        <h2 className="mt-5 max-w-4xl text-[clamp(2rem,5vw,4.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-white">
          {vision.statement}
        </h2>

        <p className="mt-10 max-w-4xl text-lg leading-[1.6] text-[#A1A1A1] sm:text-2xl sm:leading-[1.55]">
          {words.map((word, index) => (
            <span
              key={`v-${index}`}
              data-vision-word=""
              className="mr-[0.26em] inline-block will-change-[opacity]"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
