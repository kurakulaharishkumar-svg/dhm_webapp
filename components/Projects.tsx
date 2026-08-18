"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/lib/data";

/* ── Parallax Project Card ───────────────────────────────────────────────── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax depth per card
  const y = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [index % 2 === 0 ? 30 : -30, 0, index % 2 === 0 ? -15 : 15]
  );
  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ y }}
      initial={{ opacity: 0, x: index === 0 ? -40 : 40, rotateY: index === 0 ? -3 : 3 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
    >
      <div
        className="group flex overflow-hidden"
        style={{
          background: "#0C1014",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "8px",
          minHeight: "130px",
          transition:
            "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
          cursor: "pointer",
          perspective: "800px",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "rgba(214,161,38,0.30)";
          el.style.boxShadow =
            "0 8px 36px rgba(214,161,38,0.09), 0 0 0 1px rgba(214,161,38,0.15)";
          el.style.transform =
            "translateY(-3px) rotateX(1deg) rotateY(-0.5deg)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "rgba(255,255,255,0.08)";
          el.style.boxShadow = "none";
          el.style.transform = "translateY(0) rotateX(0) rotateY(0)";
        }}
      >
        {/* Project image */}
        <div
          className="relative overflow-hidden flex-shrink-0"
          style={{ width: "190px" }}
        >
          <motion.div
            className="relative w-full h-full"
            style={{ scale: imgScale }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
              sizes="190px"
            />
          </motion.div>
          {/* Right-edge fade */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, transparent 60%, #0C1014 100%)",
            }}
          />
          {/* Shimmer overlay on hover */}
          <div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(120deg, transparent 30%, rgba(214,161,38,0.06) 50%, transparent 70%)",
              transition: "opacity 0.4s",
              animation: "shimmerSweep 2s ease-in-out infinite",
            }}
          />
          {/* Tag badge */}
          <motion.div
            className="absolute top-2 left-2 z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
            style={{
              background: "rgba(214,161,38,0.15)",
              border: "1px solid rgba(214,161,38,0.30)",
              borderRadius: "3px",
              padding: "2px 7px",
              fontSize: "9px",
              fontWeight: 600,
              color: "#D6A126",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {project.tag}
          </motion.div>
        </div>

        {/* Text content */}
        <div
          className="flex flex-col justify-center flex-1"
          style={{ padding: "16px 20px" }}
        >
          <h3
            className="font-semibold mb-2"
            style={{
              fontSize: "14px",
              color: "#F5F5F5",
              lineHeight: 1.35,
              letterSpacing: "-0.005em",
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              fontSize: "12px",
              color: "#70757B",
              lineHeight: 1.62,
              marginBottom: "14px",
            }}
          >
            {project.description}
          </p>
          <Link
            href={project.link}
            className="inline-flex items-center gap-1.5 font-medium group/link"
            style={{ fontSize: "12px", color: "#D6A126" }}
          >
            View Case Study
            <ArrowRight
              size={12}
              style={{ transition: "transform 0.2s" }}
              className="group-hover/link:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main Projects ───────────────────────────────────────────────────────── */
export default function Projects() {
  const headingRef = useRef<HTMLDivElement>(null);

  return (
    <section style={{ background: "#070A0D", padding: "8px 32px 44px" }}>
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section header */}
        <div ref={headingRef} className="flex items-end justify-between mb-5">
          <div>
            <motion.p
              className="section-label mb-1.5"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              OUR WORK
            </motion.p>
            <motion.h2
              className="font-bold"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{
                fontSize: "clamp(22px, 3vw, 32px)",
                color: "#F5F5F5",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Featured Projects
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/portfolio"
              className="hidden sm:flex items-center gap-2 font-medium mb-1 gold-link"
              style={{ fontSize: "13px", color: "#D6A126" }}
            >
              View All Projects
              <ArrowRight size={13} />
            </Link>
          </motion.div>
        </div>

        {/* 2-column project cards */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: "10px" }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Mobile view all */}
        <motion.div
          className="sm:hidden text-center mt-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 gold-link"
            style={{ fontSize: "13px", color: "#D6A126" }}
          >
            View All Projects <ArrowRight size={13} />
          </Link>
        </motion.div>
      </div>

      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </section>
  );
}
