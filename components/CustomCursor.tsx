"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, [data-cursor="interactive"]';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const shouldEnable = finePointer.matches && !reducedMotion.matches;
    if (!shouldEnable) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let rafId = 0;

    const animate = () => {
      const ease = 0.22;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const onMouseMove = (event: MouseEvent) => {
      targetPos.current.x = event.clientX;
      targetPos.current.y = event.clientY;
      setVisible(true);

      const target = event.target as HTMLElement | null;
      setInteractive(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const onMouseDown = () => {
      setPressed(true);
    };

    const onMouseUp = () => {
      setPressed(false);
    };

    rafId = window.requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[120] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Expanding outer ring over interactive elements */}
      <div
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/85"
        style={{
          transform: `scale(${interactive ? (pressed ? 0.88 : 1) : 0.2})`,
          opacity: interactive ? 1 : 0,
          transition:
            "transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      {/* Core white dot */}
      <div
        className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{
          transform: `translate(-50%, -50%) scale(${interactive ? 0.55 : pressed ? 0.75 : 1})`,
          transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}
