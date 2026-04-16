"use client"

import Image from "next/image"
import { WHATSAPP_URL } from "@/lib/marketing-data"

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center"
      style={{ background: "#121212" }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-32 lg:py-0">
        {/* Text column */}
        <div className="flex flex-col gap-6">
          <p
            className="animate-fade-slide-up text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: "#90532C", fontFamily: "var(--font-body)" }}
          >
            Gestão Estratégica de Redes Sociais
          </p>

          <h1
            className="animate-fade-slide-up delay-150 text-5xl lg:text-7xl xl:text-8xl font-bold leading-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Não entregamos só arte,{" "}
            <span className="italic">entregamos posicionamento.</span>
          </h1>

          <p
            className="animate-fade-in delay-300 text-lg leading-relaxed max-w-lg"
            style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
          >
            Oferecemos uma gestão completa e estratégica de redes sociais,
            garantindo que sua marca esteja sempre presente e relevante no mundo
            digital.
          </p>

          <div className="animate-fade-in delay-450 flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full text-base font-semibold text-white text-center transition-opacity duration-200 hover:opacity-80"
              style={{ backgroundColor: "#90532C", fontFamily: "var(--font-body)" }}
            >
              Falar no WhatsApp →
            </a>
            <a
              href="#projetos"
              className="px-8 py-4 rounded-full text-base font-semibold text-center transition-colors duration-200"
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
              Ver nossos projetos
            </a>
          </div>
        </div>

        {/* Image column */}
        <div className="relative hidden lg:block">
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{ aspectRatio: "4/5", background: "linear-gradient(135deg, #1C1C1C 0%, #0D0D0D 100%)" }}
          >
            <Image
              src="/hero-image.jpg"
              alt="Equipe Grupo Naja trabalhando"
              fill
              priority
              sizes="(max-width: 1024px) 0px, 50vw"
              className="object-cover"
              onError={() => {}}
            />
            {/* Overlay gradient for legibility */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(18,18,18,0.4) 0%, transparent 60%)",
              }}
            />
          </div>

          {/* Decorative accent line */}
          <div
            className="absolute -bottom-4 -left-4 w-24 h-1 rounded-full"
            style={{ background: "#90532C" }}
          />
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #121212)",
        }}
      />
    </section>
  )
}
