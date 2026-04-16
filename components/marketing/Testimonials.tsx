import { testimonials } from "@/lib/marketing-data"

export default function Testimonials() {
  return (
    <section className="py-24" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2
          className="text-4xl lg:text-5xl font-bold text-white mb-12"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Depoimentos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.authorName}
              className="rounded-2xl p-8 flex flex-col gap-5 relative"
              style={{
                background: "#141414",
                border: "1px solid #2A2A2A",
              }}
            >
              {/* Decorative quote mark */}
              <span
                className="absolute top-4 left-6 select-none pointer-events-none"
                style={{
                  fontSize: 80,
                  lineHeight: 1,
                  color: "#90532C",
                  opacity: 0.3,
                  fontFamily: "var(--font-display)",
                }}
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p
                className="text-base leading-relaxed pt-6 relative z-10"
                style={{ color: "rgba(255,255,255,0.9)", fontFamily: "var(--font-body)" }}
              >
                {t.quote}
              </p>

              <div
                className="w-full"
                style={{ borderTop: "1px solid #2A2A2A" }}
              />

              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm"
                  style={{ background: "#90532C", fontFamily: "var(--font-body)" }}
                >
                  {t.authorName.charAt(0)}
                </div>
                <div>
                  <p
                    className="text-sm font-bold text-white"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {t.authorName}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
                  >
                    {t.authorRole}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
