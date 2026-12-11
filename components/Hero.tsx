"use client"

import { ArrowRight } from "lucide-react"
import Image from "next/image"

interface HeroProps {
  scrollToSection: (sectionId: string) => void
  subtitle?: string
  buttonText?: string
}

const heroMetrics = [
  {
    value: "100%",
    label: "treino personalizado",
  },
  {
    value: "24/7",
    label: "suporte no WhatsApp",
  },
  {
    value: "18177-G",
    label: "CREF · Yago Ramos",
  },
]

export default function Hero({
  scrollToSection,
  subtitle = "Treino individual montado pra sua rotina, com acompanhamento direto pelo WhatsApp e ajustes reais pelo Método Lapidando Diamantes.",
  buttonText = "Quero fazer parte",
}: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative w-full min-h-[100dvh] bg-[#0B0C0E] overflow-hidden flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16"
    >
      {/* Iluminação sutil de estúdio */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_42%,rgba(220,38,38,0.16),transparent_52%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.03),transparent_42%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna Esquerda: Kicker, Headline 2 linhas, Subtítulo, Botões e Métricas */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.15em] text-[#D7D9DC] mb-4 sm:mb-5 font-century">
              CONSULTORIA ONLINE · YAGO RAMOS
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] leading-[1.08] tracking-[-0.01em] mb-5 sm:mb-6 font-century [text-wrap:balance]">
              <span className="block font-semibold text-[#F7F5EF]">Treino sob medida.</span>
              <span className="block font-light text-red-500 mt-1">Resultados reais.</span>
            </h1>

            <p className="max-w-xl text-[#D9D9D9] text-base sm:text-[18px] leading-[1.55] font-normal mb-7 sm:mb-8 font-century [text-wrap:balance]">
              {subtitle}
            </p>

            {/* Grupo de CTAs no padrão da referência */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#precos"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection("precos")
                }}
                className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F7F5EF] hover:bg-[#E4E1D9] text-[#18191C] text-sm sm:text-base font-bold transition-all duration-200 hover:-translate-y-0.5 shadow-lg font-century whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="https://wa.me/557181751951?text=Ol%C3%A1%20Yago!%20Quero%20saber%20mais%20sobre%20a%20Consultoria%20Online."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/25 hover:border-red-500 hover:bg-red-600/10 text-[#F7F5EF] text-sm sm:text-base font-semibold transition-colors font-century whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Falar no WhatsApp
              </a>

              <a
                href="#servicos"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection("servicos")
                }}
                className="min-h-[44px] inline-flex items-center px-2 py-2 text-sm sm:text-base font-medium text-[#B8BCC1] hover:text-white transition-colors font-century whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg"
              >
                Como funciona?
              </a>
            </div>

            {/* Faixa de 3 métricas/credenciais abaixo dos botões */}
            <div className="w-full max-w-lg mt-9 sm:mt-11 pt-7 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-6 font-century">
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-xl sm:text-3xl lg:text-[2.15rem] font-semibold text-[#F7F5EF] leading-none tracking-[0.01em] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-[11px] sm:text-[13px] text-[#B8BCC1] mt-1.5 leading-[1.4]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Coluna Direita: Retrato vertical 3:4 do Treinador */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-b from-[#1A1B1F] via-[#121317] to-[#0B0C0E] border border-white/10 shadow-2xl">
              {/* Luz de recorte atrás do treinador */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(220,38,38,0.26),transparent_64%)]"
              />

              <div className="relative z-10 w-full h-full">
                <Image
                  src="/trainer-crossed-arms.png"
                  alt="Yago Ramos — Personal Trainer Team Ramos"
                  fill
                  sizes="(min-width: 1024px) 460px, (min-width: 640px) 400px, 340px"
                  className="object-contain object-bottom"
                  priority
                />
              </div>

              {/* Scrim medido na base do retrato */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 z-20 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/75 to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 z-30 p-5 sm:p-6">
                <p className="text-sm sm:text-base font-semibold text-[#F7F5EF] font-century">
                  Yago Ramos
                </p>
                <p className="text-xs sm:text-[13px] text-[#B8BCC1] font-century mt-0.5">
                  Personal Trainer · Método Lapidando Diamantes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}