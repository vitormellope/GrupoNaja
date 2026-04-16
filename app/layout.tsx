import type { Metadata } from "next"
import { Libre_Baskerville, Montserrat } from "next/font/google"
import "./globals.css"

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "Grupo Naja — Gestão Estratégica de Redes Sociais",
  description:
    "Poder, inteligência e criatividade. O Grupo Naja oferece gestão completa e estratégica de redes sociais para transformar sua marca.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${libreBaskerville.variable} ${montserrat.variable}`}
    >
      <body className="min-h-full antialiased" style={{ fontFamily: "var(--font-body)" }}>
        {children}
      </body>
    </html>
  )
}
