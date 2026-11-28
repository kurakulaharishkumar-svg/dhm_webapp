"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/data";

function formatStatNumber(rawValue: string, progressRatio: number) {
  const numericMatch = rawValue.match(/\d+/);
  if (!numericMatch) return rawValue;

  const digits = numericMatch[0];
  const target = parseInt(digits, 10);
  const current = Math.round(target * progressRatio);
  const padded =
    digits.length > 1 && digits.startsWith("0")
      ? String(current).padStart(digits.length, "0")
      : String(current);

  return rawValue.replace(digits, padded);
}

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const el = containerRef.current;
    if (!el) return;

    let frameId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = now - start;
          const t = Math.min(1, elapsed / duration);
          // Smooth ease-out cubic
          const eased = 1 - Math.pow(1 - t, 3);
          setProgress(eased);
          if (t < 1) frameId = requestAnimationFrame(tick);
        };
        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [reduceMotion]);

  const effectiveProgress = reduceMotion ? 1 : progress;

  return (
    <section
      aria-label="Key Metrics"
      className="w-full border-y border-white/[0.08] bg-[#0A0C0C]/55"
    >
      <div
        ref={containerRef}
        className="mx-auto max-w-[1260px] px-6 sm:px-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/[0.08]">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const displayValue =
              effectiveProgress > 0
                ? formatStatNumber(stat.value, effectiveProgress)
                : stat.value;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between gap-3 py-8 sm:py-10 px-4 sm:px-8 first:pl-0 last:pr-0 odd:pr-4 even:pl-6 sm:odd:pr-8 sm:even:pl-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-none text-[#F5F5F0] tabular-nums">
                    {displayValue}
                  </span>
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#F2B705]/75 flex-shrink-0"
                  />
                </div>
                <span className="text-[13px] font-normal tracking-[0.01em] text-[#8D9090]">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
