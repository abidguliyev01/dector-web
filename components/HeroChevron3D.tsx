"use client";

import { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface FloatingLabel {
  text: string;
  angle: number;
  radius: number;
  litAt: number;
}

// Exact Dector chevron 2D vertices centered around (0, 0) from 50x54 viewBox
const UPPER_POLY_2D: ReadonlyArray<[number, number]> = [
  [-19, -27],
  [0, -27],
  [25, 10],
  [6, 10],
];

const LOWER_POLY_2D: ReadonlyArray<[number, number]> = [
  [-13, 9],
  [6, 9],
  [-6, 27],
  [-25, 27],
];

function buildExtrudedGeometry(depth: number, isMobile: boolean) {
  const halfZ = depth / 2;
  const vertices: Vec3[] = [];
  const edges: Array<[number, number]> = [];
  const particles: Array<{ base: Vec3; scatter: Vec3; size: number }> = [];

  const addPolygon = (poly: ReadonlyArray<[number, number]>) => {
    const startIdx = vertices.length;
    const n = poly.length;

    // Front face
    for (const [x, y] of poly) {
      vertices.push({ x, y, z: halfZ });
    }
    // Back face
    for (const [x, y] of poly) {
      vertices.push({ x, y, z: -halfZ });
    }

    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      // Front edge
      edges.push([startIdx + i, startIdx + next]);
      // Back edge
      edges.push([startIdx + n + i, startIdx + n + next]);
      // Depth connecting edge
      edges.push([startIdx + i, startIdx + n + i]);
    }

    // Sample particles along edges
    const stepsPerEdge = isMobile ? 4 : 8;
    for (const [aIdx, bIdx] of edges.slice(-(n * 3))) {
      const a = vertices[aIdx]!;
      const b = vertices[bIdx]!;
      for (let s = 0; s <= stepsPerEdge; s++) {
        const t = s / stepsPerEdge;
        const bx = a.x + (b.x - a.x) * t;
        const by = a.y + (b.y - a.y) * t;
        const bz = a.z + (b.z - a.z) * t;
        const angle = Math.atan2(by, bx) + (Math.random() - 0.5) * 0.6;
        const dist = 60 + Math.random() * 140;
        particles.push({
          base: { x: bx, y: by, z: bz },
          scatter: {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist + 40,
            z: (Math.random() - 0.5) * 120,
          },
          size: 0.9 + Math.random() * 0.9,
        });
      }
    }
  };

  addPolygon(UPPER_POLY_2D);
  addPolygon(LOWER_POLY_2D);

  return { vertices, edges, particles };
}

function rotate3D(p: Vec3, rotY: number, rotX: number): Vec3 {
  // Rotate around Y
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate around X
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function HeroChevron3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const isMobile = window.innerWidth < 768;

    const { vertices, edges, particles } = buildExtrudedGeometry(14, isMobile);

    const floatingLabels: FloatingLabel[] = [
      { text: "anomaly 0.91", angle: -0.42, radius: isMobile ? 96 : 138, litAt: -9999 },
      { text: "doc mismatch", angle: 2.68, radius: isMobile ? 98 : 144, litAt: -9999 },
      { text: "txn flagged", angle: 0.56, radius: isMobile ? 96 : 140, litAt: -9999 },
    ];

    let width = 360;
    let height = 190;
    let isVisible = true;
    let rafId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(260, Math.round(rect.width));
      height = Math.max(150, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const targetCursor = { x: 0, y: 0 };
    const currentCursor = { x: 0, y: 0 };
    let scrollDissolve = 0;

    const onMouseMove = (e: MouseEvent) => {
      if (!finePointer || prefersReducedMotion) return;
      targetCursor.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetCursor.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollDissolve = Math.min(1, Math.max(0, window.scrollY / (vh * 0.85)));
    };

    const project = (p: Vec3, scale: number, cx: number, cy: number) => {
      const fov = 260;
      const zOffset = 155;
      const factor = fov / (fov + zOffset - p.z);
      return {
        x: cx + p.x * scale * factor,
        y: cy + p.y * scale * factor,
        factor,
      };
    };

    const SCAN_PERIOD_MS = 3800;

    const renderFrame = (now: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = isMobile ? 1.55 : 1.85;

      if (animate) {
        currentCursor.x += (targetCursor.x - currentCursor.x) * 0.06;
        currentCursor.y += (targetCursor.y - currentCursor.y) * 0.06;
      }

      const dissolve = animate ? scrollDissolve : 0;
      const baseAlpha = Math.max(0, 1 - dissolve * 1.15);
      if (baseAlpha <= 0.01) return;

      const rotY = animate
        ? Math.sin(now * 0.00055) * 0.52 + currentCursor.x * 0.38
        : 0.32;
      const rotX = animate
        ? Math.cos(now * 0.00042) * 0.16 - currentCursor.y * 0.24
        : -0.14;

      // 1. Periodic thin red scan ring sweeping outward
      const scanPhase = animate ? (now % SCAN_PERIOD_MS) / SCAN_PERIOD_MS : 0.45;
      const maxRingR = Math.min(width * 0.46, isMobile ? 130 : 185);
      const ringR = scanPhase * maxRingR;
      const ringAlpha =
        scanPhase < 0.78
          ? Math.sin((scanPhase / 0.78) * Math.PI) * 0.75 * baseAlpha
          : 0;

      if (ringAlpha > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 45, 45, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, ringR, ringR * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Wireframe edges (fade slightly faster on scroll dissolve)
      const wireAlpha = Math.max(0, 1 - dissolve * 1.45) * 0.85;
      if (wireAlpha > 0.02) {
        const projectedVerts = vertices.map((v) =>
          project(rotate3D(v, rotY, rotX), scale, cx, cy)
        );
        ctx.strokeStyle = `rgba(255, 255, 255, ${wireAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const [aIdx, bIdx] of edges) {
          const a = projectedVerts[aIdx]!;
          const b = projectedVerts[bIdx]!;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        ctx.stroke();
      }

      // 3. Particles along wireframe (dissolve outward on scroll)
      const easeDissolve = dissolve * dissolve;
      for (const pt of particles) {
        const mixed: Vec3 = {
          x: pt.base.x + pt.scatter.x * easeDissolve,
          y: pt.base.y + pt.scatter.y * easeDissolve,
          z: pt.base.z + pt.scatter.z * easeDissolve,
        };
        const proj = project(rotate3D(mixed, rotY, rotX), scale, cx, cy);
        const depthAlpha = Math.min(1, Math.max(0.25, (proj.factor - 0.5) * 1.8));
        ctx.fillStyle = `rgba(255, 255, 255, ${(depthAlpha * baseAlpha * 0.9).toFixed(3)})`;
        ctx.fillRect(proj.x - pt.size * 0.5, proj.y - pt.size * 0.5, pt.size, pt.size);
      }

      // 4. Floating detection labels triggered when red scan ring sweeps past them
      ctx.font = '10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = "middle";

      for (const lbl of floatingLabels) {
        const lx = cx + Math.cos(lbl.angle) * lbl.radius;
        const ly = cy + Math.sin(lbl.angle) * (lbl.radius * 0.46);

        if (animate && Math.abs(ringR - lbl.radius) < 12 && ringAlpha > 0.1) {
          lbl.litAt = now;
        }

        const sinceLit = animate ? now - lbl.litAt : 400;
        const litStrength =
          sinceLit >= 0 && sinceLit < 2200
            ? Math.max(0, 1 - sinceLit / 2200)
            : 0;
        const alpha = (0.18 + litStrength * 0.72) * baseAlpha;

        // Small detection dot (red when freshly scanned, muted white otherwise)
        ctx.fillStyle =
          litStrength > 0.25
            ? `rgba(255, 45, 45, ${(litStrength * baseAlpha).toFixed(3)})`
            : `rgba(161, 161, 161, ${(alpha * 0.6).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(lx - 7, ly, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillText(lbl.text.toUpperCase(), lx, ly);
      }
    };

    if (prefersReducedMotion) {
      renderFrame(0, false);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let isHidden = document.hidden;
    const onVisibility = () => {
      isHidden = document.hidden;
    };

    const loop = (now: number) => {
      if (isVisible && !isHidden) {
        renderFrame(now, true);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mb-3 h-[165px] w-full max-w-[440px] sm:h-[195px] sm:max-w-[520px]"
      role="img"
      aria-label="3D wireframe DECTOR chevron emitting periodic detection scan rings"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
