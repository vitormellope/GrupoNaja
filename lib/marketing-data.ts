export const WHATSAPP_NUMBER = "5521999999999" // Substituir pelo número real
export const WHATSAPP_MESSAGE =
  "Olá, vim pelo site e quero saber mais sobre os serviços do Grupo Naja"
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export interface Stat {
  value: string
  label: string
}

export const stats: Stat[] = [
  { value: "30M+", label: "de alcance nos Reels dos clientes Naja" },
  { value: "10M+", label: "de alcance nos Stories dos clientes Naja" },
  { value: "5M+", label: "de comentários dos clientes Naja" },
  { value: "1.000+", label: "de posts feitos pelo grupo Naja" },
]

export interface Service {
  category: string
  title: string
  description: string
}

export const services: Service[] = [
  {
    category: "Social Media",
    title: "Social Media Criador de Conteúdo (Full Creator)",
    description:
      "Responsável pelo alinhamento de briefing, captação de vídeos, edição e entrega de conteúdos prontos para publicação.",
  },
  {
    category: "Social Media",
    title: "Social Media Estratégico (Planner & Executor)",
    description:
      "Desenvolve o calendário editorial com base nos objetivos da marca, redige legendas, agenda postagens e monitora o desempenho e engajamento das publicações.",
  },
  {
    category: "Social Media",
    title: "Designer (mês)",
    description:
      "Identidade Visual e Social Media: Branding exclusivo com paleta, fontes e elementos. Design de posts, carrosséis e Reels alinhados à marca. Apoio visual para campanhas e lançamentos com foco em reconhecimento.",
  },
  {
    category: "Produção",
    title: "Produção para eventos ou campanhas",
    description:
      "Produções específicas ou suporte de produção completa conforme demanda do cliente.",
  },
]

export interface Project {
  id: string
  clientName: string
  segment: string
  instagramHandle: string
  coverImage: string
  screenshots: string[]
  services: string[]
}

export const projects: Project[] = [
  {
    id: "fox-eventos",
    clientName: "Fox Formaturas & Eventos",
    segment: "Eventos & Formaturas",
    instagramHandle: "@foxeventos.br",
    coverImage: "/projects/fox-cover.jpg",
    screenshots: [
      "/projects/fox-1.jpg",
      "/projects/fox-2.jpg",
      "/projects/fox-3.jpg",
    ],
    services: ["Social Media Estratégico"],
  },
]

export interface Testimonial {
  quote: string
  authorName: string
  authorRole: string
  authorAvatar?: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "O Grupo Naja transformou completamente nossa presença digital. Em 3 meses nosso engajamento triplicou.",
    authorName: "João Silva",
    authorRole: "CEO, Fox Formaturas",
  },
  {
    quote:
      "Profissionalismo e criatividade em cada entrega. Nossa marca nunca esteve tão bem posicionada.",
    authorName: "Maria Oliveira",
    authorRole: "Diretora de Marketing, Transoba",
  },
  {
    quote:
      "A equipe entende exatamente o que nossa marca precisa. Resultados reais, não só likes.",
    authorName: "Carlos Mendes",
    authorRole: "Fundador, [Cliente]",
  },
]

export interface Partner {
  name: string
  logo: string
}

export const partners: Partner[] = [
  { name: "TransObra", logo: "/partners/transoba.png" },
  { name: "RTv", logo: "/partners/rtv.png" },
]
