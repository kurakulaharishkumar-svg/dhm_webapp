"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(7,10,13,0.96)"
            : "rgba(7,10,13,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          height: "70px",
        }}
      >
        <div
          className="mx-auto flex items-center justify-between h-full"
          style={{ maxWidth: "1260px", padding: "0 32px" }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div
              className="flex items-center justify-center font-black text-xl"
              style={{
                width: "36px",
                height: "36px",
                background: "#D6A126",
                color: "#070A0D",
                borderRadius: "6px",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              D
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-bold text-white"
                style={{ fontSize: "14px", letterSpacing: "0.01em" }}
              >
                DHM
              </span>
              <span
                style={{
                  fontSize: "8px",
                  color: "#9FA3A8",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                TECHNOLOGIES
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.label)}
                  className="relative flex items-center gap-0.5 transition-colors duration-200"
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: isActive ? "#D6A126" : "#C5C9CE",
                    letterSpacing: "0.01em",
                  }}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown size={12} style={{ marginTop: "1px" }} />
                  )}
                  {isActive && (
                    <span
                      className="absolute"
                      style={{
                        bottom: "-6px",
                        left: 0,
                        right: 0,
                        height: "1.5px",
                        background: "#D6A126",
                        borderRadius: "1px",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Get a Quote Button */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="flex items-center gap-2 font-semibold transition-all duration-200 hover:brightness-110"
              style={{
                background: "#D6A126",
                color: "#070A0D",
                fontSize: "12px",
                padding: "8px 16px",
                borderRadius: "6px",
                letterSpacing: "0.01em",
              }}
            >
              Get a Quote
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex flex-col"
          style={{
            background: "rgba(7,10,13,0.97)",
            backdropFilter: "blur(16px)",
            paddingTop: "80px",
          }}
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => {
                  setActiveLink(link.label);
                  setMobileOpen(false);
                }}
                className="flex items-center justify-between py-3 border-b"
                style={{
                  borderColor: "rgba(255,255,255,0.06)",
                  color: activeLink === link.label ? "#D6A126" : "#C5C9CE",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={16} />}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-4 flex items-center justify-center gap-2 font-semibold"
              style={{
                background: "#D6A126",
                color: "#070A0D",
                fontSize: "14px",
                padding: "12px 20px",
                borderRadius: "6px",
              }}
            >
              Get a Quote <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
