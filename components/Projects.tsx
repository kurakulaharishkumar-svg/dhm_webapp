"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { selectedWorkProjects } from "@/lib/data";

export default function Projects() {
  return (
    <section
      id="work"
      className="w-full border-t border-white/[0.07] bg-[#0A0C0C]/55 py-24 sm:py-28 px-6 sm:px-8"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Section Header */}
        <div className="mb-12 sm:mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="section-label mb-4"
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[32px] sm:text-[42px] md:text-[48px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F5F0]"
            >
              Projects that solve real problems.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#8D9090] transition-colors hover:text-[#F2B705]"
            >
              <span>View All Projects</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* 4 Normal-Sized Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {selectedWorkProjects.map((project, index) => (
            <motion.div
              key={project.title}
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
                href={project.link}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0D0F0F]/95 transition-all duration-300 hover:-translate-y-1 hover:border-[#F2B705]/40 hover:shadow-[0_20px_48px_rgba(0,0,0,0.5)]"
              >
                {/* Compact Visual Frame */}
                <div className="relative h-[180px] w-full overflow-hidden bg-[#050606]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0F0F] via-transparent to-transparent opacity-80"
                  />
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-[#D99A00] uppercase">
                      {project.technologies?.map((tech, techIdx) => (
                        <span key={tech} className="inline-flex items-center gap-1.5">
                          {techIdx > 0 && (
                            <span className="text-white/25">/</span>
                          )}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] leading-[1.28] text-[#F5F5F0] mb-2 transition-colors duration-300 group-hover:text-[#F2B705]">
                      {project.title}
                    </h3>

                    <p className="text-[13.5px] leading-[1.6] text-[#8D9090] line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5">
                    <span className="text-[12px] font-medium text-[#8D9090] transition-colors group-hover:text-[#F5F5F0]">
                      Case Study
                    </span>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F2B705]">
                      <span>Explore</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
