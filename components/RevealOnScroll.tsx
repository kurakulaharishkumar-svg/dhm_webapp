"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
  style?: React.CSSProperties;
}

export default function RevealOnScroll({
  children,
  delay = 0,
  direction = "up",
  className,
  style,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const initial: React.CSSProperties = {
    opacity: 0,
    transform:
      direction === "up"
        ? "translateY(32px)"
        : direction === "left"
        ? "translateX(-32px)"
        : direction === "right"
        ? "translateX(32px)"
        : "none",
  };

  const final: React.CSSProperties = {
    opacity: 1,
    transform: "translate(0,0)",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        transition: "opacity 0.7s ease, transform 0.7s ease",
        ...(visible ? final : initial),
      }}
    >
      {children}
    </div>
  );
}
