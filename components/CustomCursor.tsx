"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const emptySubscribe = () => () => {};

function useFinePointerMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches,
    () => false
  );
}

export default function CustomCursor() {
  const mounted = useFinePointerMounted();
  const [cursorType, setCursorType] = useState<"default" | "pointer" | "input">("default");
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth, jitter-free spring physics for the outer trailing halo
  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!mounted) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInput = target.closest("input, textarea, select, [contenteditable='true']");
      const isInteractive = target.closest(
        "a, button, [role='button'], .card-hover, .tilt-card, .gold-link"
      );

      if (isInput) {
        setCursorType("input");
      } else if (isInteractive) {
        setCursorType("pointer");
      } else {
        setCursorType("default");
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mounted, mouseX, mouseY, isVisible]);

  if (!mounted) return null;

  return (
    <>
      {/* Hide native cursor on desktop fine pointer */}
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          body, a, button, [role="button"], label {
            cursor: none !important;
          }
          input, textarea, select {
            cursor: text !important;
          }
        }
      `}</style>

      {/* ── Outer Trailing Halo Ring (100% Crystal Clear, Zero Blur) ── */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 99999,
          opacity: isVisible && cursorType !== "input" ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      >
        <motion.div
          animate={{
            width:
              cursorType === "pointer"
                ? isClicking
                  ? 38
                  : 48
                : isClicking
                ? 22
                : 30,
            height:
              cursorType === "pointer"
                ? isClicking
                  ? 38
                  : 48
                : isClicking
                ? 22
                : 30,
            borderColor:
              cursorType === "pointer"
                ? "rgba(242, 183, 5, 0.8)"
                : isClicking
                ? "rgba(242, 183, 5, 0.9)"
                : "rgba(242, 183, 5, 0.4)",
            borderWidth: cursorType === "pointer" ? "1.5px" : "1px",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          style={{
            borderRadius: "50%",
            borderStyle: "solid",
            background: "transparent", // 100% transparent interior - never blurs text!
          }}
        />
      </motion.div>

      {/* ── Inner Core Dot (Instant Precision Follower) ──────────── */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 100000,
          opacity: isVisible && cursorType !== "input" ? 1 : 0,
          transition: "opacity 0.15s ease",
        }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.7 : cursorType === "pointer" ? 1.3 : 1,
            backgroundColor: cursorType === "pointer" ? "#F2B705" : "#D99A00",
            boxShadow:
              cursorType === "pointer"
                ? "0 0 10px rgba(242, 183, 5, 0.75)"
                : "0 0 6px rgba(242, 183, 5, 0.45)",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
          }}
        />
      </motion.div>
    </>
  );
}
