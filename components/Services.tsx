import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section
      style={{
        background: "#070A0D",
        padding: "40px 32px 44px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section header */}
        <div className="text-center mb-7">
          <p className="section-label mb-2">WHAT WE DO</p>
          <h2
            className="font-bold"
            style={{
              fontSize: "clamp(24px, 3vw, 32px)",
              color: "#F5F5F5",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              marginBottom: "10px",
            }}
          >
            Our Services
          </h2>
          <p style={{ fontSize: "13px", color: "#9FA3A8" }}>
            End-to-end digital solutions to help your business grow.
          </p>
        </div>

        {/* 4×2 Grid — exactly 4 columns on desktop */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "10px" }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="card-hover group"
                style={{
                  background: "#0C1014",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "18px 18px 20px",
                  cursor: "pointer",
                }}
              >
                {/* Icon wrapper */}
                <div
                  className="mb-3 transition-transform duration-200 group-hover:scale-110"
                  style={{
                    width: "36px",
                    height: "36px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(214,161,38,0.10)",
                    border: "1px solid rgba(214,161,38,0.15)",
                    borderRadius: "7px",
                    color: "#D6A126",
                  }}
                >
                  <Icon size={17} strokeWidth={1.6} />
                </div>

                {/* Title */}
                <h3
                  className="font-semibold mb-2"
                  style={{
                    fontSize: "13.5px",
                    color: "#D6A126",
                    letterSpacing: "0.005em",
                    lineHeight: 1.3,
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: "12px",
                    color: "#70757B",
                    lineHeight: 1.62,
                  }}
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* View All link */}
        <div className="text-center mt-5">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-medium gold-link"
            style={{ fontSize: "13px", color: "#D6A126" }}
          >
            View All Services
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
