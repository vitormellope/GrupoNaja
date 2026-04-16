"use client"

import Image from "next/image"
import { partners } from "@/lib/marketing-data"

export default function Partners() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2
          className="text-3xl font-bold text-center mb-12"
          style={{ color: "#121212", fontFamily: "var(--font-display)" }}
        >
          Parceiros
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-10">
          {partners.map((partner) => (
            <PartnerLogo key={partner.name} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PartnerLogo({ partner }: { partner: (typeof partners)[number] }) {
  const hasImage = partner.logo && partner.logo !== ""

  if (hasImage) {
    return (
      <div
        className="relative h-12 w-32 transition-all duration-200"
        style={{ filter: "grayscale(100%)", opacity: 0.6 }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLDivElement).style.filter = "grayscale(0%)"
          ;(e.currentTarget as HTMLDivElement).style.opacity = "1"
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLDivElement).style.filter = "grayscale(100%)"
          ;(e.currentTarget as HTMLDivElement).style.opacity = "0.6"
        }}
      >
        <Image
          src={partner.logo}
          alt={partner.name}
          fill
          sizes="128px"
          className="object-contain"
        />
      </div>
    )
  }

  return (
    <span
      className="text-xl font-semibold transition-colors duration-200"
      style={{ color: "#888", fontFamily: "var(--font-body)" }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLSpanElement).style.color = "#121212"
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLSpanElement).style.color = "#888"
      }}
    >
      {partner.name}
    </span>
  )
}
