"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";

const ThreeScene = dynamic(() => import("@/components/ThreeScene"), {
  ssr: false,
});

/* ── Magnetic Button Wrapper ─────────────────────────────────────────────── */
function MagneticButton({
  children,
  className,
  href,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate(0, 0)";
    }
  };

  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      style={{
        ...style,
        transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease, box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </Link>
  );
}

/* ── Floating Accent Orb ─────────────────────────────────────────────────── */
function FloatingOrb({
  children,
  className,
  style,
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
        animate={{ y: [0, -16, 0], rotate: [0, 5, -5, 0] }}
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

/* ── Main Hero ───────────────────────────────────────────────────────────── */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        background: "#070A0D",
        paddingTop: "clamp(92px, 8.5vw, 112px)",
        paddingBottom: "clamp(28px, 3.5vw, 44px)",
      }}
    >
      {/* ── 3D Scene Background ────────────────────────────────────── */}
      <div className="absolute inset-0" style={{ zIndex: 0 }}>
        <ThreeScene />
      </div>

      {/* ── Ambient Glows ─────────────────────────────────────────── */}
      <motion.div
        className="absolute pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        style={{
          top: "-60px",
          left: "-80px",
          width: "480px",
          height: "480px",
          background:
            "radial-gradient(ellipse, rgba(214,161,38,0.08) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />
      <motion.div
        className="absolute pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        style={{
          top: "40px",
          right: "0",
          width: "56%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 75% 20%, rgba(214,161,38,0.06) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      {/* ── Floating Accent Orbs ───────────────────────────────────── */}
      <FloatingOrb
        delay={0.8}
        style={{ top: "18%", left: "5%", width: "6px", height: "6px" }}
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "rgba(214,161,38,0.5)",
            boxShadow: "0 0 12px rgba(214,161,38,0.3)",
          }}
        />
      </FloatingOrb>
      <FloatingOrb
        delay={1.2}
        style={{ top: "35%", right: "8%", width: "4px", height: "4px" }}
      >
        <div
          style={{
            width: "4px",
            height: "4px",
            borderRadius: "50%",
            background: "rgba(229,180,59,0.6)",
            boxShadow: "0 0 10px rgba(229,180,59,0.3)",
          }}
        />
      </FloatingOrb>
      <FloatingOrb
        delay={1.6}
        style={{ bottom: "25%", left: "12%", width: "5px", height: "5px" }}
      >
        <div
          style={{
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "rgba(214,161,38,0.4)",
            boxShadow: "0 0 14px rgba(214,161,38,0.2)",
          }}
        />
      </FloatingOrb>

      {/* ── Content ─────────────────────────────────────────────── */}
      <motion.div
        className="relative mx-auto flex flex-col lg:flex-row items-center justify-between"
        style={{
          maxWidth: "1260px",
          padding: "0 32px",
          gap: "40px",
          zIndex: 1,
          y: heroY,
          opacity: heroOpacity,
        }}
      >
        {/* Left Content */}
        <div
          className="flex flex-col justify-center"
          style={{ flex: "1 1 48%", maxWidth: "580px" }}
        >
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="inline-flex items-center mb-5 self-start"
            style={{
              border: "1px solid rgba(214,161,38,0.35)",
              borderRadius: "9999px",
              padding: "6px 14px",
              background: "rgba(214,161,38,0.06)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 0 20px rgba(214,161,38,0.08)",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#D6A126",
                marginRight: "8px",
                display: "inline-block",
                boxShadow: "0 0 8px #D6A126",
              }}
            />
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "#D6A126",
                textTransform: "uppercase",
              }}
            >
              INNOVATE • AUTOMATE • ELEVATE
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            style={{
              fontSize: "clamp(38px, 4.4vw, 56px)",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              marginBottom: "18px",
            }}
          >
            <motion.span
              style={{ color: "#F5F5F5", display: "block" }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Building Intelligent
            </motion.span>
            <motion.span
              style={{
                display: "block",
                background:
                  "linear-gradient(90deg, #D6A126 0%, #F0C84A 40%, #D6A126 80%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "shimmer 3s linear infinite",
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              Digital Solutions
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            style={{
              fontSize: "15px",
              color: "#9FA3A8",
              lineHeight: 1.68,
              marginBottom: "28px",
              maxWidth: "470px",
            }}
          >
            We help startups and businesses grow with modern websites,
            applications and smart software solutions that drive real results.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-wrap items-center gap-3.5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <MagneticButton
              href="/services"
              className="flex items-center gap-2 font-semibold group shadow-lg"
              style={{
                background: "linear-gradient(135deg, #D6A126 0%, #E5B43B 100%)",
                color: "#070A0D",
                fontSize: "13.5px",
                padding: "12px 24px",
                borderRadius: "8px",
                letterSpacing: "0.01em",
                boxShadow: "0 4px 20px rgba(214,161,38,0.25)",
              }}
            >
              Explore Services
              <ArrowRight size={15} />
            </MagneticButton>
            <MagneticButton
              href="/contact"
              className="flex items-center gap-2 font-medium"
              style={{
                background: "rgba(255,255,255,0.03)",
                color: "#F5F5F5",
                fontSize: "13.5px",
                padding: "12px 24px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.16)",
                backdropFilter: "blur(8px)",
                letterSpacing: "0.01em",
              }}
            >
              Let&apos;s Talk
              <MessageCircle size={15} />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          className="relative flex-1 overflow-hidden w-full"
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
          style={{
            borderRadius: "14px",
            border: "1px solid rgba(255,255,255,0.09)",
            minHeight: "clamp(340px, 32vw, 420px)",
            maxHeight: "420px",
            boxShadow:
              "0 24px 60px rgba(0,0,0,0.55), 0 0 40px rgba(214,161,38,0.06)",
          }}
        >
          <Image
            src="/images/hero-office.png"
            alt="DHM Solutions – Premium Technology Office"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Overlay gradients */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(7,10,13,0.85) 0%, rgba(7,10,13,0.3) 30%, transparent 60%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(7,10,13,0.9) 0%, rgba(7,10,13,0.2) 25%, transparent 50%)",
            }}
          />
          {/* Floating badge */}
          <motion.div
            className="absolute bottom-6 right-6"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            style={{
              background: "rgba(7,10,13,0.88)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(214,161,38,0.30)",
              borderRadius: "10px",
              padding: "12px 18px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
            }}
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div
                style={{
                  fontSize: "10px",
                  color: "#70757B",
                  marginBottom: "2px",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                }}
              >
                Based in
              </div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#F5F5F5",
                  letterSpacing: "0.01em",
                }}
              >
                Vizianagaram, Andhra Pradesh 🇮🇳
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
