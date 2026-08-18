import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section
      style={{ background: "#070A0D", padding: "0 32px 24px" }}
    >
      <div className="mx-auto" style={{ maxWidth: "1260px" }}>
        <div
          className="flex flex-wrap items-center"
          style={{
            background: "#0C1014",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: "9px",
            minHeight: "68px",
          }}
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center flex-1 min-w-0"
                style={{ minWidth: "140px" }}
              >
                {/* Vertical separator */}
                {i > 0 && (
                  <div
                    style={{
                      width: "1px",
                      background: "rgba(255,255,255,0.07)",
                      alignSelf: "stretch",
                      margin: "12px 0",
                      flexShrink: 0,
                    }}
                  />
                )}

                <div
                  className="flex items-center gap-3 flex-1 justify-center"
                  style={{ padding: "16px 20px" }}
                >
                  {/* Gold icon */}
                  <div style={{ color: "#D6A126", flexShrink: 0 }}>
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  {/* Value + label stacked */}
                  <div className="flex flex-col leading-none gap-0.5">
                    <span
                      style={{
                        fontSize: "19px",
                        fontWeight: 700,
                        color: "#F5F5F5",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {stat.value}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#70757B",
                        letterSpacing: "0.01em",
                      }}
                    >
                      {stat.label}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
