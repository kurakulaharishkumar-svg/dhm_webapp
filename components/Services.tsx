"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { services } from "@/lib/data";

/* ── 3D Tilt Card with Glow Border ───────────────────────────────────────── */
function TiltCard({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -4;
    const rotateY = ((x - cx) / cx) * 4;

    // Glow position
    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;
    setGlowPos({ x: glowX, y: glowY });

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px) scale(1.01)`;
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)";
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: -5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: "easeOut",
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          borderRadius: "8px",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
        }}
      >
        {children}
        {/* Glow follow cursor */}
        {isHovered && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "8px",
              background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(214,161,38,0.1) 0%, transparent 60%)`,
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

/* ── Animated Glow Border ────────────────────────────────────────────────── */
function GlowBorderCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      style={{
        background: "#0C1014",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "8px",
        padding: "18px 18px 20px",
        cursor: "pointer",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        transition: "box-shadow 0.25s",
      }}
    >
      {/* Radial glow following cursor */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle 120px at ${mousePos.x}px ${mousePos.y}px, rgba(214,161,38,0.08) 0%, transparent 100%)`,
          pointerEvents: "none",
          opacity: 0.8,
        }}
      />
      {children}
    </div>
  );
}

/* ── Main Services ───────────────────────────────────────────────────────── */
export default function Services() {
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, { once: true, amount: 0.5 });

  return (
    <section style={{ background: "#070A0D", padding: "40px 32px 44px" }}>
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section header */}
        <div ref={headingRef} className="text-center mb-7">
          <motion.p
            className="section-label mb-2"
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            WHAT WE DO
          </motion.p>
          <motion.h2
            className="font-bold"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: "clamp(24px, 3vw, 32px)",
              color: "#F5F5F5",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              marginBottom: "10px",
            }}
          >
            Our Services
          </motion.h2>
          <motion.p
            style={{ fontSize: "13px", color: "#9FA3A8" }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            End-to-end digital solutions to help your business grow.
          </motion.p>
        </div>

        {/* 4×2 Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "10px" }}
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <TiltCard key={service.title} index={i}>
                <GlowBorderCard>
                  {/* Corner accent */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: "60px",
                      height: "60px",
                      background:
                        "linear-gradient(135deg, transparent 50%, rgba(214,161,38,0.06) 100%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Icon wrapper with pulse on hover */}
                  <div
                    className="mb-3"
                    style={{
                      width: "36px",
                      height: "36px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(214,161,38,0.10)",
                      border: "1px solid rgba(214,161,38,0.15)",
                      borderRadius: "7px",
                      color: "#D6A126",
                      position: "relative",
                      zIndex: 3,
                    }}
                  >
                    <Icon size={17} strokeWidth={1.6} />
                  </div>

                  <h3
                    className="font-semibold mb-2"
                    style={{
                      fontSize: "13.5px",
                      color: "#D6A126",
                      letterSpacing: "0.005em",
                      lineHeight: 1.3,
                      position: "relative",
                      zIndex: 3,
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#70757B",
                      lineHeight: 1.62,
                      position: "relative",
                      zIndex: 3,
                    }}
                  >
                    {service.description}
                  </p>
                </GlowBorderCard>
              </TiltCard>
            );
          })}
        </div>

        {/* View All link */}
        <motion.div
          className="text-center mt-5"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-medium gold-link"
            style={{ fontSize: "13px", color: "#D6A126" }}
          >
            View All Services
            <ArrowRight size={13} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
