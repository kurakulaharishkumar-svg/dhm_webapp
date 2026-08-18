"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import InnerPageHero from "@/components/InnerPageHero";
import { TiltCard, GlowCard } from "@/components/TiltCard";
import { Mail, Phone, MapPin, Clock, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

const inputStyle = {
  width: "100%",
  background: "#0D1217",
  border: "1px solid rgba(255,255,255,0.10)",
  borderRadius: "8px",
  padding: "13px 16px",
  fontSize: "13.5px",
  color: "#F5F5F5",
  outline: "none",
  fontFamily: "inherit",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

const labelStyle = {
  display: "block",
  fontSize: "12px",
  fontWeight: 600,
  color: "#9FA3A8",
  marginBottom: "7px",
  letterSpacing: "0.04em",
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      {/* ── 3D Animated Hero ───────────────────────────────────────── */}
      <InnerPageHero
        tag="GET IN TOUCH"
        titlePrefix="Let's Talk About"
        titleHighlight="Your Project"
        description="Have an ambitious idea, a technical challenge, or looking for an experienced technology partner? We'd love to hear from you."
      />

      {/* ── Main Content ──────────────────────────────────────────── */}
      <section style={{ background: "#070A0D", padding: "72px 32px 96px" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 420px",
            gap: "56px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* ── Left: Form with GlowCard ────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <GlowCard style={{ padding: "36px" }}>
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#F5F5F5",
                  marginBottom: "24px",
                }}
              >
                Send us a Message
              </h2>

              {/* Success state */}
              {success ? (
                <div
                  style={{
                    background: "rgba(34,197,94,0.07)",
                    border: "1px solid rgba(34,197,94,0.25)",
                    borderRadius: "12px",
                    padding: "36px 24px",
                    textAlign: "center",
                  }}
                >
                  <CheckCircle size={48} color="#22C55E" style={{ margin: "0 auto 16px" }} />
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "#F5F5F5",
                      marginBottom: "10px",
                    }}
                  >
                    Message Sent Successfully!
                  </h3>
                  <p style={{ fontSize: "14px", color: "#9FA3A8", lineHeight: 1.65, maxWidth: "400px", margin: "0 auto" }}>
                    Thank you! We&apos;ve received your message at <strong>dhmsolutions9@gmail.com</strong> and will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
                    }}
                    style={{
                      marginTop: "24px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "8px",
                      color: "#F5F5F5",
                      fontSize: "13px",
                      fontWeight: 600,
                      padding: "10px 20px",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      transition: "all 0.2s",
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {/* Global error message */}
                  {error && (
                    <div
                      style={{
                        background: "rgba(239,68,68,0.08)",
                        border: "1px solid rgba(239,68,68,0.25)",
                        borderRadius: "8px",
                        padding: "12px 16px",
                        fontSize: "13px",
                        color: "#FCA5A5",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <AlertCircle size={16} color="#EF4444" style={{ flexShrink: 0 }} />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Name + Email row */}
                  <div
                    style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
                    className="form-row"
                  >
                    <div>
                      <label htmlFor="contact-name" style={labelStyle}>
                        Full Name <span style={{ color: "#D6A126" }}>*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        required
                        style={inputStyle}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = "rgba(214,161,38,0.5)";
                          e.currentTarget.style.boxShadow = "0 0 12px rgba(214,161,38,0.15)";
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" style={labelStyle}>
                        Email Address <span style={{ color: "#D6A126" }}>*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        required
                        style={inputStyle}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = "rgba(214,161,38,0.5)";
                          e.currentTarget.style.boxShadow = "0 0 12px rgba(214,161,38,0.15)";
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                    </div>
                  </div>

                  {/* Phone + Service row */}
                  <div
                    style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
                    className="form-row"
                  >
                    <div>
                      <label htmlFor="contact-phone" style={labelStyle}>
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 82473 11540"
                        style={inputStyle}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = "rgba(214,161,38,0.5)";
                          e.currentTarget.style.boxShadow = "0 0 12px rgba(214,161,38,0.15)";
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-service" style={labelStyle}>
                        Service Interested In
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        style={{
                          ...inputStyle,
                          cursor: "pointer",
                          appearance: "none" as const,
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239FA3A8' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 14px center",
                          paddingRight: "36px",
                        }}
                      >
                        <option value="" style={{ background: "#0D1217" }}>
                          Select a service
                        </option>
                        <option value="Web Development" style={{ background: "#0D1217" }}>Web Development</option>
                        <option value="Mobile App Development" style={{ background: "#0D1217" }}>Mobile App Development</option>
                        <option value="AI & Automation" style={{ background: "#0D1217" }}>AI & Automation</option>
                        <option value="Cloud Solutions" style={{ background: "#0D1217" }}>Cloud Solutions</option>
                        <option value="UI/UX Design" style={{ background: "#0D1217" }}>UI/UX Design</option>
                        <option value="E-Commerce Solutions" style={{ background: "#0D1217" }}>E-Commerce Solutions</option>
                        <option value="Digital Marketing" style={{ background: "#0D1217" }}>Digital Marketing</option>
                        <option value="Branding & Design" style={{ background: "#0D1217" }}>Branding & Design</option>
                        <option value="Other" style={{ background: "#0D1217" }}>Other / Not Sure</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" style={labelStyle}>
                      Message <span style={{ color: "#D6A126" }}>*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your project, your goals, and any specific requirements..."
                      required
                      style={{
                        ...inputStyle,
                        resize: "vertical",
                        minHeight: "140px",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(214,161,38,0.5)";
                        e.currentTarget.style.boxShadow = "0 0 12px rgba(214,161,38,0.15)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      background: loading
                        ? "rgba(214,161,38,0.5)"
                        : "linear-gradient(135deg, #D6A126 0%, #E5B43B 100%)",
                      color: "#070A0D",
                      fontWeight: 700,
                      fontSize: "14px",
                      padding: "14px 24px",
                      borderRadius: "8px",
                      border: "none",
                      cursor: loading ? "not-allowed" : "pointer",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      boxShadow: "0 4px 20px rgba(214,161,38,0.25)",
                      letterSpacing: "0.01em",
                      fontFamily: "inherit",
                    }}
                  >
                    {loading ? (
                      <>
                        <span
                          style={{
                            width: "15px",
                            height: "15px",
                            border: "2px solid rgba(7,10,13,0.4)",
                            borderTopColor: "#070A0D",
                            borderRadius: "50%",
                            display: "inline-block",
                            animation: "spin 0.7s linear infinite",
                          }}
                        />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message <ArrowRight size={15} />
                      </>
                    )}
                  </button>

                  <p style={{ fontSize: "11.5px", color: "#70757B", textAlign: "center", marginTop: "4px" }}>
                    ⚡ We typically respond within 24 hours on business days.
                  </p>
                </form>
              )}
            </GlowCard>
          </motion.div>

          {/* ── Right: Contact Info with 3D Tilt ─────────────────── */}
          <motion.div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#F5F5F5",
                marginBottom: "8px",
              }}
            >
              Contact Information
            </h2>

            {[
              {
                icon: Phone,
                label: "Phone",
                value: "+91 82473 11540",
                href: "tel:+918247311540",
              },
              {
                icon: Mail,
                label: "Email",
                value: "dhmsolutions9@gmail.com",
                href: "mailto:dhmsolutions9@gmail.com",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Vizianagaram, Andhra Pradesh, India",
                href: "#",
              },
              {
                icon: Clock,
                label: "Business Hours",
                value: "Mon – Sat, 9 AM – 7 PM IST",
                href: null,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <TiltCard key={i} delay={i * 0.08}>
                  <GlowCard
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                      padding: "18px 20px",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        flexShrink: 0,
                        background: "rgba(214,161,38,0.08)",
                        border: "1px solid rgba(214,161,38,0.18)",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 12px rgba(214,161,38,0.1)",
                      }}
                    >
                      <Icon size={16} color="#D6A126" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "10px",
                          fontWeight: 600,
                          color: "#70757B",
                          textTransform: "uppercase" as const,
                          letterSpacing: "0.12em",
                          marginBottom: "3px",
                        }}
                      >
                        {item.label}
                      </div>
                      {item.href && item.href !== "#" ? (
                        <a
                          href={item.href}
                          style={{
                            fontSize: "13.5px",
                            color: "#C5C9CE",
                            fontWeight: 500,
                            textDecoration: "none",
                            transition: "color 0.2s",
                          }}
                          className="hover:text-[#D6A126]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div style={{ fontSize: "13.5px", color: "#C5C9CE", fontWeight: 500 }}>
                          {item.value}
                        </div>
                      )}
                    </div>
                  </GlowCard>
                </TiltCard>
              );
            })}

            {/* Separator */}
            <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "8px 0" }} />

            {/* Founders quick links */}
            <GlowCard style={{ padding: "20px" }}>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#70757B",
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.12em",
                  marginBottom: "12px",
                }}
              >
                Reach a Founder Directly
              </p>
              {[
                { name: "Devendra Lenka", email: "devendralenka26@gmail.com" },
                { name: "Harish Kumar", email: "kurakulaharishkumar@gmail.com" },
                { name: "Meghnadh", email: "meghanadhpotupureddi2006@gmail.com" },
              ].map((f, i) => (
                <a
                  key={i}
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${f.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 0",
                    borderBottom:
                      i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    textDecoration: "none",
                  }}
                  className="group"
                >
                  <span style={{ fontSize: "12.5px", color: "#C5C9CE" }} className="group-hover:text-white transition-colors">
                    {f.name}
                  </span>
                  <span style={{ fontSize: "11px", color: "#D6A126" }} className="group-hover:translate-x-1 transition-transform">
                    Email ↗
                  </span>
                </a>
              ))}
            </GlowCard>

            {/* Portfolio CTA */}
            <GlowCard
              style={{
                background: "rgba(214,161,38,0.06)",
                border: "1px solid rgba(214,161,38,0.22)",
                padding: "20px",
                textAlign: "center",
              }}
            >
              <p style={{ fontSize: "13px", color: "#9FA3A8", marginBottom: "10px" }}>
                Want to see examples of what we build?
              </p>
              <Link
                href="/portfolio"
                style={{
                  fontSize: "12.5px",
                  fontWeight: 700,
                  color: "#D6A126",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                }}
                className="gold-link"
              >
                View Our Portfolio <ArrowRight size={13} />
              </Link>
            </GlowCard>
          </motion.div>
        </div>
      </section>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
