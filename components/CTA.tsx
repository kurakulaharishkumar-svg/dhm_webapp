"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import HeroOrbitalCanvas from "@/components/HeroOrbitalCanvas";

export default function CTA() {
  return (
    <section className="relative w-full overflow-hidden border-t border-white/[0.07] bg-transparent py-28 sm:py-36 px-6 sm:px-8">
      {/* Subtle radial gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 55% at 50% 50%, rgba(242, 183, 5, 0.075) 0%, rgba(217, 154, 0, 0.02) 45%, transparent 75%)",
        }}
      />

      {/* Subtle golden dust particle field */}
      <HeroOrbitalCanvas density="subtle" />

      <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="section-label mb-5"
        >
          Initiate
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[36px] sm:text-[50px] md:text-[58px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#F5F5F0]"
        >
          <span className="block">Have an idea?</span>
          <span className="block mt-1.5 text-[#F5F5F0]/90">
            Let&apos;s build something{" "}
            <span className="text-[#F2B705]">remarkable.</span>
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10"
        >
          <Link
            href="/contact"
            className="btn-gold group inline-flex items-center gap-2.5 px-8 py-4 text-[14.5px] font-semibold text-[#050606]"
          >
            <span>Start a Conversation</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
