"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { WHATSAPP_URL } from "@/lib/marketing-data"

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center px-6 lg:px-12 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(13,13,13,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid #2A2A2A" : "none",
        }}
      >
        <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
          {/* Logo */}
          <a href="/" aria-label="Grupo Naja — início">
            <Image
              src="/logo-naja.png"
              alt="Grupo Naja"
              width={120}
              height={36}
              style={{ height: 36, width: "auto", objectFit: "contain" }}
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#A0A0A0",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#A0A0A0")}
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-80"
              style={{ backgroundColor: "#90532C", fontFamily: "var(--font-body)" }}
            >
              Falar no WhatsApp
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          onClick={closeMobile}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className="fixed top-0 right-0 z-[70] h-full w-72 flex flex-col p-8 transition-transform duration-300"
        style={{
          background: "#0D0D0D",
          borderLeft: "1px solid #2A2A2A",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <button
          className="self-end text-white mb-10"
          onClick={closeMobile}
          aria-label="Fechar menu"
        >
          <X size={24} />
        </button>

        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobile}
              className="text-lg font-medium text-white"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobile}
            className="mt-4 px-6 py-3 rounded-full text-center text-sm font-semibold text-white"
            style={{ backgroundColor: "#90532C", fontFamily: "var(--font-body)" }}
          >
            Falar no WhatsApp
          </a>
        </nav>
      </aside>
    </>
  )
}
