"use client";

import { useEffect, useRef } from "react";
import { SITE_CONTENT } from "@/data/content";

interface DetectionBox {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  label: string;
  phase: number;
  speed: number;
  isFlagged: boolean;
}

const LABELS = SITE_CONTENT.hero.canvasLabels;

function createBoxes(width: number, height: number): DetectionBox[] {
  const presets: Array<{
    rx: number;
    ry: number;
    w: number;
    h: number;
    vx: number;
    vy: number;
    phase: number;
    isFlagged: boolean;
  }> = [
    { rx: 0.05, ry: 0.17, w: 162, h: 106, vx: 0.06, vy: 0.05, phase: 0.4, isFlagged: true },
    { rx: 0.78, ry: 0.16, w: 180, h: 118, vx: -0.06, vy: 0.04, phase: 2.1, isFlagged: false },
    { rx: 0.07, ry: 0.68, w: 152, h: 94, vx: 0.05, vy: -0.05, phase: 3.7, isFlagged: false },
    { rx: 0.79, ry: 0.67, w: 176, h: 112, vx: -0.06, vy: -0.05, phase: 5.0, isFlagged: true },
  ];

  return presets.map((p, index) => ({
    x: p.rx * width,
    y: p.ry * height,
    w: p.w,
    h: p.h,
    vx: p.vx,
    vy: p.vy,
    label: LABELS[index % LABELS.length] ?? "anomaly 0.91",
    phase: p.phase,
    speed: 0.00045 + (index % 3) * 0.00012,
    isFlagged: p.isFlagged,
  }));
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let boxes = createBoxes(width, height);
    let labelCursor = boxes.length;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      boxes = createBoxes(width, height);
    };

    resize();

    // Subtle cursor parallax state
    const targetParallax = { x: 0, y: 0 };
    const currentParallax = { x: 0, y: 0 };

    const onMouseMove = (event: MouseEvent) => {
      if (!finePointer || prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      targetParallax.x = -nx * 10;
      targetParallax.y = -ny * 8;
    };

    const drawFrame = (timestamp: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Faint hairline architectural grid
      const gridSize = width < 640 ? 64 : 88;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        const px = Math.floor(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        const py = Math.floor(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // 2. Drifting detection bounding boxes with mono labels
      ctx.font = '10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = "bottom";

      for (const box of boxes) {
        if (animate) {
          box.x += box.vx;
          box.y += box.vy;

          // Gentle wrap within outer viewport margin
          if (box.x < -box.w - 40) box.x = width + 20;
          if (box.x > width + 40) box.x = -box.w - 20;
          if (box.y < 60) box.vy = Math.abs(box.vy);
          if (box.y > height - box.h - 60) box.vy = -Math.abs(box.vy);
        }

        const wave = animate
          ? (Math.sin(timestamp * box.speed + box.phase) + 1) * 0.5
          : 0.65;

        // Cycle label softly when box fades near zero
        if (animate && wave < 0.015) {
          box.label = LABELS[labelCursor % LABELS.length] ?? "anomaly 0.91";
          labelCursor += 1;
        }

        const alpha = 0.04 + wave * 0.19;
        const bx = Math.round(box.x) + 0.5;
        const by = Math.round(box.y) + 0.5;
        const bw = box.w;
        const bh = box.h;
        const corner = 10;

        // Faint box perimeter
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.42})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, bw, bh);

        // Crisp corner brackets
        ctx.strokeStyle = box.isFlagged
          ? `rgba(255, 45, 45, ${alpha * 1.15})`
          : `rgba(255, 255, 255, ${alpha * 1.1})`;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(bx, by + corner);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx + corner, by);
        // Top-right
        ctx.moveTo(bx + bw - corner, by);
        ctx.lineTo(bx + bw, by);
        ctx.lineTo(bx + bw, by + corner);
        // Bottom-left
        ctx.moveTo(bx, by + bh - corner);
        ctx.lineTo(bx, by + bh);
        ctx.lineTo(bx + corner, by + bh);
        // Bottom-right
        ctx.moveTo(bx + bw - corner, by + bh);
        ctx.lineTo(bx + bw, by + bh);
        ctx.lineTo(bx + bw, by + bh - corner);
        ctx.stroke();

        // Subtle center reticle crosshair
        const cx = bx + bw / 2;
        const cy = by + bh / 2;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.35})`;
        ctx.beginPath();
        ctx.moveTo(cx - 4, cy);
        ctx.lineTo(cx + 4, cy);
        ctx.moveTo(cx, cy - 4);
        ctx.lineTo(cx, cy + 4);
        ctx.stroke();

        // Small mono tag above box
        const labelX = bx + (box.isFlagged ? 9 : 0);
        if (box.isFlagged) {
          ctx.fillStyle = `rgba(255, 45, 45, ${alpha * 1.6})`;
          ctx.beginPath();
          ctx.arc(bx + 3, by - 9, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 1.35})`;
        ctx.fillText(box.label.toUpperCase(), labelX, by - 5);
      }

      // Smooth cursor parallax transform on wrapper
      if (animate && wrapperRef.current) {
        currentParallax.x += (targetParallax.x - currentParallax.x) * 0.06;
        currentParallax.y += (targetParallax.y - currentParallax.y) * 0.06;
        wrapperRef.current.style.transform = `translate3d(${currentParallax.x.toFixed(2)}px, ${currentParallax.y.toFixed(2)}px, 0)`;
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0, false);
      window.addEventListener("resize", resize);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    let rafId = 0;
    let isHidden = document.hidden;

    const loop = (now: number) => {
      if (!isHidden) {
        drawFrame(now, true);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
    };

    rafId = window.requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-4 overflow-hidden will-change-transform"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Subtle radial vignette so center typography always has maximum contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.28) 54%, rgba(0,0,0,0.82) 100%)",
        }}
      />
    </div>
  );
}
