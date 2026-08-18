"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = leftRef.current;
    const el2 = rightRef.current;
    if (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      requestAnimationFrame(() => {
        el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    }
    if (el2) {
      el2.style.opacity = "0";
      el2.style.transform = "translateX(20px)";
      setTimeout(() => {
        el2.style.transition = "opacity 0.7s ease, transform 0.7s ease";
        el2.style.opacity = "1";
        el2.style.transform = "translateX(0)";
      }, 200);
    }
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background: "#070A0D",
        paddingTop: "94px",  /* account for fixed nav height */
        paddingBottom: "0px",
      }}
    >
      {/* Ambient gold glow behind image area */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "60px",
          right: "0",
          width: "56%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 75% 20%, rgba(214,161,38,0.055) 0%, transparent 60%)",
        }}
      />

      <div
        className="mx-auto flex flex-col lg:flex-row items-stretch"
        style={{ maxWidth: "1260px", padding: "0 32px", gap: "28px" }}
      >
        {/* ── Left Content ──────────────────────────── */}
        <div
          ref={leftRef}
          className="flex flex-col justify-center"
          style={{
            flex: "0 0 43%",
            paddingBottom: "44px",
            paddingTop: "20px",
            opacity: 0,
          }}
        >
          {/* Eyebrow pill */}
          <div
            className="inline-flex items-center mb-5 self-start"
            style={{
              border: "1px solid rgba(214,161,38,0.40)",
              borderRadius: "4px",
              padding: "5px 11px",
            }}
          >
            <span
              style={{
                fontSize: "9.5px",
                fontWeight: 600,
                letterSpacing: "0.22em",
                color: "#D6A126",
                textTransform: "uppercase",
              }}
            >
              INNOVATE • AUTOMATE • ELEVATE
            </span>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: "clamp(40px, 4.5vw, 56px)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              marginBottom: "18px",
            }}
          >
            <span style={{ color: "#F5F5F5", display: "block" }}>
              Building Intelligent
            </span>
            <span style={{ color: "#D6A126", display: "block" }}>
              Digital Solutions
            </span>
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: "14px",
              color: "#9FA3A8",
              lineHeight: 1.65,
              marginBottom: "28px",
              maxWidth: "420px",
            }}
          >
            We help startups and businesses grow with modern websites,
            applications and smart software solutions that drive real results.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="flex items-center gap-2 font-semibold"
              style={{
                background: "#D6A126",
                color: "#070A0D",
                fontSize: "13px",
                padding: "10px 20px",
                borderRadius: "7px",
                letterSpacing: "0.01em",
                transition: "filter 0.2s, gap 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.filter = "brightness(1.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.filter = "brightness(1)";
              }}
            >
              Explore Services
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 font-medium"
              style={{
                background: "transparent",
                color: "#F5F5F5",
                fontSize: "13px",
                padding: "10px 20px",
                borderRadius: "7px",
                border: "1px solid rgba(255,255,255,0.20)",
                letterSpacing: "0.01em",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(214,161,38,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.20)";
              }}
            >
              Let&apos;s Talk
              <MessageCircle size={14} />
            </Link>
          </div>
        </div>

        {/* ── Right Image ───────────────────────────── */}
        <div
          ref={rightRef}
          className="relative flex-1 overflow-hidden"
          style={{
            borderRadius: "10px 10px 0 0",
            minHeight: "360px",
            maxHeight: "450px",
            opacity: 0,
          }}
        >
          <Image
            src="/images/hero-office.png"
            alt="DHM Technologies – Premium Technology Office"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 57vw"
          />
          {/* Left-edge fade so image blends into dark bg */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, #070A0D 0%, rgba(7,10,13,0.4) 22%, transparent 48%)",
            }}
          />
          {/* Bottom fade */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, #070A0D 0%, rgba(7,10,13,0.6) 12%, transparent 38%)",
            }}
          />
          {/* Top vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(7,10,13,0.35) 0%, transparent 30%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
