"use client";

import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/data";

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com", Icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com", Icon: GitHubIcon },
  { label: "Instagram", href: "https://www.instagram.com", Icon: InstagramIcon },
  { label: "YouTube", href: "https://www.youtube.com", Icon: YouTubeIcon },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#050606] px-6 sm:px-8 py-14 sm:py-16">
      <div className="mx-auto max-w-[1260px]">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          {/* Brand + Location */}
          <div className="flex flex-col gap-2.5">
            <Link href="/" className="inline-flex items-center gap-3 w-fit">
              <div className="relative h-8 w-8 flex-shrink-0">
                <Image
                  src="/dhm-logo.png"
                  alt="DHM Solutions"
                  fill
                  sizes="32px"
                  className="object-contain mix-blend-screen"
                />
              </div>
              <span className="font-display text-[13px] font-semibold tracking-[0.16em] text-[#F5F5F0] uppercase">
                DHM SOLUTIONS
              </span>
            </Link>
            <p className="text-[13px] text-[#8D9090]">
              Vizianagaram, Andhra Pradesh, India
            </p>
          </div>

          {/* Minimal Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] font-medium text-[#8D9090] transition-colors duration-200 hover:text-[#F5F5F0]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0D0F0F] text-[#8D9090] transition-all duration-200 hover:border-[#F2B705]/40 hover:text-[#F2B705]"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 border-t border-white/[0.07] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#8D9090]/75">
          <p>© {new Date().getFullYear()} DHM Solutions. All rights reserved.</p>
          <p className="text-[#8D9090]/60">
            AI • Software • Automation • Digital Products
          </p>
        </div>
      </div>
    </footer>
  );
}
