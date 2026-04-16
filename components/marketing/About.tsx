import { WHATSAPP_URL } from "@/lib/marketing-data"

export default function About() {
  return (
    <section id="sobre" className="py-24" style={{ background: "#121212" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-center">
        {/* Text column */}
        <div className="flex flex-col gap-6">
          <h2
            className="text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Sobre
          </h2>

          <p
            className="text-base leading-relaxed"
            style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
          >
            O Grupo Naja é sinônimo de{" "}
            <strong className="text-white font-bold">poder</strong>,{" "}
            <strong className="text-white font-bold">inteligência</strong> e{" "}
            <strong className="text-white font-bold">criatividade</strong>.
            Assim como uma Naja, estamos sempre em alerta, prontos para agir com
            precisão e criar soluções eficientes.
          </p>

          <p
            className="text-base leading-relaxed"
            style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
          >
            Nossa visão afiada e abordagem diferenciada garantem soluções
            inovadoras e personalizadas para transformar marcas e gerar
            resultados.
          </p>

          <p
            className="text-base leading-relaxed"
            style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
          >
            Ao longo da nossa trajetória, cultivamos parcerias valiosas e
            formamos uma comunidade fiel que compartilha nossos valores, visão e
            estratégias. Transformamos ideias criativas em experiências
            inesquecíveis, conectando marcas ao seu público de maneira única e
            impactante.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start mt-2 px-8 py-4 rounded-full text-base font-semibold text-white transition-opacity duration-200 hover:opacity-80"
            style={{ backgroundColor: "#90532C", fontFamily: "var(--font-body)" }}
          >
            Falar no WhatsApp →
          </a>
        </div>

        {/* Image column */}
        <div
          className="rounded-2xl w-full"
          style={{
            aspectRatio: "4/5",
            background: "linear-gradient(135deg, #1C1C1C 0%, #0D0D0D 100%)",
            border: "1px solid #2A2A2A",
          }}
        />
      </div>
    </section>
  )
}
