"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const AMBIENT_DOTS = [
  { x: "12%", y: "18%", size: 3, opacity: 0.35 },
  { x: "84%", y: "14%", size: 2, opacity: 0.25 },
  { x: "26%", y: "42%", size: 2.5, opacity: 0.3 },
  { x: "74%", y: "38%", size: 3.5, opacity: 0.32 },
  { x: "16%", y: "66%", size: 2, opacity: 0.28 },
  { x: "88%", y: "62%", size: 3, opacity: 0.36 },
  { x: "38%", y: "82%", size: 2.5, opacity: 0.24 },
  { x: "64%", y: "86%", size: 2, opacity: 0.3 },
  { x: "50%", y: "24%", size: 2, opacity: 0.22 },
  { x: "9%", y: "88%", size: 3, opacity: 0.26 },
];

/**
 * Lightweight scroll-reactive ambient background layer.
 * Uses GPU transforms only so scrolling stays smooth and minimal.
 */
export default function ScrollAmbientBackground() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  // Gentle scroll-linked motion
  const glowY = useTransform(smoothProgress, [0, 1], ["-10%", "35%"]);
  const ringOneY = useTransform(smoothProgress, [0, 1], ["0px", "-140px"]);
  const ringOneRotate = useTransform(smoothProgress, [0, 1], [0, 90]);
  const ringTwoY = useTransform(smoothProgress, [0, 1], ["40px", "-90px"]);
  const ringTwoRotate = useTransform(smoothProgress, [0, 1], [0, -65]);
  const dotsY = useTransform(smoothProgress, [0, 1], ["0px", "-180px"]);
  const layerOpacity = useTransform(smoothProgress, [0, 0.12, 1], [0.25, 0.95, 1]);

  if (reduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity: layerOpacity }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle moving radial gold warmth */}
      <motion.div
        style={{ y: glowY }}
        className="absolute left-1/2 top-[15%] h-[520px] w-[520px] -translate-x-1/2 rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(242, 183, 5, 0.065) 0%, rgba(217, 154, 0, 0.02) 45%, transparent 72%)",
          }}
        />
      </motion.div>

      {/* Primary thin orbital ring */}
      <motion.div
        style={{ y: ringOneY, rotate: ringOneRotate }}
        className="absolute -right-36 top-[22%] h-[460px] w-[460px] sm:h-[560px] sm:w-[560px] rounded-full border border-[#F2B705]/[0.10]"
      >
        <span
          className="absolute left-1/2 -top-1 h-2 w-2 -translate-x-1/2 rounded-full bg-[#F2B705]/70"
          style={{ boxShadow: "0 0 12px rgba(242, 183, 5, 0.6)" }}
        />
      </motion.div>

      {/* Secondary faint counter-rotating ring */}
      <motion.div
        style={{ y: ringTwoY, rotate: ringTwoRotate }}
        className="absolute -left-44 top-[54%] h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] rounded-full border border-white/[0.055]"
      >
        <span className="absolute bottom-6 right-14 h-1.5 w-1.5 rounded-full bg-[#F2B705]/50" />
      </motion.div>

      {/* Minimal drifting gold dust */}
      <motion.div
        style={{ y: dotsY }}
        className="absolute inset-x-0 -top-10 h-[130vh]"
      >
        {AMBIENT_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#F2B705]"
            style={{
              left: dot.x,
              top: dot.y,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              opacity: dot.opacity,
              boxShadow: "0 0 10px rgba(242, 183, 5, 0.45)",
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
