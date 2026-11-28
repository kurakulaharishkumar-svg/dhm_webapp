"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import HeroOrbitalCanvas from "@/components/HeroOrbitalCanvas";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden bg-[#050606] px-6 pt-28 pb-20 sm:px-8"
      aria-label="Hero"
    >
      {/* Subtle atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 48% at 50% 46%, rgba(242, 183, 5, 0.065) 0%, rgba(217, 154, 0, 0.02) 42%, transparent 74%)",
        }}
      />

      {/* Animated orbital network & tiny golden particle field */}
      <HeroOrbitalCanvas density="hero" />

      {/* Ultra-subtle noise texture */}
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none absolute inset-0 opacity-[0.025]"
      />

      {/* Edge vignette so content pops cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 45%, rgba(5, 6, 6, 0.72) 100%)",
        }}
      />

      {/* Centered Content */}
      <div className="relative z-10 mx-auto flex max-w-[920px] flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#F2B705]/25 bg-[#0D0F0F]/85 px-4 py-1.5 backdrop-blur-sm"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#F2B705]"
            style={{ boxShadow: "0 0 8px rgba(242, 183, 5, 0.85)" }}
          />
          <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-[#D99A00] uppercase">
            AI • Software • Automation • Digital Products
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[40px] sm:text-[58px] md:text-[72px] lg:text-[78px] font-semibold tracking-[-0.035em] leading-[1.05] text-[#F5F5F0]"
        >
          <span className="block">Building Intelligent</span>
          <span className="block mt-1">
            <span className="text-[#F2B705]">Digital</span> Experiences.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-[540px] text-[15px] sm:text-[17px] leading-[1.68] text-[#8D9090]"
        >
          We design AI-powered software, websites and digital solutions that help
          ambitious businesses move faster.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="btn-gold group inline-flex items-center gap-2.5 px-7 py-3.5 text-[14px] font-semibold text-[#050606]"
          >
            <span>Start a Project</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>

          <Link
            href="#work"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#0D0F0F]/85 px-7 py-3.5 text-[14px] font-medium text-[#F5F5F0] backdrop-blur-sm transition-all duration-250 hover:border-[#F2B705]/40 hover:bg-[#0D0F0F]"
          >
            <span>Explore Our Work</span>
            <ArrowRight
              size={15}
              className="text-[#8D9090] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#F2B705]"
            />
          </Link>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.65 }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] tracking-[0.28em] text-[#8D9090]/70 uppercase">
          Scroll
        </span>
        <span className="h-6 w-px bg-gradient-to-b from-[#F2B705]/50 to-transparent" />
      </motion.div>
    </section>
  );
}
