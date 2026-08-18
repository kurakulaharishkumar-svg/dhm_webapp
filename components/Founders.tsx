"use client";

import Image from "next/image";
import { Link2, GitBranch, Mail } from "lucide-react";
import { founders } from "@/lib/data";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Founders() {
  return (
    <section
      style={{
        background: "#070A0D",
        padding: "4px 32px 44px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section header */}
        <RevealOnScroll direction="up">
          <div className="text-center mb-8">
            <p className="section-label mb-2">OUR TEAM</p>
            <h2
              className="font-bold"
              style={{
                fontSize: "clamp(24px, 3vw, 34px)",
                color: "#F5F5F5",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Meet The Founders
            </h2>
          </div>
        </RevealOnScroll>

        {/* 3-column grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: "12px" }}
        >
          {founders.map((founder, i) => (
            <RevealOnScroll key={founder.name} delay={i * 120} direction="up">
              <div
                style={{
                  background: "#0C1014",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "16px",
                  transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(214,161,38,0.28)";
                  el.style.boxShadow = "0 6px 28px rgba(214,161,38,0.08)";
                  el.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.08)";
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                }}
              >
                {/* Profile Photo */}
                <div
                  className="flex-shrink-0 relative overflow-hidden"
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "7px",
                    border: "1.5px solid rgba(214,161,38,0.3)",
                    background: "#0D1217",
                    transition: "border-color 0.25s",
                  }}
                >
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover object-top transition-transform duration-400 hover:scale-105"
                    sizes="72px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-semibold"
                    style={{
                      fontSize: "14px",
                      color: "#D6A126",
                      lineHeight: 1.3,
                      marginBottom: "2px",
                    }}
                  >
                    {founder.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "11.5px",
                      color: "#70757B",
                      marginBottom: "10px",
                      lineHeight: 1.4,
                    }}
                  >
                    {founder.role}
                  </p>

                  {/* Social icons */}
                  <div className="flex items-center gap-2.5">
                    {[
                      { href: founder.linkedin, icon: Link2, label: "LinkedIn" },
                      { href: founder.github, icon: GitBranch, label: "GitHub" },
                      {
                        href: `https://mail.google.com/mail/?view=cm&fs=1&to=${founder.email}`,
                        icon: Mail,
                        label: "Email",
                      },
                    ].map(({ href, icon: Icon, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${founder.name} ${label}`}
                        style={{
                          color: "#9FA3A8",
                          transition: "color 0.2s, transform 0.2s",
                          display: "flex",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.color = "#D6A126";
                          (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.color = "#9FA3A8";
                          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                        }}
                      >
                        <Icon size={15} strokeWidth={1.6} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
