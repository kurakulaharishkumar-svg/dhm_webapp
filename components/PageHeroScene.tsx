"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";

const ThreeScene = dynamic(() => import("@/components/ThreeScene"), {
  ssr: false,
});

export default function PageHeroScene() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="page-hero-scene" aria-hidden="true">
      <ThreeScene />
      <motion.div
        className="page-hero-orbit-card"
        initial={reduceMotion ? false : { opacity: 0, y: 18, rotateX: -12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="page-hero-orbit-dot" />
        <span>DESIGN</span>
        <span className="page-hero-orbit-divider" />
        <span>BUILD</span>
        <span className="page-hero-orbit-divider" />
        <span>SCALE</span>
      </motion.div>
    </div>
  );
}
