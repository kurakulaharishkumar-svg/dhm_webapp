"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { TiltCard, GlowCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import { projects } from "@/lib/data";

const allTags = ["All", ...Array.from(new Set(projects.map((p) => p.tag)))];

export default function PortfolioPage() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All" ? projects : projects.filter((p) => p.tag === activeTag);

  return (
    <PageWrapper>
      {/* ── 3D Animated Hero ───────────────────────────────────────── */}
      <InnerPageHero
        tag="OUR WORK"
        titlePrefix="Projects We're"
        titleHighlight="Proud Of"
        description="A showcase of enterprise-grade digital solutions, custom web applications, and smart platforms we've built for high-growth businesses."
        ctaText="Start Your Project"
        ctaHref="/contact"
        secondaryCtaText="Explore Services"
        secondaryCtaHref="/services"
      />

      {/* ── Filter + Grid ─────────────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "64px 32px 96px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {/* Filter tabs */}
          <motion.div
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "40px",
              flexWrap: "wrap",
            }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.25s",
                  border:
                    activeTag === tag
                      ? "1px solid #D6A126"
                      : "1px solid rgba(255,255,255,0.10)",
                  background:
                    activeTag === tag ? "rgba(214,161,38,0.14)" : "rgba(255,255,255,0.02)",
                  color: activeTag === tag ? "#D6A126" : "#9FA3A8",
                  boxShadow:
                    activeTag === tag ? "0 0 16px rgba(214,161,38,0.2)" : "none",
                  fontFamily: "inherit",
                }}
              >
                {tag}
              </button>
            ))}
          </motion.div>

          {/* Project Cards with 3D Tilt */}
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <p style={{ color: "#70757B", textAlign: "center", padding: "60px 0" }}>
                No projects found.
              </p>
            ) : (
              <motion.div
                layout
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "24px",
                }}
                className="portfolio-grid"
              >
                {filtered.map((project, i) => (
                  <TiltCard key={project.title} delay={i * 0.1}>
                    <GlowCard style={{ padding: "0", overflow: "hidden" }}>
                      {/* Real Mockup Image Header */}
                      <div
                        style={{
                          height: "220px",
                          background: "#0C1014",
                          borderBottom: "1px solid rgba(255,255,255,0.06)",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover object-top transition-transform duration-700 hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 540px"
                        />
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background:
                              "linear-gradient(to top, rgba(7,10,13,0.85) 0%, transparent 60%)",
                            pointerEvents: "none",
                          }}
                        />
                        {/* Tag badge */}
                        <span
                          style={{
                            position: "absolute",
                            top: "16px",
                            right: "16px",
                            background: "rgba(7,10,13,0.85)",
                            border: "1px solid rgba(214,161,38,0.40)",
                            borderRadius: "6px",
                            padding: "4px 11px",
                            fontSize: "9.5px",
                            fontWeight: 700,
                            color: "#D6A126",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            backdropFilter: "blur(6px)",
                            zIndex: 2,
                          }}
                        >
                          {project.tag}
                        </span>
                      </div>
                      <div style={{ padding: "26px" }}>
                        <h2
                          style={{
                            fontSize: "18px",
                            fontWeight: 700,
                            color: "#F5F5F5",
                            marginBottom: "10px",
                          }}
                        >
                          {project.title}
                        </h2>
                        <p
                          style={{
                            fontSize: "13px",
                            color: "#9FA3A8",
                            lineHeight: 1.65,
                            marginBottom: "20px",
                          }}
                        >
                          {project.description}
                        </p>
                        <Link
                          href={project.link}
                          className="gold-link inline-flex items-center gap-1.5"
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "#D6A126",
                          }}
                        >
                          View Case Study <ArrowRight size={13} />
                        </Link>
                      </div>
                    </GlowCard>
                  </TiltCard>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── CTA with Magnetic Button ──────────────────────────────── */}
      <section
        style={{
          background: "#0C1014",
          padding: "80px 32px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label" style={{ display: "block", marginBottom: "14px" }}>
            Start A Project
          </span>
          <h2
            style={{
              fontSize: "clamp(24px, 2.5vw, 34px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#F5F5F5",
              marginBottom: "14px",
            }}
          >
            Have a Vision in Mind?
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#9FA3A8",
              marginBottom: "28px",
              maxWidth: "420px",
              margin: "0 auto 28px",
              lineHeight: 1.7,
            }}
          >
            Let&apos;s build your next flagship product together. Get in touch for a free project scoping session.
          </p>
          <MagneticButton
            href="/contact"
            style={{
              background: "linear-gradient(135deg, #D6A126 0%, #E5B43B 100%)",
              color: "#070A0D",
              fontWeight: 700,
              fontSize: "13.5px",
              padding: "12px 28px",
              borderRadius: "8px",
              gap: "8px",
              boxShadow: "0 4px 20px rgba(214,161,38,0.25)",
            }}
          >
            Start a Project <ArrowRight size={14} />
          </MagneticButton>
        </motion.div>
      </section>

      <style>{`
        @media (max-width: 700px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
