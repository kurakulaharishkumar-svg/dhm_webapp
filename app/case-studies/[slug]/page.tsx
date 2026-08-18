import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Clock, User, Tag } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import { caseStudies } from "@/lib/data";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return { title: "Not Found" };
  return {
    title: `${cs.title} – Case Study | DHM Solutions`,
    description: cs.subtitle,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <PageWrapper>
      {/* ── Back nav ──────────────────────────────────────────────── */}
      <div
        style={{
          background: "#070A0D",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "20px 32px",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <Link
            href="/case-studies"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 500,
              color: "#9FA3A8",
            }}
          >
            <ArrowLeft size={13} /> Back to Case Studies
          </Link>
        </div>
      </div>

      {/* ── Header ────────────────────────────────────────────────── */}
      <section
        style={{
          background: "#070A0D",
          padding: "60px 32px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <span
              style={{
                background: "rgba(214,161,38,0.10)",
                border: "1px solid rgba(214,161,38,0.22)",
                borderRadius: "4px",
                padding: "4px 12px",
                fontSize: "10px",
                fontWeight: 700,
                color: "#D6A126",
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
              }}
            >
              {cs.tag}
            </span>
            <span style={{ fontSize: "11px", color: "#70757B" }}>Case Study</span>
          </div>
          <h1
            style={{
              fontSize: "clamp(30px, 3.5vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              color: "#F5F5F5",
              marginBottom: "14px",
            }}
          >
            {cs.title}
          </h1>
          <p style={{ fontSize: "16px", color: "#9FA3A8", lineHeight: 1.65, marginBottom: "32px" }}>
            {cs.subtitle}
          </p>
          {/* Meta row */}
          <div style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}>
            {[
              { icon: User, label: "Client", value: cs.client },
              { icon: Clock, label: "Duration", value: cs.duration },
              { icon: Tag, label: "Category", value: cs.tag },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Icon size={14} color="#D6A126" />
                  <span style={{ fontSize: "12px", color: "#70757B" }}>{m.label}:</span>
                  <span style={{ fontSize: "12px", fontWeight: 600, color: "#C5C9CE" }}>
                    {m.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Featured Image Showcase ──────────────────────────────── */}
      <div style={{ background: "#070A0D", padding: "40px 32px 0" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            position: "relative",
            height: "420px",
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}
        >
          <Image
            src={cs.image}
            alt={cs.title}
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 1000px) 100vw, 1000px"
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(7,10,13,0.6) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "64px 32px 96px" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 280px",
            gap: "56px",
            alignItems: "start",
          }}
          className="cs-detail-grid"
        >
          {/* Main content */}
          <div>
            {/* Challenge */}
            <div style={{ marginBottom: "48px" }}>
              <h2
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#D6A126",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase" as const,
                  marginBottom: "16px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid rgba(214,161,38,0.15)",
                }}
              >
                The Challenge
              </h2>
              <p style={{ fontSize: "15px", color: "#C5C9CE", lineHeight: 1.8 }}>
                {cs.challenge}
              </p>
            </div>

            {/* Solution */}
            <div style={{ marginBottom: "48px" }}>
              <h2
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#D6A126",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase" as const,
                  marginBottom: "16px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid rgba(214,161,38,0.15)",
                }}
              >
                Our Solution
              </h2>
              <p style={{ fontSize: "15px", color: "#C5C9CE", lineHeight: 1.8 }}>
                {cs.solution}
              </p>
            </div>

            {/* Results */}
            <div>
              <h2
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#D6A126",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase" as const,
                  marginBottom: "16px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid rgba(214,161,38,0.15)",
                }}
              >
                Results & Impact
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {cs.results.map((result, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      background: "#0D1217",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "8px",
                      padding: "14px 18px",
                    }}
                  >
                    <span
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        background: "rgba(214,161,38,0.12)",
                        border: "1px solid rgba(214,161,38,0.25)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        color: "#D6A126",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      ✓
                    </span>
                    <span style={{ fontSize: "14px", color: "#C5C9CE", lineHeight: 1.5 }}>
                      {result}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "sticky", top: "90px" }}>
            {/* Tech stack */}
            <div
              style={{
                background: "#0D1217",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "10px",
                padding: "22px",
              }}
            >
              <h3
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#70757B",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase" as const,
                  marginBottom: "14px",
                }}
              >
                Tech Stack
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {cs.techStack.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      background: "#131A21",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "5px",
                      padding: "5px 12px",
                      fontSize: "12px",
                      color: "#C5C9CE",
                      fontWeight: 500,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Other case studies */}
            <div
              style={{
                background: "#0D1217",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "10px",
                padding: "22px",
              }}
            >
              <h3
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#70757B",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase" as const,
                  marginBottom: "14px",
                }}
              >
                Other Case Studies
              </h3>
              {caseStudies
                .filter((c) => c.slug !== cs.slug)
                .map((other, i) => (
                  <Link
                    key={i}
                    href={`/case-studies/${other.slug}`}
                    style={{
                      display: "block",
                      padding: "10px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                      textDecoration: "none",
                    }}
                  >
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#C5C9CE", marginBottom: "3px" }}>
                      {other.title}
                    </div>
                    <div style={{ fontSize: "11px", color: "#70757B" }}>{other.tag}</div>
                  </Link>
                ))}
            </div>

            {/* CTA */}
            <Link
              href="/contact"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                background: "#D6A126",
                color: "#070A0D",
                fontWeight: 700,
                fontSize: "13px",
                padding: "13px 20px",
                borderRadius: "8px",
                textDecoration: "none",
              }}
            >
              Start a Similar Project <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 800px) {
          .cs-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
