"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import PageHeroScene from "@/components/PageHeroScene";

export default function PremiumPage({
  children,
  showHeroScene = true,
}: {
  children: React.ReactNode;
  showHeroScene?: boolean;
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    if (reduceMotion || !pageRef.current) return;

    const sections = Array.from(pageRef.current.querySelectorAll(":scope > section"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("premium-section-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8%" }
    );

    sections.slice(1).forEach((section) => {
      section.classList.add("premium-section-pending");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathname, reduceMotion]);

  return (
    <motion.div
      key={pathname}
      ref={pageRef}
      className="premium-page"
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="premium-ambient" aria-hidden="true">
        <span className="premium-orb premium-orb-one" />
        <span className="premium-orb premium-orb-two" />
        <span className="premium-grid" />
      </div>
      {showHeroScene && <PageHeroScene />}
      {children}
    </motion.div>
  );
}
