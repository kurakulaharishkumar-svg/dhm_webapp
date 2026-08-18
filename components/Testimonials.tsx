import { Quote, BookOpen, ShoppingBag, CreditCard, Leaf } from "lucide-react";
import { testimonials, clientLogos } from "@/lib/data";

const clientIcons = [BookOpen, ShoppingBag, CreditCard, Leaf];

export default function Testimonials() {
  const testimonial = testimonials[0];

  return (
    <section
      style={{
        background: "#070A0D",
        padding: "4px 32px 36px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section label */}
        <div className="text-center mb-5">
          <p className="section-label">WHAT OUR CLIENTS SAY</p>
        </div>

        {/* Two-column layout */}
        <div
          className="flex flex-col lg:flex-row items-stretch"
          style={{ gap: "12px" }}
        >
          {/* ── Quote card ─────────────────────────── */}
          <div
            className="flex-1"
            style={{
              background: "#0C1014",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px",
              padding: "24px 26px",
              position: "relative",
              minHeight: "140px",
            }}
          >
            {/* Large decorative quote mark */}
            <div
              style={{
                position: "absolute",
                top: "14px",
                left: "18px",
                color: "rgba(214,161,38,0.22)",
                lineHeight: 1,
              }}
            >
              <Quote
                size={40}
                fill="rgba(214,161,38,0.22)"
                strokeWidth={0}
              />
            </div>

            <p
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
            </p>

            <div className="flex items-center gap-3">
              {/* Avatar initial */}
              <div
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
                {testimonial.author.charAt(0)}
              </div>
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
            </div>
          </div>

          {/* ── Client logos grid (2×2) ──────────────── */}
          <div
            className="grid grid-cols-2"
            style={{ gap: "10px", flex: "0 0 auto", width: "330px" }}
          >
            {clientLogos.map((client, i) => {
              const Icon = clientIcons[i % clientIcons.length];
              return (
                <div
                  key={client.name}
                  className="card-hover flex flex-col items-center justify-center gap-2"
                  style={{
                    background: "#0C1014",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "8px",
                    padding: "18px 10px",
                  }}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.4}
                    style={{ color: "#9FA3A8" }}
                  />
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
