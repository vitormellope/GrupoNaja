"use client"

import { useState } from "react"
import { services } from "@/lib/marketing-data"

export default function Services() {
  return (
    <section id="servicos" className="py-24" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2
          className="text-4xl lg:text-5xl font-bold text-white mb-12"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Serviços
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#contato"
            className="px-8 py-4 rounded-full text-base font-semibold transition-colors duration-200"
            style={{
              border: "1px solid #2A2A2A",
              color: "#ffffff",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "#90532C"
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "#2A2A2A"
            }}
          >
            Todos os serviços
          </a>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="rounded-2xl p-8 flex flex-col gap-3 transition-all duration-200"
      style={{
        background: "#141414",
        border: `1px solid ${hovered ? "#90532C" : "#2A2A2A"}`,
        cursor: "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="text-xs font-semibold uppercase tracking-[0.2em]"
        style={{ color: "#90532C", fontFamily: "var(--font-body)" }}
      >
        {service.category}
      </span>
      <h3
        className="text-xl font-bold text-white mt-1"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {service.title}
      </h3>
      <p
        className="text-[15px] leading-relaxed mt-2"
        style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
      >
        {service.description}
      </p>
    </div>
  )
}
