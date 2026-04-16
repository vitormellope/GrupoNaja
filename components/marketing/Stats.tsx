import { stats } from "@/lib/marketing-data"

export default function Stats() {
  return (
    <section className="py-20" style={{ background: "#141414" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="rounded-2xl p-8 flex flex-col gap-3"
              style={{
                background: "#1A1A1A",
                border: "1px solid #2A2A2A",
              }}
            >
              <span
                className="text-5xl font-bold text-white leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </span>
              <span
                className="text-sm leading-snug"
                style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
