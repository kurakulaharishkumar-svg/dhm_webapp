"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";
import { ArrowRight } from "lucide-react";

const ThreeScene = dynamic(() => import("@/components/ThreeScene"), {
  ssr: false,
});

/* ── Floating Accent Orb ─────────────────────────────────────────────────── */
function FloatingOrb({
  children,
  className = "",
  style = {},
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={style}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay, ease: "easeOut" }}
    >
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [0, 6, -6, 0] }}
        transition={{
          duration: 6 + delay * 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ width: "100%", height: "100%" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function InnerPageHero({
  tag,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
}: {
  tag: string;
  titlePrefix?: string;
  titleHighlight?: string;
  titleSuffix?: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background: "#070A0D",
        paddingTop: "clamp(88px, 9vw, 108px)",
        paddingBottom: "clamp(56px, 6vw, 80px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        textAlign: "center",
      }}
    >
      {/* ── 3D Three.js Scene Background ──────────────────────────── */}
      <div className="absolute inset-0" style={{ zIndex: 0 }}>
        <ThreeScene />
      </div>

      {/* ── Ambient Radial Glows ──────────────────────────────────── */}
      <motion.div
        className="absolute pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8 }}
        style={{
          top: "-50px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(ellipse, rgba(214,161,38,0.09) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />
      <motion.div
        className="absolute pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.3 }}
        style={{
          top: "20%",
          right: "5%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(229,180,59,0.06) 0%, transparent 65%)",
          zIndex: 0,
        }}
      />

      {/* ── Floating Accent Orbs ─────────────────────────────────── */}
      <FloatingOrb
        delay={0.6}
        style={{ top: "25%", left: "8%", width: "6px", height: "6px" }}
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "rgba(214,161,38,0.6)",
            boxShadow: "0 0 12px rgba(214,161,38,0.4)",
          }}
        />
      </FloatingOrb>
      <FloatingOrb
        delay={1.1}
        style={{ top: "45%", right: "10%", width: "5px", height: "5px" }}
      >
        <div
          style={{
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "rgba(229,180,59,0.6)",
            boxShadow: "0 0 10px rgba(229,180,59,0.4)",
          }}
        />
      </FloatingOrb>

      {/* ── Content ─────────────────────────────────────────────── */}
      <div
        className="relative mx-auto flex flex-col items-center"
        style={{ maxWidth: "840px", padding: "0 32px", zIndex: 1 }}
      >
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="inline-flex items-center mb-5"
          style={{
            border: "1px solid rgba(214,161,38,0.35)",
            borderRadius: "9999px",
            padding: "5px 13px",
            background: "rgba(214,161,38,0.06)",
            backdropFilter: "blur(8px)",
            boxShadow: "0 0 16px rgba(214,161,38,0.08)",
          }}
        >
          <span
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              background: "#D6A126",
              marginRight: "7px",
              display: "inline-block",
              boxShadow: "0 0 6px #D6A126",
            }}
          />
          <span
            style={{
              fontSize: "9.5px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#D6A126",
              textTransform: "uppercase",
            }}
          >
            {tag}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          style={{
            fontSize: "clamp(34px, 4.2vw, 54px)",
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            color: "#F5F5F5",
            marginBottom: "18px",
          }}
        >
          {titlePrefix && <span>{titlePrefix} </span>}
          {titleHighlight && (
            <span
              style={{
                background:
                  "linear-gradient(90deg, #D6A126 0%, #F0C84A 40%, #D6A126 80%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "shimmer 3s linear infinite",
              }}
            >
              {titleHighlight}
            </span>
          )}
          {titleSuffix && <span> {titleSuffix}</span>}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            fontSize: "15px",
            color: "#9FA3A8",
            lineHeight: 1.7,
            maxWidth: "600px",
            margin: "0 auto",
            marginBottom: ctaText ? "28px" : "0",
          }}
        >
          {description}
        </motion.p>

        {/* Action Buttons */}
        {ctaText && ctaHref && (
          <motion.div
            className="flex flex-wrap items-center justify-center gap-3.5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            <MagneticButton
              href={ctaHref}
              className="flex items-center gap-2 font-semibold"
              style={{
                background: "linear-gradient(135deg, #D6A126 0%, #E5B43B 100%)",
                color: "#070A0D",
                fontSize: "13.5px",
                padding: "11px 24px",
                borderRadius: "8px",
                letterSpacing: "0.01em",
                boxShadow: "0 4px 20px rgba(214,161,38,0.25)",
              }}
            >
              {ctaText}
              <ArrowRight size={14} />
            </MagneticButton>
            {secondaryCtaText && secondaryCtaHref && (
              <MagneticButton
                href={secondaryCtaHref}
                className="flex items-center gap-2 font-medium"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  color: "#F5F5F5",
                  fontSize: "13.5px",
                  padding: "11px 24px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  backdropFilter: "blur(8px)",
                  letterSpacing: "0.01em",
                }}
              >
                {secondaryCtaText}
              </MagneticButton>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
