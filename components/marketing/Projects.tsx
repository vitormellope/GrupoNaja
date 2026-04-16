import { Gallery4 } from "@/components/ui/gallery4"
import { projectGalleryItems } from "@/lib/marketing-data"

export default function Projects() {
  return (
    <section id="projetos" style={{ background: "#0D0D0D" }}>
      <Gallery4
        title="Projetos"
        description="Conheça alguns dos clientes que o Grupo Naja ajudou a transformar sua presença digital, gerando resultados reais com estratégia e criatividade."
        items={projectGalleryItems}
      />
    </section>
  )
}
