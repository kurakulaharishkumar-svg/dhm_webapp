import Image from "next/image";
import { Link2, GitBranch, Mail } from "lucide-react";
import { founders } from "@/lib/data";

export default function Founders() {
  return (
    <section
      style={{
        background: "#070A0D",
        padding: "4px 32px 44px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section header */}
        <div className="text-center mb-8">
          <p className="section-label mb-2">OUR TEAM</p>
          <h2
            className="font-bold"
            style={{
              fontSize: "clamp(24px, 3vw, 34px)",
              color: "#F5F5F5",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            Meet The Founders
          </h2>
        </div>

        {/* 3-column grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: "12px" }}
        >
          {founders.map((founder) => (
            <div
              key={founder.name}
              className="card-hover flex items-center gap-4"
              style={{
                background: "#0C1014",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                padding: "16px",
              }}
            >
              {/* Profile Photo – square */}
              <div
                className="flex-shrink-0 relative overflow-hidden"
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "7px",
                  border: "1.5px solid rgba(214,161,38,0.3)",
                  background: "#0D1217",
                }}
              >
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover object-top"
                  sizes="72px"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3
                  className="font-semibold"
                  style={{
                    fontSize: "14px",
                    color: "#D6A126",
                    lineHeight: 1.3,
                    marginBottom: "2px",
                  }}
                >
                  {founder.name}
                </h3>
                <p
                  style={{
                    fontSize: "11.5px",
                    color: "#70757B",
                    marginBottom: "10px",
                    lineHeight: 1.4,
                  }}
                >
                  {founder.role}
                </p>

                {/* Social icons */}
                <div className="flex items-center gap-2.5">
                  <a
                    href={founder.linkedin}
                    className="transition-colors duration-200 hover:text-gold-bright"
                    style={{ color: "#9FA3A8" }}
                    aria-label={`${founder.name} LinkedIn`}
                  >
                    <Link2 size={15} strokeWidth={1.6} />
                  </a>
                  <a
                    href={founder.github}
                    className="transition-colors duration-200 hover:text-gold-bright"
                    style={{ color: "#9FA3A8" }}
                    aria-label={`${founder.name} GitHub`}
                  >
                    <GitBranch size={15} strokeWidth={1.6} />
                  </a>
                  <a
                    href={`mailto:${founder.email}`}
                    className="transition-colors duration-200 hover:text-gold-bright"
                    style={{ color: "#9FA3A8" }}
                    aria-label={`${founder.name} Email`}
                  >
                    <Mail size={15} strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
