"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowDown } from "lucide-react"
import Image from "next/image"

interface HeroProps {
  scrollToSection: (sectionId: string) => void
  subtitle?: string
  buttonText?: string
}

export default function Hero({
  scrollToSection,
  subtitle = "Transforme seu corpo e mente com o método lapidando diamantes",
  buttonText = "COMEÇAR AGORA",
}: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative w-full min-h-[100dvh] bg-black overflow-hidden flex items-center pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-0"
    >
      {/* Atmosfera de fundo: preto profundo + iluminação de estúdio vermelha */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(220,38,38,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(220,38,38,0.12),transparent_50%)]" />
      </div>

      {/* Faixa decorativa sutil integrada no canto superior esquerdo */}
      <div className="absolute top-14 -left-6 sm:top-10 sm:-left-4 lg:top-8 lg:left-0 z-0 w-44 sm:w-64 lg:w-[340px] xl:w-[400px] opacity-25 sm:opacity-35 lg:opacity-45 pointer-events-none select-none">
        <Image
          src="/faixa.png"
          alt=""
          aria-hidden="true"
          width={800}
          height={800}
          className="object-contain object-left-top w-full h-auto"
          priority
        />
      </div>

      {/* Grid principal 12 colunas: responsivo em mobile, tablet e desktop */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Coluna Esquerda: Marca, Proposta de Valor e Ações */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="text-red-500 font-semibold tracking-[0.22em] sm:tracking-[0.28em] text-xs sm:text-sm uppercase mb-3 sm:mb-4 font-century">
              Bem-vindo ao Método Lapidando Diamantes
            </span>

            <div className="relative w-full max-w-[270px] sm:max-w-[390px] md:max-w-[460px] lg:max-w-[520px] xl:max-w-[580px] aspect-[16/5.8] mb-5 sm:mb-6">
              <Image
                src="/title-logo.png"
                alt="Team Ramos"
                fill
                sizes="(min-width: 1280px) 580px, (min-width: 1024px) 520px, (min-width: 640px) 460px, 270px"
                className="object-contain object-center lg:object-left invert brightness-0 saturate-0 contrast-200 drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)]"
                priority
              />
            </div>

            <p className="max-w-xl text-gray-200 text-base sm:text-lg lg:text-xl font-normal leading-relaxed mb-7 sm:mb-8 font-century [text-wrap:balance]">
              {subtitle}
            </p>

            {/* Grupo de CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-10">
              <Button
                type="button"
                size="lg"
                onClick={() => scrollToSection("servicos")}
                className="w-full sm:w-auto min-h-[52px] bg-red-600 hover:bg-red-700 text-white border-none px-8 py-3.5 text-base sm:text-lg uppercase font-bold tracking-wider rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-[0_10px_30px_rgba(220,38,38,0.45)] hover:shadow-[0_14px_36px_rgba(220,38,38,0.6)] font-weezer inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </Button>

              <button
                type="button"
                onClick={() => scrollToSection("precos")}
                className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/20 hover:border-red-600 bg-white/[0.04] hover:bg-red-600/15 text-white text-sm sm:text-base font-semibold font-century transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <span>VER PLANOS</span>
                <ArrowDown className="w-4 h-4 text-red-500 shrink-0" />
              </button>
            </div>

            {/* Credenciais e Especialidades em linha limpa */}
            <div className="w-full max-w-xl pt-5 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-6 text-center lg:text-left font-century">
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">Treino Feminino</p>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">Foco em resultado</p>
              </div>
              <div className="border-x border-white/10 px-2 sm:px-4">
                <p className="text-xs sm:text-sm font-bold text-white">100% Online</p>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">Suporte diário</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white tabular-nums">CREF 18177-G</p>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">Yago Ramos</p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Palco do Treinador (visível em todos os tamanhos) */}
          <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-none h-[330px] sm:h-[410px] lg:h-[560px] xl:h-[620px] flex items-end justify-center overflow-hidden rounded-3xl lg:rounded-none">
              {/* Elemento gráfico vermelho inclinado contido no palco */}
              <div
                aria-hidden="true"
                className="absolute inset-x-8 sm:inset-x-10 bottom-0 top-10 sm:top-12 lg:top-14 bg-gradient-to-b from-red-600 via-red-600/90 to-red-950/20 -skew-x-6 rounded-t-3xl opacity-90"
              />
              {/* Luz de recorte atrás do treinador */}
              <div
                aria-hidden="true"
                className="absolute bottom-12 left-1/2 -translate-x-1/2 w-56 h-56 sm:w-72 sm:h-72 bg-red-500/40 rounded-full blur-3xl"
              />

              {/* Foto do Treinador */}
              <div className="relative z-10 w-full h-full">
                <Image
                  src="/trainer-crossed-arms.png"
                  alt="Yago Ramos — Personal Trainer Team Ramos"
                  fill
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 420px, (min-width: 640px) 360px, 300px"
                  className="object-contain object-bottom"
                  priority
                />
              </div>

              {/* Degradê inferior para transição limpa até a faixa vermelha */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 sm:h-24 z-20 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}