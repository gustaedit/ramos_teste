"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu, X, Instagram, MessageCircle, ShoppingBag, ChevronRight } from "lucide-react"
import Link from "next/link"

interface HeaderProps {
  scrollToSection: (sectionId: string) => void
}

const navigationItems = [
  { label: "Home", id: "inicio" },
  { label: "Sobre mim", id: "sobre" },
  { label: "Serviços", id: "servicos" },
  { label: "Contato", id: "contato" },
  { label: "Planos", id: "precos" },
]

const mobileSidebarSections = [
  { label: "Home", id: "inicio" },
  { label: "Sobre mim", id: "sobre" },
  { label: "Serviços", id: "servicos" },
  { label: "Contato", id: "contato" },
  { label: "Resultados", id: "transformations" },
  { label: "Plano Online", id: "precos" },
  { label: "FAQ", id: "faq" },
]

export default function Header({ scrollToSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("inicio")

  useEffect(() => {
    const sectionIds = ["inicio", "sobre", "servicos", "contato", "transformations", "precos", "faq"]

    const handleScroll = () => {
      const triggerOffset = 140
      let current = "inicio"

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= triggerOffset) {
          current = id
        }
      }

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false)
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("resize", onResize)
    }
  }, [isMenuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setActiveSection(id)
    setIsMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <header className="fixed top-0 inset-x-0 h-16 z-50 bg-black/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4 md:gap-8">
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, "inicio")}
            className="text-xl font-bold cursor-pointer font-weezer text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
          >
            RAM<span className="text-red-600">O</span>S
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-century"
          >
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative py-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1 ${
                    isActive ? "text-red-500 font-semibold" : "text-white/90 hover:text-red-500"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-1 bottom-0.5 h-0.5 bg-red-600 rounded-full"
                    />
                  )}
                </a>
              )
            })}
            <Link
              href="/loja"
              className="py-2 text-white/90 hover:text-red-500 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
            >
              Loja
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="https://www.instagram.com/teamramos94/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Team Ramos"
              className="w-9 h-9 border-2 border-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-600 hover:text-white text-red-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/557181751951"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Team Ramos"
              className="w-9 h-9 border-2 border-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-600 hover:text-white text-red-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsMenuOpen((prev) => !prev)
            }}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="md:hidden relative z-10 min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-white/15 bg-white/[0.04] hover:border-red-600/70 text-white hover:text-red-500 active:bg-white/10 transition-colors rounded-lg cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 pointer-events-none" />
            ) : (
              <Menu className="w-6 h-6 pointer-events-none" />
            )}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <>
          {/* Fundo escuro da barra lateral */}
          <div
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
            style={{ position: "fixed", inset: 0, zIndex: 9998 }}
            className="md:hidden bg-black/75 backdrop-blur-sm"
          />

          {/* Barra lateral móvel fixa à direita */}
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu lateral de navegação"
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(300px, 85vw)",
              zIndex: 9999,
            }}
            className="md:hidden bg-zinc-950 border-l border-white/15 shadow-2xl flex flex-col animate-slide-in-right"
          >
            <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between shrink-0">
              <span className="text-lg font-bold font-weezer text-white">
                RAM<span className="text-red-600">O</span>S
              </span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Fechar menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <X className="w-5 h-5 pointer-events-none" />
              </button>
            </div>

            <nav aria-label="Seções do site" className="flex-1 overflow-y-auto px-4 py-4 space-y-1 font-century">
              {mobileSidebarSections.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between w-full min-h-[44px] px-3.5 rounded-xl text-left transition-colors ${
                      isActive
                        ? "bg-red-600/15 text-red-500 font-semibold border border-red-600/30"
                        : "text-white hover:bg-white/5 hover:text-red-400"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </a>
                )
              })}

              <div className="pt-2">
                <Link
                  href="/loja"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between w-full min-h-[48px] px-3.5 rounded-xl bg-red-600/15 border border-red-600/50 text-white hover:bg-red-600/25 hover:border-red-500 transition-colors font-semibold"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ShoppingBag className="w-4 h-4 text-red-500 shrink-0" />
                    <span>Loja Team Ramos</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-red-500 shrink-0" />
                </Link>
              </div>

              <div className="pt-5 mt-3 border-t border-white/10 space-y-2.5">
                <a
                  href="https://wa.me/557181751951"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] bg-red-600 hover:bg-red-700 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.instagram.com/teamramos94/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] border border-red-600/80 hover:bg-red-600/15 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-semibold text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-red-500" />
                  <span>Instagram</span>
                </a>
              </div>
            </nav>
          </aside>
        </>
      )}
    </>
  )
}
