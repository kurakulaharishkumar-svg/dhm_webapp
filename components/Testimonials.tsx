"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Quote, BookOpen, ShoppingBag, CreditCard, Leaf } from "lucide-react";
import { testimonials, clientLogos } from "@/lib/data";

const clientIcons = [BookOpen, ShoppingBag, CreditCard, Leaf];

/* ── Floating Client Logo Card ───────────────────────────────────────────── */
function ClientCard({
  client,
  icon: Icon,
  index,
}: {
  client: (typeof clientLogos)[0];
  icon: React.ComponentType<{ size: number; strokeWidth: number; style?: React.CSSProperties }>;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px) scale(1.04)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(600px) rotateX(0) rotateY(0) translateZ(0) scale(1)";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: 0.2 + index * 0.1,
        type: "spring",
        stiffness: 120,
        damping: 14,
      }}
    >
      <div
        ref={cardRef}
        className="flex flex-col items-center justify-center gap-2"
        style={{
          background: "#0C1014",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "8px",
          padding: "18px 10px",
          transition: "transform 0.18s ease, box-shadow 0.18s ease, border-color 0.25s",
          cursor: "default",
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor =
            "rgba(214,161,38,0.25)";
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 4px 20px rgba(214,161,38,0.07)";
        }}
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.5,
            ease: "easeInOut",
          }}
        >
          <Icon size={18} strokeWidth={1.4} style={{ color: "#9FA3A8" }} />
        </motion.div>
        <span
          className="font-semibold"
          style={{
            fontSize: "14px",
            color: "#9FA3A8",
            letterSpacing: "0.01em",
          }}
        >
          {client.name}
        </span>
        {client.tagline && (
          <span
            style={{
              fontSize: "9px",
              color: "#4A4F56",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {client.tagline}
          </span>
        )}
      </div>
    </motion.div>
  );
}

/* ── Main Testimonials ───────────────────────────────────────────────────── */
export default function Testimonials() {
  const testimonial = testimonials[0];
  const quoteRef = useRef<HTMLDivElement>(null);

  return (
    <section style={{ background: "#070A0D", padding: "4px 32px 36px" }}>
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section label */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">WHAT OUR CLIENTS SAY</p>
        </motion.div>

        {/* Two-column layout */}
        <div
          className="flex flex-col lg:flex-row items-stretch"
          style={{ gap: "12px" }}
        >
          {/* Quote card – 3D floating */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -40, rotateY: -5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{ perspective: "1000px" }}
          >
            <motion.div
              ref={quoteRef}
              whileHover={{ rotateX: 1, rotateY: -1, scale: 1.005 }}
              transition={{ duration: 0.25 }}
              style={{
                background: "#0C1014",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                padding: "24px 26px",
                position: "relative",
                minHeight: "140px",
                overflow: "hidden",
                height: "100%",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Animated gradient sweep */}
              <motion.div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, rgba(214,161,38,0.05) 0%, transparent 50%)",
                  pointerEvents: "none",
                }}
                animate={{
                  background: [
                    "linear-gradient(135deg, rgba(214,161,38,0.05) 0%, transparent 50%)",
                    "linear-gradient(180deg, rgba(214,161,38,0.08) 0%, transparent 60%)",
                    "linear-gradient(225deg, rgba(214,161,38,0.05) 0%, transparent 50%)",
                    "linear-gradient(135deg, rgba(214,161,38,0.05) 0%, transparent 50%)",
                  ],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating quote mark */}
              <motion.div
                style={{
                  position: "absolute",
                  top: "14px",
                  left: "18px",
                  color: "rgba(214,161,38,0.22)",
                  lineHeight: 1,
                }}
                animate={{ y: [0, -5, 0], rotate: [0, 3, -3, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Quote size={40} fill="rgba(214,161,38,0.22)" strokeWidth={0} />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  fontSize: "13.5px",
                  color: "#C5C9CE",
                  lineHeight: 1.72,
                  marginBottom: "20px",
                  paddingTop: "24px",
                  fontStyle: "italic",
                }}
              >
                &ldquo;{testimonial.quote}&rdquo;
              </motion.p>

              <motion.div
                className="flex items-center gap-3"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {/* Avatar with 3D spin entrance */}
                <motion.div
                  initial={{ scale: 0, rotateY: -180 }}
                  whileInView={{ scale: 1, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.5,
                    type: "spring",
                    stiffness: 180,
                    damping: 12,
                  }}
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    background: "rgba(214,161,38,0.18)",
                    border: "1.5px solid rgba(214,161,38,0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#D6A126",
                    flexShrink: 0,
                  }}
                >
                  <motion.span
                    animate={{ boxShadow: [
                      "0 0 0 0 rgba(214,161,38,0.3)",
                      "0 0 0 5px rgba(214,161,38,0)",
                      "0 0 0 0 rgba(214,161,38,0.3)",
                    ]}}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {testimonial.author.charAt(0)}
                  </motion.span>
                </motion.div>
                <div>
                  <p
                    className="font-semibold"
                    style={{ fontSize: "13px", color: "#F5F5F5" }}
                  >
                    {testimonial.author}
                  </p>
                  <p style={{ fontSize: "11.5px", color: "#70757B" }}>
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Client logos grid (2×2) – 3D tilt cards */}
          <div className="grid grid-cols-2" style={{ gap: "10px", width: "330px" }}>
            {clientLogos.map((client, i) => (
              <ClientCard
                key={client.name}
                client={client}
                icon={clientIcons[i % clientIcons.length]}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
