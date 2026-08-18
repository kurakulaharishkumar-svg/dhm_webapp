"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";

const CTA_PARTICLES = Array.from({ length: 30 }, (_, id) => ({
  id,
  x: (id * 37 + 11) % 100,
  y: (id * 53 + 7) % 100,
  size: 1 + ((id * 7) % 3),
  duration: 4 + ((id * 11) % 4),
  delay: (id * 0.37) % 3,
  opacity: 0.1 + ((id * 13) % 30) / 100,
  drift: ((id * 17) % 20) - 10,
}));

/* ── Animated Particle Dust Background ───────────────────────────────────── */
function ParticleDust() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {CTA_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: "#D6A126",
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, p.drift, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ── Animated Pulse Rings ────────────────────────────────────────────────── */
function PulseRings() {
  return (
    <div
      style={{
        position: "absolute",
        left: "-20px",
        top: "50%",
        transform: "translateY(-50%)",
        width: "120px",
        height: "120px",
        pointerEvents: "none",
      }}
    >
      {[0, 0.8, 1.6].map((delay, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: "1px solid rgba(214,161,38,0.15)",
          }}
          animate={{
            scale: [0.5, 1.2],
            opacity: [0.4, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

/* ── Main CTA ────────────────────────────────────────────────────────────── */
export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section style={{ background: "#070A0D", padding: "4px 32px 40px" }}>
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        <motion.div
          ref={sectionRef}
          className="flex flex-col sm:flex-row items-center gap-6"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{
            background: "#0C1014",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: "10px",
            padding: "28px 32px",
            position: "relative",
            overflow: "hidden",
            transition: "border-color 0.3s, box-shadow 0.3s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "rgba(214,161,38,0.25)";
            el.style.boxShadow = "0 8px 40px rgba(214,161,38,0.07)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "rgba(255,255,255,0.09)";
            el.style.boxShadow = "none";
          }}
        >
          {/* Animated gradient sweep top line */}
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(214,161,38,0.6), transparent)",
            }}
            animate={{
              backgroundPosition: ["0% center", "200% center"],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />

          {/* Radial glow */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 20% 50%, rgba(214,161,38,0.04) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />

          {/* Particle dust background */}
          <ParticleDust />

          {/* Left: Animated Icon with Pulse Rings */}
          <div className="flex-shrink-0 relative">
            <PulseRings />
            <motion.div
              className="flex items-center justify-center"
              animate={{
                y: [0, -5, 0],
                rotate: [0, -8, 4, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "64px",
                height: "64px",
                background: "rgba(214,161,38,0.1)",
                border: "1px solid rgba(214,161,38,0.2)",
                borderRadius: "12px",
                color: "#D6A126",
                position: "relative",
                zIndex: 1,
              }}
            >
              <Send size={28} strokeWidth={1.4} />
            </motion.div>
          </div>

          {/* Center: Text */}
          <div className="flex-1 text-center sm:text-left" style={{ position: "relative", zIndex: 1 }}>
            <motion.h2
              className="font-bold"
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              style={{
                fontSize: "clamp(18px, 2.5vw, 24px)",
                color: "#F5F5F5",
                letterSpacing: "-0.01em",
                marginBottom: "6px",
              }}
            >
              Have a project in mind?
            </motion.h2>
            <motion.p
              style={{ fontSize: "13px", color: "#9FA3A8" }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              Let&apos;s discuss your idea and build something amazing together.
            </motion.p>
          </div>

          {/* Right: Magnetic Button */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ position: "relative", zIndex: 1 }}
          >
            <MagneticLink href="/contact">
              Get a Free Quote
              <ArrowRight size={16} />
            </MagneticLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Magnetic Button ─────────────────────────────────────────────────────── */
function MagneticLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    el.style.filter = "brightness(1.12)";
    el.style.boxShadow = "0 8px 24px rgba(214,161,38,0.40)";
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
    ref.current.style.filter = "brightness(1)";
    ref.current.style.boxShadow = "none";
  };

  return (
    <Link
      ref={ref}
      href={href}
      className="flex items-center gap-2 font-semibold"
      style={{
        background: "#D6A126",
        color: "#070A0D",
        fontSize: "13.5px",
        padding: "12px 24px",
        borderRadius: "7px",
        whiteSpace: "nowrap",
        transition:
          "transform 0.2s cubic-bezier(0.25,0.46,0.45,0.94), filter 0.2s, box-shadow 0.2s",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </Link>
  );
}
