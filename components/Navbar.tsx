"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/data";

function isRouteActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/portfolio") {
    return pathname.startsWith("/portfolio") || pathname.startsWith("/case-studies");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050606]/85 backdrop-blur-md border-b border-white/[0.08]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-[74px] max-w-[1260px] items-center justify-between px-6 md:px-8"
        >
          {/* Left: DHM SOLUTIONS Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 flex-shrink-0 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative h-9 w-9 flex-shrink-0">
              <Image
                src="/dhm-logo.png"
                alt="DHM Solutions mark"
                fill
                sizes="36px"
                className="object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <span className="font-display text-[13px] font-semibold tracking-[0.16em] text-[#F5F5F0] uppercase">
              DHM SOLUTIONS
            </span>
          </Link>

          {/* Center/Right: Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = isRouteActive(pathname, link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    active
                      ? "text-[#F5F5F0]"
                      : "text-[#8D9090] hover:text-[#F5F5F0]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] rounded-full bg-[#F2B705]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right: Start a Project CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="btn-gold group inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-[#050606]"
            >
              <span>Start a Project</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-white/10 bg-[#0D0F0F]/80 p-2.5 text-[#F5F5F0] transition-colors hover:border-[#F2B705]/40"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-[#050606]/95 backdrop-blur-xl lg:hidden pt-24 px-6 pb-8"
          >
            <div className="flex flex-col border-t border-white/10">
              {navLinks.map((link, index) => {
                const active = isRouteActive(pathname, link.href);
                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-4 border-b border-white/[0.08] text-[16px] font-medium transition-colors ${
                        active ? "text-[#F2B705]" : "text-[#F5F5F0]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F2B705]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-gold mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold"
            >
              <span>Start a Project</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
