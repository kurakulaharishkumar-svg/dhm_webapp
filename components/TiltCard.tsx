"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

/* ── 3D Tilt Card with Cursor-following Glow ─────────────────────────────── */
export function TiltCard({
  children,
  className = "",
  style = {},
  maxRotate = 6,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxRotate?: number;
  delay?: number;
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
    const rotateX = ((y - cy) / cy) * -maxRotate;
    const rotateY = ((x - cx) / cx) * maxRotate;

    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;
    setGlowPos({ x: glowX, y: glowY });

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px) scale(1.01)`;
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)";
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full ${className}`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transition:
            "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease",
          borderRadius: "12px",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          ...style,
        }}
      >
        {children}
        {isHovered && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              background: `radial-gradient(circle 200px at ${glowPos.x}% ${glowPos.y}%, rgba(214,161,38,0.12) 0%, transparent 70%)`,
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

/* ── Glow Border Card ────────────────────────────────────────────────────── */
export function GlowCard({
  children,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      className={className}
      style={{
        background: "#0C1014",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "12px",
        padding: "28px",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        transition: "box-shadow 0.3s, border-color 0.3s",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle 180px at ${mousePos.x}px ${mousePos.y}px, rgba(214,161,38,0.09) 0%, transparent 100%)`,
          pointerEvents: "none",
          opacity: 0.85,
        }}
      />
      {children}
    </div>
  );
}
