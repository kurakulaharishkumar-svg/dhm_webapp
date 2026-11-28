"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { GlowCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import {
  teamMembers,
  companyValues,
  milestones,
  stats,
} from "@/lib/data";

const valueTags = [
  "Impact",
  "Innovation",
  "Craft",
  "Velocity",
  "Integrity",
  "Scale",
];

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
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#F5F5F0" }}>L. Devendra</div>
                  <div style={{ fontSize: "11px", color: "#8D9090" }}>Co-Founder & Chairman</div>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────── */}
      <section
        style={{
          background: "rgba(10, 12, 12, 0.55)",
          padding: "88px 32px",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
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
                fontSize: "clamp(28px, 2.8vw, 38px)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: "#F5F5F0",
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
              const tag = valueTags[i] ?? "Principle";
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F0F]/95 p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F2B705]/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                  {/* Top gold sheen on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2B705]/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Soft radial corner glow */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-50 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(242, 183, 5, 0.07) 0%, transparent 70%)",
                    }}
                  />

                  <div>
                    {/* Header row: Icon + Numbered Domain Tag */}
                    <div className="relative z-10 mb-6 flex items-center justify-between gap-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#050606] text-[#F2B705]/85 transition-all duration-300 group-hover:border-[#F2B705]/45 group-hover:text-[#F2B705] group-hover:shadow-[0_0_20px_rgba(242,183,5,0.22)]">
                        <Icon size={19} strokeWidth={1.6} />
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#050606]/80 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#8D9090] uppercase transition-colors duration-300 group-hover:border-[#F2B705]/25 group-hover:text-[#D99A00]">
                        <span>0{i + 1}</span>
                        <span className="text-white/20">/</span>
                        <span>{tag}</span>
                      </span>
                    </div>

                    <h3 className="relative z-10 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#F5F5F0] mb-2.5 transition-colors duration-200 group-hover:text-[#F2B705]">
                      {value.title}
                    </h3>

                    <p className="relative z-10 text-[13.5px] leading-[1.68] text-[#8D9090]">
                      {value.description}
                    </p>
                  </div>

                  {/* Subtle bottom accent line */}
                  <div className="relative z-10 mt-6 border-t border-white/[0.06] pt-4 flex items-center justify-between">
                    <span className="h-[2px] w-7 rounded-full bg-[#F2B705]/45 transition-all duration-300 group-hover:w-14 group-hover:bg-[#F2B705]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15 transition-colors duration-300 group-hover:bg-[#F2B705]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Team Grid with Portraits & Roles ─────────────────────── */}
      <section id="team" style={{ background: "#050606", padding: "80px 32px" }}>
        <div style={{ maxWidth: "920px", margin: "0 auto" }}>
          <motion.div
            style={{ textAlign: "center", marginBottom: "44px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label" style={{ display: "block", marginBottom: "10px" }}>
              Leadership & Team
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 2.8vw, 36px)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: "#F5F5F0",
              }}
            >
              Meet the Team Behind DHM
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#0D0F0F] transition-all duration-300 hover:-translate-y-1 hover:border-[#F2B705]/40 hover:shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
              >
                {/* Portrait Photo (preserves exact 4:5 portrait framing) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0A0C0C]">
                  <Image
                    src={member.image}
                    alt={`${member.name} – ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 290px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0F0F] via-transparent to-transparent opacity-75"
                  />
                </div>

                {/* Member Info */}
                <div className="p-5 pt-2.5">
                  <span className="mb-1.5 inline-block font-mono text-[10px] font-medium tracking-[0.14em] text-[#F2B705] uppercase">
                    {member.role}
                  </span>
                  <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.02em] text-[#F5F5F0] mb-1.5">
                    {member.name}
                  </h3>
                  <p className="text-[12.5px] leading-[1.58] text-[#8D9090] mb-3">
                    {member.bio}
                  </p>
                  {member.email && (
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.email}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border-b border-[#F2B705]/30 pb-0.5 text-[11.5px] text-[#F2B705] transition-colors hover:border-[#F2B705]"
                    >
                      {member.email}
                    </a>
                  )}
                </div>
              </motion.div>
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
