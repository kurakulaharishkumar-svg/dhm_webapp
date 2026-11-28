"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { TiltCard, GlowCard } from "@/components/TiltCard";
import { blogPosts } from "@/lib/data";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BlogPage() {
  return (
    <PageWrapper>
      {/* ── 3D Animated Hero ───────────────────────────────────────── */}
      <InnerPageHero
        tag="INSIGHTS & PERSPECTIVES"
        titlePrefix="The DHM"
        titleHighlight="Blog"
        description="Practical insights on engineering, software architecture, AI automations, and modern design — written by our team for founders and builders."
      />

      {/* ── Blog Grid with 3D Tilt ────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "64px 32px 96px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {/* Featured post */}
          {blogPosts.length > 0 && (
            <motion.div
              style={{ marginBottom: "48px" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "#D6A126",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase" as const,
                  marginBottom: "16px",
                }}
              >
                Featured Post
              </p>
              <Link
                href={`/blog/${blogPosts[0].slug}`}
                style={{ textDecoration: "none", display: "block" }}
              >
                <TiltCard delay={0.1}>
                  <GlowCard style={{ padding: 0, overflow: "hidden" }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 360px",
                      }}
                      className="featured-post-grid"
                    >
                      {/* Content */}
                      <div style={{ padding: "48px 40px" }}>
                        <span
                          style={{
                            background: "rgba(214,161,38,0.12)",
                            border: "1px solid rgba(214,161,38,0.25)",
                            borderRadius: "4px",
                            padding: "3px 10px",
                            fontSize: "10px",
                            fontWeight: 700,
                            color: "#D6A126",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase" as const,
                            display: "inline-block",
                            marginBottom: "18px",
                          }}
                        >
                          {blogPosts[0].category}
                        </span>
                        <h2
                          style={{
                            fontSize: "clamp(20px, 2.2vw, 28px)",
                            fontWeight: 800,
                            color: "#F5F5F5",
                            letterSpacing: "-0.02em",
                            lineHeight: 1.25,
                            marginBottom: "14px",
                          }}
                        >
                          {blogPosts[0].title}
                        </h2>
                        <p
                          style={{
                            fontSize: "14px",
                            color: "#9FA3A8",
                            lineHeight: 1.7,
                            marginBottom: "24px",
                          }}
                        >
                          {blogPosts[0].excerpt}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "16px",
                            fontSize: "11px",
                            color: "#70757B",
                            marginBottom: "20px",
                          }}
                        >
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <User size={11} /> {blogPosts[0].author}
                          </span>
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <Calendar size={11} /> {formatDate(blogPosts[0].date)}
                          </span>
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <Clock size={11} /> {blogPosts[0].readTime}
                          </span>
                        </div>
                        <span
                          className="gold-link inline-flex items-center gap-1.5"
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "#D6A126",
                          }}
                        >
                          Read Article <ArrowRight size={13} />
                        </span>
                      </div>
                      {/* Featured post image panel */}
                      <div
                        style={{
                          position: "relative",
                          borderLeft: "1px solid rgba(255,255,255,0.05)",
                          overflow: "hidden",
                          minHeight: "260px",
                        }}
                      >
                        {blogPosts[0].image ? (
                          <Image
                            src={blogPosts[0].image}
                            alt={blogPosts[0].title}
                            fill
                            style={{ objectFit: "cover", opacity: 0.85 }}
                            sizes="360px"
                          />
                        ) : (
                          <>
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(135deg, #0C1014 0%, #131A21 100%)",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "radial-gradient(ellipse at 50% 50%, rgba(214,161,38,0.08) 0%, transparent 70%)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "96px",
                                  fontWeight: 900,
                                  color: "rgba(214,161,38,0.12)",
                                  letterSpacing: "-0.05em",
                                  lineHeight: 1,
                                }}
                              >
                                {blogPosts[0].title.charAt(0)}
                              </span>
                            </div>
                          </>
                        )}
                        {/* subtle gradient overlay at bottom */}
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background:
                              "linear-gradient(to top, rgba(7,10,13,0.45) 0%, transparent 60%)",
                          }}
                        />
                      </div>
                    </div>
                  </GlowCard>
                </TiltCard>
              </Link>
            </motion.div>
          )}

          {/* Remaining posts grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
            }}
            className="blog-grid"
          >
            {blogPosts.slice(1).map((post, i) => (
              <Link
                key={i}
                href={`/blog/${post.slug}`}
                style={{ textDecoration: "none" }}
              >
                <TiltCard delay={i * 0.1}>
                  <GlowCard style={{ padding: 0, overflow: "hidden" }}>
                    {/* Top image / accent */}
                    <div
                      style={{
                        height: "160px",
                        position: "relative",
                        overflow: "hidden",
                        borderBottom: "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      {post.image ? (
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          style={{ objectFit: "cover", opacity: 0.85 }}
                          sizes="(max-width: 900px) 50vw, 33vw"
                        />
                      ) : (
                        <>
                          <div
                            style={{
                              position: "absolute",
                              inset: 0,
                              background: "linear-gradient(135deg, #0C1014 0%, #131A21 100%)",
                            }}
                          />
                          <div
                            style={{
                              position: "absolute",
                              inset: 0,
                              background:
                                "radial-gradient(circle at 50% 50%, rgba(214,161,38,0.07) 0%, transparent 70%)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "52px",
                                fontWeight: 900,
                                color: "rgba(214,161,38,0.14)",
                              }}
                            >
                              {post.title.charAt(0)}
                            </span>
                          </div>
                        </>
                      )}
                      {/* subtle gradient overlay */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top, rgba(7,10,13,0.55) 0%, transparent 60%)",
                        }}
                      />
                    </div>
                    <div style={{ padding: "22px" }}>
                      <span
                        style={{
                          background: "rgba(214,161,38,0.10)",
                          border: "1px solid rgba(214,161,38,0.20)",
                          borderRadius: "3px",
                          padding: "2px 8px",
                          fontSize: "9.5px",
                          fontWeight: 700,
                          color: "#D6A126",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase" as const,
                          display: "inline-block",
                          marginBottom: "12px",
                        }}
                      >
                        {post.category}
                      </span>
                      <h3
                        style={{
                          fontSize: "15px",
                          fontWeight: 700,
                          color: "#F5F5F5",
                          lineHeight: 1.35,
                          marginBottom: "10px",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {post.title}
                      </h3>
                      <p
                        style={{
                          fontSize: "12.5px",
                          color: "#9FA3A8",
                          lineHeight: 1.65,
                          marginBottom: "16px",
                        }}
                      >
                        {post.excerpt}
                      </p>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          fontSize: "10.5px",
                          color: "#70757B",
                          borderTop: "1px solid rgba(255,255,255,0.05)",
                          paddingTop: "12px",
                        }}
                      >
                        <span>{formatDate(post.date)}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </GlowCard>
                </TiltCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .blog-grid { grid-template-columns: 1fr 1fr !important; }
          .featured-post-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 580px) {
          .blog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
