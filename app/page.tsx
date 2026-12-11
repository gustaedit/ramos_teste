"use client"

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
      return
    }
    const element = document.getElementById(sectionId)
    if (element) {
      const headerHeight = 64
      const top = element.getBoundingClientRect().top + window.scrollY - headerHeight
      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      })
    }
  }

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
    <div className="min-h-screen bg-black text-white">
      <Header scrollToSection={scrollToSection} />

      <Hero
        scrollToSection={scrollToSection}
        subtitle="Transforme seu corpo e mente com o método lapidando diamantes"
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
      <FAQ scrollToSection={scrollToSection} />
      <Footer scrollToSection={scrollToSection} />
    </div>
  )
}
