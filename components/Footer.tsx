"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Globe,
  Hash,
  AtSign,
  ExternalLink,
  Link2,
  ArrowUp,
} from "lucide-react";
import {
  footerQuickLinks,
  footerServiceLinks,
  footerCompanyLinks,
  footerContactItems,
} from "@/lib/data";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      style={{
        background: "#060809",
        borderTop: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Main footer grid */}
      <div
        className="mx-auto"
        style={{ maxWidth: "1260px", padding: "48px 32px 32px" }}
      >
        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "32px",
          }}
        >
          {/* Column 1: Brand */}
          <div style={{ gridColumn: "span 1" }}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  background: "#D6A126",
                  color: "#070A0D",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "5px",
                  fontWeight: 900,
                  fontSize: "16px",
                }}
              >
                D
              </div>
              <div className="flex flex-col leading-none">
                <span
                  style={{ fontSize: "13px", fontWeight: 700, color: "#F5F5F5" }}
                >
                  DHM
                </span>
                <span
                  style={{
                    fontSize: "7px",
                    color: "#9FA3A8",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                  }}
                >
                  TECHNOLOGIES
                </span>
              </div>
            </Link>

            <p
              style={{
                fontSize: "12px",
                color: "#70757B",
                lineHeight: 1.7,
                marginBottom: "20px",
              }}
            >
              We build intelligent digital solutions that empower businesses,
              automate processes and accelerate growth.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 flex-wrap">
              {[
                { icon: Globe, label: "Website", href: "#" },
                { icon: Hash, label: "Instagram", href: "#" },
                { icon: Link2, label: "LinkedIn", href: "#" },
                { icon: AtSign, label: "Twitter", href: "#" },
                { icon: ExternalLink, label: "GitHub", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="transition-all duration-200 hover:scale-110"
                  style={{ color: "#70757B" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#D6A126")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#70757B")
                  }
                >
                  <Icon size={16} strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <FooterColumn title="Quick Links" links={footerQuickLinks} />

          {/* Column 3: Services */}
          <FooterColumn title="Services" links={footerServiceLinks} />

          {/* Column 4: Company */}
          <FooterColumn title="Company" links={footerCompanyLinks} />

          {/* Column 5: Contact */}
          <div>
            <h4
              className="font-semibold mb-4"
              style={{ fontSize: "13px", color: "#F5F5F5" }}
            >
              Contact Us
            </h4>
            <ul className="flex flex-col gap-3">
              {footerContactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="flex items-start gap-2.5 group"
                    >
                      <Icon
                        size={13}
                        strokeWidth={1.8}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: "#D6A126" }}
                      />
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#70757B",
                          lineHeight: 1.5,
                          transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLElement).style.color =
                            "#9FA3A8")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLElement).style.color =
                            "#70757B")
                        }
                      >
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        className="mx-auto"
        style={{ maxWidth: "1260px", padding: "0 32px" }}
      >
        <div
          style={{ height: "1px", background: "rgba(255,255,255,0.06)" }}
        />
      </div>

      {/* Bottom bar */}
      <div style={{ padding: "16px 32px" }}>
        <div
          className="mx-auto flex items-center justify-center"
          style={{ maxWidth: "1260px" }}
        >
          <p style={{ fontSize: "12px", color: "#50555C" }}>
            © 2025 DHM Technologies. All rights reserved.
          </p>
        </div>
      </div>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 flex items-center justify-center transition-all duration-300 hover:brightness-110 hover:scale-110"
          style={{
            width: "38px",
            height: "38px",
            background: "#D6A126",
            color: "#070A0D",
            borderRadius: "50%",
            boxShadow: "0 4px 16px rgba(214,161,38,0.35)",
            zIndex: 99,
          }}
        >
          <ArrowUp size={16} strokeWidth={2.5} />
        </button>
      )}
    </footer>
  );
}

// ─── Reusable column component ─────────────────────────────────────────────

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4
        className="font-semibold mb-4"
        style={{ fontSize: "13px", color: "#F5F5F5" }}
      >
        {title}
      </h4>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              style={{
                fontSize: "12px",
                color: "#70757B",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#9FA3A8")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#70757B")
              }
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
