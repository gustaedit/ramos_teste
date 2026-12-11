"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu, X, Instagram, MessageCircle } from "lucide-react"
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
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isMenuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setActiveSection(id)
    setIsMenuOpen(false)
    requestAnimationFrame(() => {
      scrollToSection(id)
    })
  }

  return (
    <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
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
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-white hover:text-red-500 transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 top-16 bg-black/70 backdrop-blur-xs z-40"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation"
            aria-label="Menu móvel"
            className="md:hidden relative z-50 bg-black/95 border-t border-gray-800 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1 font-century">
              {navigationItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between w-full min-h-[44px] px-3 rounded-lg text-left transition-colors ${
                      isActive
                        ? "bg-red-600/15 text-red-500 font-semibold"
                        : "text-white hover:bg-white/5 hover:text-red-500"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                )
              })}
              <Link
                href="/loja"
                className="flex items-center w-full min-h-[44px] px-3 rounded-lg text-white hover:bg-white/5 hover:text-red-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Loja Team Ramos
              </Link>

              <div className="flex items-center gap-3 pt-4 mt-3 border-t border-gray-800">
                <a
                  href="https://www.instagram.com/teamramos94/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[44px] border-2 border-red-600 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-semibold text-white hover:bg-red-600 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://wa.me/557181751951"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[44px] bg-red-600 hover:bg-red-700 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  )
}
