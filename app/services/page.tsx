"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp, CheckCircle } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { TiltCard, GlowCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import { services, processSteps, faqs } from "@/lib/data";

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageWrapper>
      {/* ── 3D Animated Hero ───────────────────────────────────────── */}
      <InnerPageHero
        tag="WHAT WE DO"
        titlePrefix="Services Built Around"
        titleHighlight="Your Goals"
        description="From modern web apps and high-performance mobile software to smart AI automations and scalable cloud infrastructure — we deliver end-to-end solutions that drive real results."
        ctaText="Get a Free Consultation"
        ctaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
      />

      {/* ── Services Grid with 3D Tilt ────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "80px 32px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "20px",
            }}
            className="services-grid"
          >
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <TiltCard key={service.id || i} delay={i * 0.08}>
                  <GlowCard style={{ padding: "32px", scrollMarginTop: "90px" }}>
                    <div style={{ display: "flex", gap: "18px", marginBottom: "20px" }}>
                      <div
                        style={{
                          width: "52px",
                          height: "52px",
                          flexShrink: 0,
                          background: "rgba(214,161,38,0.08)",
                          border: "1px solid rgba(214,161,38,0.22)",
                          borderRadius: "12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 0 16px rgba(214,161,38,0.12)",
                        }}
                      >
                        <Icon size={22} color="#D6A126" />
                      </div>
                      <div>
                        <h2
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#F5F5F5",
                            marginBottom: "6px",
                          }}
                        >
                          {service.title}
                        </h2>
                        <p style={{ fontSize: "13px", color: "#9FA3A8", lineHeight: 1.6 }}>
                          {service.longDescription || service.description}
                        </p>
                      </div>
                    </div>
                    {service.features && (
                      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {service.features.map((feature, fi) => (
                          <li
                            key={fi}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "10px",
                              padding: "7px 0",
                              borderTop: fi === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
                              borderBottom: "1px solid rgba(255,255,255,0.06)",
                            }}
                          >
                            <CheckCircle
                              size={13}
                              color="#D6A126"
                              style={{ flexShrink: 0, marginTop: "2px" }}
                            />
                            <span style={{ fontSize: "12.5px", color: "#C5C9CE" }}>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link
                      href="/contact"
                      className="gold-link inline-flex items-center gap-1.5"
                      style={{
                        marginTop: "20px",
                        fontSize: "12.5px",
                        fontWeight: 600,
                        color: "#D6A126",
                      }}
                    >
                      Enquire about this service <ArrowRight size={13} />
                    </Link>
                  </GlowCard>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Process Steps with 3D Depth ───────────────────────────── */}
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
              How We Work
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 2.5vw, 36px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#F5F5F5",
              }}
            >
              Our Proven Process
            </h2>
          </motion.div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
            }}
            className="process-grid"
          >
            {processSteps.map((step, i) => (
              <TiltCard key={i} delay={i * 0.1}>
                <GlowCard
                  style={{
                    background: "#070A0D",
                    padding: "28px 20px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "clamp(36px, 4vw, 48px)",
                      fontWeight: 900,
                      color: "rgba(214,161,38,0.18)",
                      lineHeight: 1,
                      marginBottom: "12px",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {step.step}
                  </div>
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#F5F5F5",
                      marginBottom: "10px",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "12.5px", color: "#9FA3A8", lineHeight: 1.65 }}>
                    {step.description}
                  </p>
                </GlowCard>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ with Motion ───────────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "80px 32px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <motion.div
            style={{ textAlign: "center", marginBottom: "52px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label" style={{ display: "block", marginBottom: "10px" }}>
              FAQ
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 2.5vw, 36px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#F5F5F5",
              }}
            >
              Common Questions
            </h2>
          </motion.div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  style={{
                    border: isOpen
                      ? "1px solid rgba(214,161,38,0.35)"
                      : "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "10px",
                    overflow: "hidden",
                    transition: "border-color 0.25s, box-shadow 0.25s",
                    boxShadow: isOpen ? "0 4px 20px rgba(214,161,38,0.06)" : "none",
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "16px",
                      padding: "18px 22px",
                      background: isOpen ? "rgba(214,161,38,0.06)" : "#0D1217",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "background 0.2s",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: isOpen ? "#F5F5F5" : "#C5C9CE",
                      }}
                    >
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp size={16} color="#D6A126" style={{ flexShrink: 0 }} />
                    ) : (
                      <ChevronDown size={16} color="#9FA3A8" style={{ flexShrink: 0 }} />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: "0 22px 18px",
                        background: "rgba(214,161,38,0.06)",
                      }}
                    >
                      <p style={{ fontSize: "13.5px", color: "#9FA3A8", lineHeight: 1.7 }}>
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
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
            Start Today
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
            Not Sure Which Service You Need?
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#9FA3A8",
              marginBottom: "32px",
              maxWidth: "460px",
              margin: "0 auto 32px",
              lineHeight: 1.7,
            }}
          >
            That&apos;s okay — tell us about your business and your challenges. We&apos;ll formulate the ideal strategic roadmap together.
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
            Book a Free Consultation <ArrowRight size={14} />
          </MagneticButton>
        </motion.div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .process-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
