"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { TiltCard, GlowCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import { caseStudies } from "@/lib/data";

export default function CaseStudiesPage() {
  return (
    <PageWrapper>
      {/* ── 3D Animated Hero ───────────────────────────────────────── */}
      <InnerPageHero
        tag="SUCCESS STORIES"
        titlePrefix="Real Projects."
        titleHighlight="Real Results."
        description="Deep dives into technical challenges we solved, engineering decisions we made, and the measurable business impact delivered for our clients."
        ctaText="Discuss Your Project"
        ctaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
      />

      {/* ── Case Studies List with 3D Tilt ────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "72px 32px 96px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
          {caseStudies.map((cs, i) => (
            <TiltCard key={cs.slug || i} delay={i * 0.12}>
              <GlowCard style={{ padding: 0, overflow: "hidden" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "320px 1fr",
                  }}
                  id={cs.slug}
                  className="cs-card-grid"
                >
                  {/* Real Mockup Image Column */}
                  <div
                    style={{
                      background: "#0C1014",
                      borderRight: "1px solid rgba(255,255,255,0.06)",
                      position: "relative",
                      minHeight: "240px",
                      overflow: "hidden",
                    }}
                    className="cs-image-col"
                  >
                    <Image
                      src={cs.image}
                      alt={cs.title}
                      fill
                      className="object-cover object-top transition-transform duration-700 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to right, transparent 50%, rgba(7,10,13,0.8) 100%)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div style={{ padding: "36px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                      <span
                        style={{
                          background: "rgba(214,161,38,0.12)",
                          border: "1px solid rgba(214,161,38,0.28)",
                          borderRadius: "4px",
                          padding: "3px 10px",
                          fontSize: "10px",
                          fontWeight: 700,
                          color: "#D6A126",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {cs.tag}
                      </span>
                      <span style={{ fontSize: "11.5px", color: "#70757B" }}>
                        {cs.client} · {cs.duration}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontSize: "21px",
                        fontWeight: 800,
                        color: "#F5F5F5",
                        marginBottom: "8px",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {cs.title}
                    </h2>
                    <p style={{ fontSize: "13.5px", color: "#9FA3A8", marginBottom: "18px", lineHeight: 1.6 }}>
                      {cs.subtitle}
                    </p>

                    {/* Results preview */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "24px" }}>
                      {cs.results.slice(0, 3).map((result, ri) => (
                        <div
                          key={ri}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "8px",
                            fontSize: "12.5px",
                            color: "#C5C9CE",
                          }}
                        >
                          <span style={{ color: "#D6A126", flexShrink: 0, marginTop: "1px" }}>✓</span>
                          {result}
                        </div>
                      ))}
                    </div>

                    {/* Tech stack */}
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "24px" }}>
                      {cs.techStack.map((tech, ti) => (
                        <span
                          key={ti}
                          style={{
                            background: "#131A21",
                            border: "1px solid rgba(255,255,255,0.08)",
                            borderRadius: "4px",
                            padding: "3px 10px",
                            fontSize: "11px",
                            color: "#9FA3A8",
                            fontWeight: 500,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="gold-link inline-flex items-center gap-1.5"
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#D6A126",
                      }}
                    >
                      Read Full Case Study <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </GlowCard>
            </TiltCard>
          ))}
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            style={{
              fontSize: "clamp(24px, 2.5vw, 34px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#F5F5F5",
              marginBottom: "14px",
            }}
          >
            Ready to Be Our Next Success Story?
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#9FA3A8",
              marginBottom: "28px",
              maxWidth: "440px",
              margin: "0 auto 28px",
              lineHeight: 1.7,
            }}
          >
            Let&apos;s discuss your challenge and build something remarkable together.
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
            Get in Touch <ArrowRight size={14} />
          </MagneticButton>
        </motion.div>
      </section>

      <style>{`
        @media (max-width: 700px) {
          .cs-image-col { display: none !important; }
          .cs-card-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
