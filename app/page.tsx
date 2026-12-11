"use client"

import { useEffect } from "react"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import Contact from "@/components/Contact"
import Transformations from "@/components/Transformations"
import Protocols from "@/components/Protocols"
import About from "@/components/About"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"

export default function PersonalTrainerSite() {
  const scrollToSection = (sectionId: string) => {
    if (sectionId === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      document.documentElement.scrollTo?.({ top: 0, behavior: "smooth" })
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname)
      }
      return
    }

    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      window.history.replaceState(null, "", `#${sectionId}`)
    }
  }

  useEffect(() => {
    const hash = window.location.hash.replace("#", "")
    if (hash) {
      const target = document.getElementById(hash)
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" })
        })
      }
    }
  }, [])

  const frases = [
    "• Método lapidando Diamantes",
    "• Definição além do corpo",
    "• Mente focada",
    "• Hábitos que geram orgulho",
    "• Método lapidando Diamantes",
    "• Definição além do corpo",
    "• Mente focada",
    "• Hábitos que geram orgulho",
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip">
      <Header scrollToSection={scrollToSection} />

      <Hero
        scrollToSection={scrollToSection}
        subtitle="Treino individual montado para a sua rotina pelo Método Lapidando Diamantes, com acompanhamento direto pelo WhatsApp."
        buttonText="COMEÇAR AGORA"
      />

      {/* Red Banner */}
      <section aria-label="Pilares do método" className="bg-red-600 py-3.5 sm:py-4 overflow-hidden border-y border-red-500/40">
        <div className="overflow-hidden w-full">
          <div className="flex w-max whitespace-nowrap text-white text-center font-normal text-sm sm:text-base tracking-tight border-0 animate-scroll font-weezer">
            {frases.concat(frases).map((frase, i) => (
              <span key={i} className="mx-5 sm:mx-8">
                {frase}
              </span>
            ))}
          </div>
        </div>
      </section>

      <About />
      <Services scrollToSection={scrollToSection} />
      <Contact />
      <Transformations scrollToSection={scrollToSection} />
      <Protocols />
      <FAQ />
      <Footer scrollToSection={scrollToSection} />
    </div>
  )
}
