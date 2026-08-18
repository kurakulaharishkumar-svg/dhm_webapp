"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { GlowCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";

export default function CareersPage() {
  return (
    <PageWrapper>
      {/* ── 3D Animated Hero ───────────────────────────────────────── */}
      <InnerPageHero
        tag="CAREERS"
        titlePrefix="Building With"
        titleHighlight="DHM Solutions"
        description="We are a dedicated team of engineers, designers, and strategists building modern digital products and scalable cloud platforms."
        ctaText="Explore Services"
        ctaHref="/services"
        secondaryCtaText="Get in Touch"
        secondaryCtaHref="/contact"
      />

      {/* ── Status Notice ─────────────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "96px 32px 120px" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlowCard style={{ padding: "48px 36px", textAlign: "center" }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "rgba(214,161,38,0.1)",
                  border: "1px solid rgba(214,161,38,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <Users size={24} color="#D6A126" />
              </div>
              <h2
                style={{
                  fontSize: "clamp(22px, 2.5vw, 30px)",
                  fontWeight: 800,
                  color: "#F5F5F5",
                  letterSpacing: "-0.02em",
                  marginBottom: "14px",
                }}
              >
                We are currently not hiring
              </h2>
              <p
                style={{
                  fontSize: "14.5px",
                  color: "#9FA3A8",
                  lineHeight: 1.75,
                  marginBottom: "32px",
                  maxWidth: "480px",
                  margin: "0 auto 32px",
                }}
              >
                Our core team is currently operating at full capacity. We do not have any open positions at this time. You are welcome to check back in the future or reach out for partnerships and project inquiries.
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
                  Contact Us <ArrowRight size={14} />
                </MagneticButton>
                <MagneticButton
                  href="/portfolio"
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
                  View Our Portfolio
                </MagneticButton>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
