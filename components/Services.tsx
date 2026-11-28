"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { homeServices } from "@/lib/data";

function ServiceCardMotif({ id }: { id: string }) {
  if (id === "ai") {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-28 w-28 text-white/25 transition-colors duration-500 group-hover:text-[#F2B705]/45"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
        <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="0.8" />
        <path d="M60 16V36M60 84V104M16 60H36M84 60H104" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="60" cy="16" r="2.2" fill="currentColor" />
        <circle cx="104" cy="60" r="2.2" fill="currentColor" />
        <circle cx="60" cy="60" r="3.2" fill="#F2B705" fillOpacity="0.55" />
      </svg>
    );
  }

  if (id === "digital-products") {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-28 w-28 text-white/25 transition-colors duration-500 group-hover:text-[#F2B705]/45"
        aria-hidden="true"
      >
        <rect x="24" y="24" width="72" height="48" rx="6" stroke="currentColor" strokeWidth="0.8" />
        <path d="M24 38H96" stroke="currentColor" strokeWidth="0.8" />
        <rect x="34" y="48" width="24" height="14" rx="2" stroke="currentColor" strokeWidth="0.8" />
        <rect x="64" y="48" width="22" height="6" rx="1.5" stroke="currentColor" strokeWidth="0.8" />
        <path d="M40 84H80" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (id === "software-solutions") {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-28 w-28 text-white/25 transition-colors duration-500 group-hover:text-[#F2B705]/45"
        aria-hidden="true"
      >
        <path d="M60 18L94 37V75L60 94L26 75V37L60 18Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M60 18V56M60 56L94 37M60 56L26 37M60 56V94" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="60" cy="56" r="2.8" fill="#F2B705" fillOpacity="0.55" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className="h-28 w-28 text-white/25 transition-colors duration-500 group-hover:text-[#F2B705]/45"
      aria-hidden="true"
    >
      <path d="M20 88C36 88 44 40 62 40C78 40 82 68 100 28" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="20" cy="88" r="2.5" fill="currentColor" />
      <circle cx="62" cy="40" r="2.5" fill="currentColor" />
      <circle cx="100" cy="28" r="3" fill="#F2B705" fillOpacity="0.6" />
      <path d="M20 96H100" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="w-full bg-transparent py-24 sm:py-32 px-6 sm:px-8"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Section Header */}
        <div className="mb-14 sm:mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="section-label mb-4"
            >
              Capabilities
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[32px] sm:text-[44px] md:text-[50px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F5F0]"
            >
              <span className="block">Technology that creates</span>
              <span className="block text-[#F5F5F0]/90">real impact.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#8D9090] transition-colors hover:text-[#F2B705]"
            >
              <span>Explore All Services</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* 4 Architectural Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {homeServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={service.href}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F0F]/90 p-7 sm:p-8 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F2B705]/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                >
                  {/* Top subtle gold edge sheen on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2B705]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Soft corner radial glow */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(242, 183, 5, 0.065) 0%, transparent 70%)",
                    }}
                  />

                  {/* Subtle architectural corner geometry */}
                  <div className="pointer-events-none absolute right-5 top-5 opacity-45 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-80">
                    <ServiceCardMotif id={service.id} />
                  </div>

                  {/* Top Row: Icon + Category Badge */}
                  <div className="relative z-10 flex items-center justify-between gap-4 mb-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#050606] text-[#F5F5F0]/85 transition-all duration-300 group-hover:border-[#F2B705]/45 group-hover:text-[#F2B705] group-hover:shadow-[0_0_24px_rgba(242,183,5,0.22)]">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#050606]/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#8D9090] uppercase transition-colors duration-300 group-hover:border-[#F2B705]/25 group-hover:text-[#D99A00]">
                      <span>0{index + 1}</span>
                      <span className="text-white/20">/</span>
                      <span>{service.category}</span>
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="relative z-10 max-w-[440px]">
                    <h3 className="font-display text-[22px] sm:text-[25px] font-semibold tracking-[-0.02em] text-[#F5F5F0] mb-2.5 transition-colors duration-300 group-hover:text-[#F2B705]">
                      {service.title}
                    </h3>

                    <p className="text-[14.5px] leading-[1.65] text-[#8D9090] mb-6">
                      {service.description}
                    </p>

                    {/* Structured Key Deliverables */}
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-white/[0.07] pt-5">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[12.5px] leading-[1.45] text-[#F5F5F0]/75"
                        >
                          <span
                            className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[#F2B705]/80"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="text-[12.5px] font-medium text-[#8D9090] transition-colors duration-200 group-hover:text-[#F5F5F0]">
                      Explore capability
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#050606] text-[#8D9090] transition-all duration-300 group-hover:border-[#F2B705]/45 group-hover:text-[#F2B705] group-hover:translate-x-0.5">
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
