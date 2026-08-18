import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.title} – DHM Solutions Blog`,
    description: post.excerpt,
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Very simple markdown-to-HTML converter for our blog content */
function renderMarkdown(content: string): string {
  return content
    // h2 headings
    .replace(/^## (.+)$/gm, '<h2 class="blog-h2">$1</h2>')
    // h3 headings
    .replace(/^### (.+)$/gm, '<h3 class="blog-h3">$1</h3>')
    // bold
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    // links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="blog-link">$1</a>')
    // paragraphs — split on blank lines
    .split(/\n\n+/)
    .map((block) => {
      if (block.startsWith("<h2") || block.startsWith("<h3")) return block;
      // numbered list
      if (/^\d+\. /.test(block.trim())) {
        const items = block
          .trim()
          .split("\n")
          .map((line) => line.replace(/^\d+\. /, ""))
          .map((line) => `<li>${line}</li>`)
          .join("");
        return `<ol class="blog-ol">${items}</ol>`;
      }
      return `<p class="blog-p">${block.trim().replace(/\n/g, "<br/>")}</p>`;
    })
    .join("\n");
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);
  const rendered = renderMarkdown(post.content);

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
            href="/blog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 500,
              color: "#9FA3A8",
            }}
          >
            <ArrowLeft size={13} /> Back to Blog
          </Link>
        </div>
      </div>

      {/* ── Article header ────────────────────────────────────────── */}
      <section
        style={{
          background: "#070A0D",
          padding: "60px 32px 48px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <span
            style={{
              background: "rgba(214,161,38,0.10)",
              border: "1px solid rgba(214,161,38,0.20)",
              borderRadius: "4px",
              padding: "4px 12px",
              fontSize: "10px",
              fontWeight: 700,
              color: "#D6A126",
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
              display: "inline-block",
              marginBottom: "20px",
            }}
          >
            {post.category}
          </span>
          <h1
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.025em",
              color: "#F5F5F5",
              marginBottom: "16px",
            }}
          >
            {post.title}
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "#9FA3A8",
              lineHeight: 1.7,
              marginBottom: "24px",
              maxWidth: "680px",
            }}
          >
            {post.excerpt}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", fontSize: "12px", color: "#70757B" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <User size={12} />
              <strong style={{ color: "#C5C9CE" }}>{post.author}</strong>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Calendar size={12} /> {formatDate(post.date)}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Clock size={12} /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* ── Article body ──────────────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "64px 32px 96px" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 260px",
            gap: "56px",
            alignItems: "start",
          }}
          className="blog-detail-grid"
        >
          {/* Article */}
          <article
            dangerouslySetInnerHTML={{ __html: rendered }}
            style={{ color: "#C5C9CE" }}
          />

          {/* Sidebar */}
          <aside style={{ display: "flex", flexDirection: "column", gap: "16px", position: "sticky", top: "90px" }}>
            {/* Author card */}
            <div
              style={{
                background: "#0D1217",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "10px",
                padding: "20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #D6A126, #B8891F)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#070A0D",
                    flexShrink: 0,
                  }}
                >
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#F5F5F5" }}>
                    {post.author}
                  </div>
                  <div style={{ fontSize: "11px", color: "#70757B" }}>DHM Solutions</div>
                </div>
              </div>
            </div>

            {/* More articles */}
            {otherPosts.length > 0 && (
              <div
                style={{
                  background: "#0D1217",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "10px",
                  padding: "20px",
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
                  More Articles
                </h3>
                {otherPosts.map((op, i) => (
                  <Link
                    key={i}
                    href={`/blog/${op.slug}`}
                    style={{
                      display: "block",
                      padding: "10px 0",
                      borderBottom:
                        i < otherPosts.length - 1
                          ? "1px solid rgba(255,255,255,0.05)"
                          : "none",
                      textDecoration: "none",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12.5px",
                        fontWeight: 600,
                        color: "#C5C9CE",
                        lineHeight: 1.4,
                        marginBottom: "4px",
                      }}
                    >
                      {op.title}
                    </div>
                    <div style={{ fontSize: "10.5px", color: "#70757B" }}>{op.readTime}</div>
                  </Link>
                ))}
              </div>
            )}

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
                fontSize: "12.5px",
                padding: "13px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                textAlign: "center" as const,
              }}
            >
              Work With Us <ArrowRight size={13} />
            </Link>
          </aside>
        </div>
      </section>

      <style>{`
        .blog-h2 {
          font-size: 22px;
          font-weight: 800;
          color: #F5F5F5;
          letter-spacing: -0.02em;
          margin: 40px 0 16px;
          line-height: 1.25;
        }
        .blog-h3 {
          font-size: 17px;
          font-weight: 700;
          color: #E8E9EA;
          margin: 28px 0 12px;
        }
        .blog-p {
          font-size: 15px;
          color: #C5C9CE;
          line-height: 1.82;
          margin-bottom: 18px;
        }
        .blog-ol {
          font-size: 15px;
          color: #C5C9CE;
          line-height: 1.75;
          margin: 16px 0 18px 22px;
        }
        .blog-ol li {
          margin-bottom: 8px;
        }
        .blog-link {
          color: #D6A126;
          text-decoration: underline;
          text-decoration-color: rgba(214,161,38,0.35);
        }
        .blog-link:hover {
          text-decoration-color: #D6A126;
        }
        @media (max-width: 800px) {
          .blog-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
