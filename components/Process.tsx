"use client";

import { motion } from "framer-motion";
import { landingProcessStages } from "@/lib/data";

export default function Process() {
  return (
    <section
      id="process"
      className="w-full border-t border-white/[0.07] bg-transparent py-24 sm:py-32 px-6 sm:px-8"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Section Header */}
        <div className="mb-16 sm:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="section-label mb-4"
          >
            How We Work
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-[26px] sm:text-[38px] md:text-[44px] lg:text-[48px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F0] md:whitespace-nowrap"
          >
            From idea <span className="text-[#F2B705]">→</span> intelligence{" "}
            <span className="text-[#F2B705]">→</span> impact.
          </motion.h2>
        </div>

        {/* Horizontal Timeline on Desktop / Clean Vertical on Mobile */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Track (runs behind the circular nodes only) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[14px] left-[14px] right-0 h-px bg-white/[0.08]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute top-[14px] left-[14px] right-0 h-px origin-left bg-gradient-to-r from-[#F2B705]/60 via-[#D99A00]/40 to-transparent"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {landingProcessStages.map((stage, index) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col"
              >
                {/* Timeline Node sitting cleanly on the line */}
                <div className="relative z-10 mb-6 flex h-7 w-7 items-center justify-center rounded-full border border-[#F2B705]/40 bg-[#050606]">
                  <span
                    className="h-2 w-2 rounded-full bg-[#F2B705]"
                    style={{ boxShadow: "0 0 10px rgba(242, 183, 5, 0.55)" }}
                  />
                </div>

                {/* Stage Tag cleanly below the timeline line */}
                <span className="mb-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#D99A00]">
                  {stage.step} — {stage.title.toUpperCase()}
                </span>

                {/* Stage Title */}
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#F5F5F0] mb-3">
                  {stage.title}
                </h3>

                {/* Stage Description */}
                <p className="text-[14.5px] leading-[1.68] text-[#8D9090]">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
