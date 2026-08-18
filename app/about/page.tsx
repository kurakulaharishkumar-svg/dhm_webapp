"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { TiltCard, GlowCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import {
  founders,
  companyValues,
  milestones,
  stats,
} from "@/lib/data";

export default function AboutPage() {
  return (
    <PageWrapper>
      {/* ── 3D Animated Hero ───────────────────────────────────────── */}
      <InnerPageHero
        tag="OUR STORY"
        titlePrefix="Building Technology That"
        titleHighlight="Actually Matters"
        description="DHM Solutions was founded by three friends who wanted to change how businesses engage with technology — delivering thoughtful, scalable digital solutions crafted with precision."
        ctaText="Work With Us"
        ctaHref="/contact"
        secondaryCtaText="Explore Services"
        secondaryCtaHref="/services"
      />

      {/* ── Stats Bar with Motion ─────────────────────────────────── */}
      <section
        style={{
          background: "#0C1014",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 32px",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
          }}
          className="about-stats-grid"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                padding: "32px 20px",
                textAlign: "center",
                borderRight:
                  i < stats.length - 1
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "none",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(26px, 3vw, 36px)",
                  fontWeight: 800,
                  color: "#D6A126",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#70757B",
                  marginTop: "6px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Mission ───────────────────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "80px 32px" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "64px",
            alignItems: "center",
          }}
          className="about-grid"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label" style={{ display: "block", marginBottom: "14px" }}>
              Our Mission
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 2.5vw, 36px)",
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "#F5F5F5",
                marginBottom: "20px",
              }}
            >
              We don&apos;t just build products — we build solutions that grow your business.
            </h2>
            <p style={{ fontSize: "14px", color: "#9FA3A8", lineHeight: 1.75, marginBottom: "16px" }}>
              From the earliest conversations about your idea to the post-launch
              analytics that confirm it&apos;s working — we&apos;re your technology partner
              every step of the way.
            </p>
            <p style={{ fontSize: "14px", color: "#9FA3A8", lineHeight: 1.75 }}>
              Our approach is simple: deeply understand your business, design
              thoughtfully, build precisely, and iterate constantly based on
              real results.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <GlowCard style={{ padding: "36px" }}>
              <div
                style={{
                  borderLeft: "3px solid #D6A126",
                  paddingLeft: "20px",
                  marginBottom: "28px",
                }}
              >
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#F5F5F5",
                    lineHeight: 1.6,
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;We started DHM Solutions because we saw too many businesses
                  struggle with technology partners who built things, not solutions.
                  We wanted to be different.&rdquo;
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #D6A126, #B8891F)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#070A0D",
                  }}
                >
                  D
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#F5F5F5" }}>Devendra Lenka</div>
                  <div style={{ fontSize: "11px", color: "#70757B" }}>Co-Founder & CTO</div>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </section>

      {/* ── Values with 3D Tilt ───────────────────────────────────── */}
      <section
        style={{
          background: "#0C1014",
          padding: "80px 32px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            style={{ textAlign: "center", marginBottom: "52px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label" style={{ display: "block", marginBottom: "10px" }}>
              What We Stand For
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 2.5vw, 36px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#F5F5F5",
              }}
            >
              Our Core Values
            </h2>
          </motion.div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
            }}
            className="values-grid"
          >
            {companyValues.map((value, i) => {
              const Icon = value.icon;
              return (
                <TiltCard key={i} delay={i * 0.1}>
                  <GlowCard style={{ background: "#070A0D", padding: "28px 24px" }}>
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "rgba(214,161,38,0.10)",
                        border: "1px solid rgba(214,161,38,0.20)",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "16px",
                      }}
                    >
                      <Icon size={20} color="#D6A126" />
                    </div>
                    <h3
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "#F5F5F5",
                        marginBottom: "8px",
                      }}
                    >
                      {value.title}
                    </h3>
                    <p style={{ fontSize: "13px", color: "#9FA3A8", lineHeight: 1.65 }}>
                      {value.description}
                    </p>
                  </GlowCard>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Team with 3D Tilt ─────────────────────────────────────── */}
      <section id="team" style={{ background: "#070A0D", padding: "80px 32px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            style={{ textAlign: "center", marginBottom: "52px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label" style={{ display: "block", marginBottom: "10px" }}>
              The Founders
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 2.5vw, 36px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#F5F5F5",
              }}
            >
              Meet the Team Behind DHM
            </h2>
          </motion.div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "24px",
            }}
            className="founders-grid"
          >
            {founders.map((founder, i) => (
              <TiltCard key={i} delay={i * 0.12}>
                <GlowCard style={{ padding: "32px 24px", textAlign: "center" }}>
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #D6A126 0%, #B8891F 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 18px",
                      fontSize: "28px",
                      fontWeight: 800,
                      color: "#070A0D",
                      boxShadow: "0 0 24px rgba(214,161,38,0.25)",
                    }}
                  >
                    {founder.name.charAt(0)}
                  </div>
                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#F5F5F5",
                      marginBottom: "4px",
                    }}
                  >
                    {founder.name}
                  </h3>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#D6A126",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginBottom: "14px",
                    }}
                  >
                    {founder.role}
                  </div>
                  {founder.bio && (
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#9FA3A8",
                        lineHeight: 1.65,
                        marginBottom: "20px",
                      }}
                    >
                      {founder.bio}
                    </p>
                  )}
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${founder.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "12px",
                      color: "#D6A126",
                      textDecoration: "none",
                      borderBottom: "1px solid rgba(214,161,38,0.3)",
                      paddingBottom: "1px",
                    }}
                  >
                    {founder.email}
                  </a>
                </GlowCard>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Milestones Timeline ───────────────────────────────────── */}
      <section
        style={{
          background: "#0C1014",
          padding: "80px 32px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <motion.div
            style={{ textAlign: "center", marginBottom: "52px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label" style={{ display: "block", marginBottom: "10px" }}>
              Our Journey
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 2.5vw, 36px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#F5F5F5",
              }}
            >
              How We Got Here
            </h2>
          </motion.div>
          <div style={{ position: "relative" }}>
            {/* Timeline line */}
            <div
              style={{
                position: "absolute",
                left: "90px",
                top: 0,
                bottom: 0,
                width: "1px",
                background: "rgba(255,255,255,0.06)",
              }}
              className="timeline-line"
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
              {milestones.map((milestone, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  style={{
                    display: "flex",
                    gap: "24px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      minWidth: "80px",
                      textAlign: "right",
                      paddingTop: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#D6A126",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {milestone.year}
                    </span>
                  </div>
                  {/* Dot */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 1,
                      width: "20px",
                      display: "flex",
                      justifyContent: "center",
                      paddingTop: "6px",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: "9px",
                        height: "9px",
                        borderRadius: "50%",
                        background: "#D6A126",
                        boxShadow: "0 0 0 3px rgba(214,161,38,0.15)",
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, paddingBottom: "8px" }}>
                    <h3
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "#F5F5F5",
                        marginBottom: "6px",
                      }}
                    >
                      {milestone.title}
                    </h3>
                    <p style={{ fontSize: "13px", color: "#9FA3A8", lineHeight: 1.65 }}>
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section
        style={{
          background: "#070A0D",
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
            Ready to Start?
          </span>
          <h2
            style={{
              fontSize: "clamp(26px, 2.5vw, 36px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#F5F5F5",
              marginBottom: "16px",
            }}
          >
            Let&apos;s Build Something Together
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#9FA3A8",
              marginBottom: "32px",
              maxWidth: "480px",
              margin: "0 auto 32px",
              lineHeight: 1.7,
            }}
          >
            Whether you have a clear brief or just an idea — we&apos;d love to hear from you.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <MagneticButton
              href="/contact"
              style={{
                background: "linear-gradient(135deg, #D6A126 0%, #E5B43B 100%)",
                color: "#070A0D",
                fontWeight: 700,
                fontSize: "13.5px",
                padding: "12px 26px",
                borderRadius: "8px",
                gap: "8px",
                boxShadow: "0 4px 20px rgba(214,161,38,0.25)",
              }}
            >
              Get in Touch <ArrowRight size={14} />
            </MagneticButton>
            <MagneticButton
              href="/services"
              style={{
                background: "rgba(255,255,255,0.03)",
                color: "#F5F5F5",
                fontWeight: 600,
                fontSize: "13.5px",
                padding: "12px 26px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.16)",
                backdropFilter: "blur(8px)",
              }}
            >
              Our Services
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .values-grid { grid-template-columns: 1fr 1fr !important; }
          .founders-grid { grid-template-columns: 1fr !important; }
          .timeline-line { left: 64px !important; }
          .about-stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .values-grid { grid-template-columns: 1fr !important; }
          .about-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
