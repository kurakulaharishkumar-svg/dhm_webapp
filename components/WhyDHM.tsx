"use client";

import Link from "next/link";
import { ArrowRight, Cpu, ShieldCheck, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  {
    index: "01",
    title: "Business-first thinking",
    detail: "Every architectural decision starts with measurable ROI and operational clarity.",
    icon: Target,
  },
  {
    index: "02",
    title: "AI-native solutions",
    detail: "Intelligence built directly into core workflows rather than bolted on afterward.",
    icon: Cpu,
  },
  {
    index: "03",
    title: "Fast execution",
    detail: "Focused engineering sprints that move ideas from blueprint to production swiftly.",
    icon: Zap,
  },
  {
    index: "04",
    title: "Long-term partnership",
    detail: "Ongoing optimization, reliability, and scaling support well beyond launch.",
    icon: ShieldCheck,
  },
];

export default function WhyDHM() {
  return (
    <section
      id="why-dhm"
      className="w-full border-t border-white/[0.07] bg-[#0A0C0C]/55 py-24 sm:py-28 px-6 sm:px-8"
    >
      <div className="mx-auto max-w-[1260px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Strong Editorial Statement + Supporting Copy */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="section-label mb-5"
            >
              Philosophy
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[34px] sm:text-[44px] xl:text-[50px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#F5F5F0] mb-6"
            >
              <span className="block">Technology isn&apos;t the goal.</span>
              <span className="block mt-1 text-[#F2B705]">Impact is.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="border-l-2 border-[#F2B705]/45 pl-5 text-[15.5px] sm:text-[16px] leading-[1.72] text-[#8D9090] mb-8"
            >
              We don&apos;t build technology just because we can. We build
              solutions that solve real problems, automate operations and create
              measurable business value.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-[#F5F5F0] transition-colors hover:text-[#F2B705]"
              >
                <span>About DHM Solutions</span>
                <ArrowRight
                  size={14}
                  className="text-[#F2B705] transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          {/* Right: 2x2 Architectural Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0D0F0F]/95 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2B705]/35"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#050606] text-[#F5F5F0]/80 transition-all duration-300 group-hover:border-[#F2B705]/40 group-hover:text-[#F2B705] group-hover:shadow-[0_0_20px_rgba(242,183,5,0.18)]">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#8D9090]/70">
                      {pillar.index}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.015em] text-[#F5F5F0] mb-2 transition-colors duration-200 group-hover:text-[#F2B705]">
                      {pillar.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.62] text-[#8D9090]">
                      {pillar.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
