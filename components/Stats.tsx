"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { stats } from "@/lib/data";

function useCountUp(target: number, duration = 1400, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);
  return count;
}

/* ── 3D Flip Counter ─────────────────────────────────────────────────────── */
function FlipDigit({ value, delay }: { value: string; delay: number }) {
  return (
    <motion.span
      initial={{ rotateX: -90, opacity: 0 }}
      whileInView={{ rotateX: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      style={{
        display: "inline-block",
        transformStyle: "preserve-3d",
        perspective: "200px",
      }}
    >
      {value}
    </motion.span>
  );
}

function StatItem({
  stat,
  index,
  started,
}: {
  stat: (typeof stats)[0];
  index: number;
  started: boolean;
}) {
  const Icon = stat.icon;

  const raw = stat.value.replace(/[^0-9]/g, "");
  const numericValue = raw ? parseInt(raw) : 0;
  const suffix = stat.value.replace(/[0-9]/g, "");
  const count = useCountUp(numericValue, 1200 + index * 150, started);

  return (
    <div
      className="flex items-center flex-1 min-w-0"
      style={{ minWidth: "140px" }}
    >
      {index > 0 && (
        <div
          style={{
            width: "1px",
            background: "rgba(255,255,255,0.07)",
            alignSelf: "stretch",
            margin: "12px 0",
            flexShrink: 0,
          }}
        />
      )}

      <motion.div
        className="flex items-center gap-3 flex-1 justify-center"
        style={{ padding: "16px 20px" }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        {/* Icon with 3D pop */}
        <motion.div
          style={{
            color: "#D6A126",
            flexShrink: 0,
          }}
          initial={{ scale: 0, rotateZ: -180 }}
          whileInView={{ scale: 1, rotateZ: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.12,
            type: "spring",
            stiffness: 200,
            damping: 12,
          }}
        >
          <Icon size={19} strokeWidth={1.5} />
        </motion.div>

        <div className="flex flex-col leading-none gap-0.5">
          <span
            style={{
              fontSize: "19px",
              fontWeight: 700,
              color: "#F5F5F5",
              letterSpacing: "-0.02em",
              fontVariantNumeric: "tabular-nums",
              perspective: "200px",
              display: "inline-block",
            }}
          >
            {numericValue > 0 ? (
              <>
                <FlipDigit value={`${count}`} delay={index * 0.1} />
                <FlipDigit value={suffix} delay={index * 0.1 + 0.15} />
              </>
            ) : (
              stat.value
            )}
          </span>
          <span
            style={{
              fontSize: "11px",
              color: "#70757B",
              letterSpacing: "0.01em",
            }}
          >
            {stat.label}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Main Stats ──────────────────────────────────────────────────────────── */
export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ background: "#070A0D", padding: "0 32px 24px" }}>
      <div ref={ref} className="mx-auto" style={{ maxWidth: "1260px" }}>
        <motion.div
          className="flex flex-wrap items-center"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            background: "#0C1014",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: "9px",
            minHeight: "68px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Animated bottom border */}
          <motion.div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, #D6A126, transparent)",
            }}
            initial={{ width: "0%" }}
            animate={started ? { width: "100%" } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Top glow line */}
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(214,161,38,0.4), transparent)",
              transform: "translateX(-50%)",
            }}
            initial={{ width: "0%" }}
            animate={started ? { width: "80%" } : {}}
            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          />

          {stats.map((stat, i) => (
            <StatItem
              key={stat.label}
              stat={stat}
              index={i}
              started={started}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
