import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section
      style={{
        background: "#070A0D",
        padding: "8px 32px 44px",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        {/* Section header */}
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="section-label mb-1.5">OUR WORK</p>
            <h2
              className="font-bold"
              style={{
                fontSize: "clamp(22px, 3vw, 32px)",
                color: "#F5F5F5",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Featured Projects
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="hidden sm:flex items-center gap-2 font-medium mb-1 gold-link"
            style={{ fontSize: "13px", color: "#D6A126" }}
          >
            View All Projects
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* 2-column project cards */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: "10px" }}
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className="card-hover group flex overflow-hidden"
              style={{
                background: "#0C1014",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                minHeight: "130px",
              }}
            >
              {/* Project image */}
              <div
                className="relative overflow-hidden flex-shrink-0"
                style={{ width: "190px" }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  sizes="190px"
                />
                {/* Right-edge fade */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to right, transparent 60%, #0C1014 100%)",
                  }}
                />
                {/* Tag badge */}
                <div
                  className="absolute top-2 left-2 z-10"
                  style={{
                    background: "rgba(214,161,38,0.15)",
                    border: "1px solid rgba(214,161,38,0.30)",
                    borderRadius: "3px",
                    padding: "2px 7px",
                    fontSize: "9px",
                    fontWeight: 600,
                    color: "#D6A126",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {project.tag}
                </div>
              </div>

              {/* Text content */}
              <div
                className="flex flex-col justify-center flex-1"
                style={{ padding: "16px 20px" }}
              >
                <h3
                  className="font-semibold mb-2"
                  style={{
                    fontSize: "14px",
                    color: "#F5F5F5",
                    lineHeight: 1.35,
                    letterSpacing: "-0.005em",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#70757B",
                    lineHeight: 1.62,
                    marginBottom: "14px",
                  }}
                >
                  {project.description}
                </p>
                <Link
                  href={project.link}
                  className="inline-flex items-center gap-1.5 font-medium gold-link"
                  style={{ fontSize: "12px", color: "#D6A126" }}
                >
                  View Case Study
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="sm:hidden text-center mt-4">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 gold-link"
            style={{ fontSize: "13px", color: "#D6A126" }}
          >
            View All Projects <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
