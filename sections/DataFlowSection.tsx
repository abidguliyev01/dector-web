"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FlowStage {
  readonly code: string;
  readonly label: string;
  readonly caption: string;
}

const STAGES: readonly FlowStage[] = [
  {
    code: "01",
    label: "RAW INPUTS",
    caption: "Camera frames, document scans, and transaction rows stream in as raw telemetry.",
  },
  {
    code: "02",
    label: "DECTOR CORE",
    caption: "Signals converge into the central ZODIAC 4.0 correlation core.",
  },
  {
    code: "03",
    label: "SHARED AI RINGS",
    caption: "AI, Computer Vision, Data Analysis, Anomaly Detection, and Security Intelligence filter noise.",
  },
  {
    code: "04",
    label: "HUMAN VERIFICATION",
    caption: "Structured alerts and reports route to the final red Human Verification gate.",
  },
];

interface InputParticle {
  side: -1 | 1;
  yOffset: number;
  speed: number;
  phase: number;
  tag: string;
}

const INPUT_TAGS = ["CAM_FRAME", "DOC_SCAN", "TXN_ROW"] as const;

export function DataFlowSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef<number>(0);
  const [activeStage, setActiveStage] = useState<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const canvas = canvasRef.current;
    if (!section || !pinEl || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    const particleCount = isMobile ? 28 : 56;
    const particles: InputParticle[] = Array.from(
      { length: particleCount },
      (_, i) => ({
        side: i % 2 === 0 ? -1 : 1,
        yOffset: ((i * 37) % 100) / 100 - 0.5,
        speed: 0.7 + ((i * 19) % 10) * 0.05,
        phase: (i / particleCount) * Math.PI * 2,
        tag: INPUT_TAGS[i % INPUT_TAGS.length] ?? "CAM_FRAME",
      })
    );

    let width = 1000;
    let height = 520;
    let isVisible = false;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(260, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawChevronCore = (cx: number, cy: number, scale: number, alpha: number) => {
      ctx.save();
      ctx.translate(cx - 25 * scale, cy - 27 * scale);
      ctx.scale(scale, scale);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(25, 0);
      ctx.lineTo(50, 37);
      ctx.lineTo(31, 37);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(12, 36);
      ctx.lineTo(31, 36);
      ctx.lineTo(19, 54);
      ctx.lineTo(0, 54);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const isPresentation = document.documentElement.classList.contains(
        "presentation-mode"
      );
      const p = prefersReducedMotion || isPresentation ? 0.92 : progressRef.current;

      const cx = width / 2;
      const cy = height / 2;

      // 1. Subtle background grid
      ctx.strokeStyle = "rgba(31, 31, 31, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.stroke();

      // 2. Stage 1 & 2: Raw input particles flying from sides into central core
      const mergeFactor = Math.min(1, Math.max(0, (p - 0.08) / 0.45));
      const disperseOut = Math.min(1, Math.max(0, (p - 0.65) / 0.25));

      ctx.font = '9px "JetBrains Mono", ui-monospace, monospace';
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i]!;
        const startX = pt.side < 0 ? 24 : width - 24;
        const startY = cy + pt.yOffset * (height * 0.72);
        const wobble = Math.sin(now * 0.002 + pt.phase) * (1 - mergeFactor) * 14;
        const x = startX + (cx - startX) * mergeFactor;
        const y = startY + (cy - startY) * mergeFactor + wobble;
        const alpha = (1 - disperseOut * 0.75) * 0.85;

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);

        // Micro-labels on select leading particles in Stage 1
        if (i < 6 && mergeFactor < 0.75) {
          ctx.fillStyle = `rgba(161, 161, 161, ${((1 - mergeFactor) * 0.8).toFixed(3)})`;
          ctx.fillText(pt.tag, x + (pt.side < 0 ? 8 : -58), y + 3);
        }
      }

      // 3. Stage 3: Shared AI Infrastructure concentric rotating rings
      const ringReveal = Math.min(1, Math.max(0, (p - 0.38) / 0.3));
      if (ringReveal > 0.02) {
        const ringRadii = isMobile ? [46, 74, 102] : [64, 104, 144];
        const ringLabels = ["AI / CV", "DATA / ANOMALY", "SHARED AI INFRASTRUCTURE"];
        ringRadii.forEach((r, idx) => {
          const scaledR = r * (0.65 + ringReveal * 0.35);
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((idx % 2 === 0 ? 1 : -1) * now * 0.00025 * (idx + 1));
          ctx.strokeStyle = `rgba(255, 255, 255, ${(ringReveal * (0.35 - idx * 0.07)).toFixed(3)})`;
          ctx.setLineDash([6, 6]);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(0, 0, scaledR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          if (!isMobile || idx === 2) {
            ctx.fillStyle = `rgba(138, 138, 138, ${(ringReveal * 0.85).toFixed(3)})`;
            ctx.textAlign = "center";
            ctx.fillText(ringLabels[idx] ?? "", cx, cy - scaledR - 6);
            ctx.textAlign = "left";
          }
        });
      }

      // 4. Central Dector Core Chevron
      const coreScale = (isMobile ? 0.65 : 0.9) * (0.85 + Math.min(1, p * 2) * 0.15);
      drawChevronCore(cx, cy, coreScale, 0.35 + Math.min(1, p * 1.8) * 0.65);

      // 5. Stage 4: Structured outputs (Alerts, Reports, Red Human Verification node)
      const outReveal = Math.min(1, Math.max(0, (p - 0.72) / 0.24));
      if (outReveal > 0.02) {
        const outputs = [
          { label: "ALERTS", x: cx - (isMobile ? 96 : 210), y: height - 48, isRed: false },
          { label: "REPORTS", x: cx + (isMobile ? 96 : 210), y: height - 48, isRed: false },
          { label: "HUMAN VERIFICATION", x: cx, y: height - 42, isRed: true },
        ];

        for (const out of outputs) {
          // Connector beam from core
          ctx.save();
          ctx.strokeStyle = out.isRed
            ? `rgba(255, 45, 45, ${(outReveal * 0.9).toFixed(3)})`
            : `rgba(255, 255, 255, ${(outReveal * 0.38).toFixed(3)})`;
          ctx.lineWidth = out.isRed ? 1.5 : 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(cx, cy + 28);
          ctx.lineTo(out.x, out.y - 18);
          ctx.stroke();
          ctx.restore();

          // Output pill box
          const boxW = out.isRed ? (isMobile ? 148 : 178) : isMobile ? 76 : 104;
          const boxH = 30;
          ctx.save();
          ctx.fillStyle = out.isRed
            ? `rgba(255, 45, 45, ${(outReveal * 0.16).toFixed(3)})`
            : `rgba(10, 10, 10, ${(outReveal * 0.95).toFixed(3)})`;
          ctx.strokeStyle = out.isRed
            ? `rgba(255, 45, 45, ${outReveal.toFixed(3)})`
            : `rgba(255, 255, 255, ${(outReveal * 0.45).toFixed(3)})`;
          ctx.lineWidth = out.isRed ? 1.4 : 1;
          ctx.fillRect(out.x - boxW / 2, out.y - boxH / 2, boxW, boxH);
          ctx.strokeRect(out.x - boxW / 2, out.y - boxH / 2, boxW, boxH);

          ctx.fillStyle = `rgba(255, 255, 255, ${outReveal.toFixed(3)})`;
          ctx.font = `${out.isRed ? "600" : "500"} ${isMobile ? 8.5 : 10}px "JetBrains Mono", ui-monospace, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(out.label, out.x, out.y);
          ctx.restore();
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) resize();
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    let gsCtx: gsap.Context | null = null;
    if (!prefersReducedMotion) {
      gsCtx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=180%",
          pin: pinEl,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const stageIdx = Math.min(3, Math.floor(self.progress * 4));
            setActiveStage(stageIdx);
          },
        });
      }, sectionRef);
    } else {
      progressRef.current = 0.92;
      setActiveStage(3);
    }

    const loop = (now: number) => {
      if (isVisible && !document.hidden) {
        renderFrame(now);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    resize();
    rafId = window.requestAnimationFrame(loop);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
      gsCtx?.revert();
    };
  }, []);

  const currentStage = STAGES[activeStage] ?? STAGES[0]!;

  return (
    <section
      ref={sectionRef}
      id="data-flow"
      aria-label="ZODIAC 4.0 Data Flow Pipeline"
      className="relative border-t border-[#1F1F1F] bg-black"
    >
      <div
        ref={pinRef}
        className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1F1F] pb-4 font-mono text-[10.5px] uppercase tracking-[0.2em]">
          <span className="text-[#8A8A8A]">04 // SIGNAL PROCESSING PIPELINE</span>
          <span className="border border-[#1F1F1F] bg-[#0A0A0A] px-2.5 py-0.5 text-[9.5px] text-[#8A8A8A]">
            Illustrative simulation
          </span>
        </div>

        {/* Full-Width Interactive Particle Canvas */}
        <div className="relative my-6 flex-1 overflow-hidden border border-[#1F1F1F] bg-[#0A0A0A]/40">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Scroll-driven particle visualization showing raw inputs converging into DECTOR core, passing through Shared AI Infrastructure rings, and outputting to Human Verification"
            className="h-full min-h-[340px] w-full sm:min-h-[420px]"
          />
        </div>

        {/* Stage Caption & 4-Step Indicator */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#1F1F1F] pt-5 lg:grid-cols-12 lg:items-center">
          <div className="font-mono lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#FF2D2D]">
              STAGE {currentStage.code} // {currentStage.label}
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-white sm:text-sm">
              {currentStage.caption}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-7">
            {STAGES.map((st, idx) => {
              const isCurrent = idx === activeStage;
              return (
                <div
                  key={st.code}
                  className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    isCurrent
                      ? idx === 3
                        ? "border-[#FF2D2D] bg-[#FF2D2D]/10 text-white"
                        : "border-white bg-[#0A0A0A] text-white"
                      : "border-[#1F1F1F] bg-black text-[#8A8A8A]"
                  }`}
                >
                  <span className="mr-1.5 text-[#8A8A8A]">{st.code}</span>
                  <span>{st.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
