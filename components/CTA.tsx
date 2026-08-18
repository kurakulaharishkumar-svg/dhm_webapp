import Link from "next/link";
import { ArrowRight, Send } from "lucide-react";

export default function CTA() {
  return (
    <section
      style={{
        background: "#070A0D",
        padding: "4px 32px 40px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        <div
          className="flex flex-col sm:flex-row items-center gap-6"
          style={{
            background: "#0C1014",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: "10px",
            padding: "28px 32px",
          }}
        >
          {/* Left: Icon */}
          <div
            className="flex-shrink-0 flex items-center justify-center"
            style={{
              width: "64px",
              height: "64px",
              background: "rgba(214,161,38,0.1)",
              border: "1px solid rgba(214,161,38,0.2)",
              borderRadius: "12px",
              color: "#D6A126",
            }}
          >
            <Send size={28} strokeWidth={1.4} />
          </div>

          {/* Center: Text */}
          <div className="flex-1 text-center sm:text-left">
            <h2
              className="font-bold"
              style={{
                fontSize: "clamp(18px, 2.5vw, 24px)",
                color: "#F5F5F5",
                letterSpacing: "-0.01em",
                marginBottom: "6px",
              }}
            >
              Have a project in mind?
            </h2>
            <p style={{ fontSize: "13px", color: "#9FA3A8" }}>
              Let&apos;s discuss your idea and build something amazing together.
            </p>
          </div>

          {/* Right: Button */}
          <div className="flex-shrink-0">
            <Link
              href="/contact"
              className="flex items-center gap-2 font-semibold transition-all duration-200 hover:brightness-110 hover:gap-3"
              style={{
                background: "#D6A126",
                color: "#070A0D",
                fontSize: "13.5px",
                padding: "12px 24px",
                borderRadius: "7px",
                whiteSpace: "nowrap",
              }}
            >
              Get a Free Quote
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
