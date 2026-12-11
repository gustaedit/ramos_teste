"use client"

import { Dumbbell, Target, Smartphone, Award, ArrowRight } from "lucide-react"

interface ServicesProps {
  scrollToSection?: (sectionId: string) => void
}

const services = [
  {
    title: "Treino Personalizado",
    description:
      "Programa de exercícios desenvolvido especificamente para seus objetivos, com vídeos explicativos para cada movimento.",
    icon: Dumbbell,
    whatsappMsg: "Olá Yago! Quero saber mais sobre o Treino Personalizado.",
  },
  {
    title: "Mantenha o Foco",
    description:
      "Suporte adaptado para que consiga manter o foco em suas atividades e não deixar de treinar mesmo nos dias corridos.",
    icon: Target,
    whatsappMsg: "Olá Yago! Quero ajuda para manter a constância nos treinos.",
  },
  {
    title: "Acompanhamento Online",
    description:
      "Suporte constante via WhatsApp com ajustes em tempo real e motivação diária para seus treinos.",
    icon: Smartphone,
    whatsappMsg: "Olá Yago! Tenho interesse no Acompanhamento Online.",
  },
  {
    title: "Consultoria Completa",
    description:
      "Orientação sobre suplementação, descanso e estratégias para maximizar seus resultados de forma saudável.",
    icon: Award,
    whatsappMsg: "Olá Yago! Quero informações sobre a Consultoria Completa.",
  },
]

export default function Services({ scrollToSection }: ServicesProps) {
  return (
    <section id="servicos" className="py-16 sm:py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-2 heading-primary text-white">COMECE</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4 heading-primary text-red-600">AGORA!</h3>
          <p className="text-base sm:text-lg text-gray-300 font-century">Conheça nossos serviços</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service) => {
            const IconComponent = service.icon
            const whatsappHref = `https://wa.me/557181751951?text=${encodeURIComponent(service.whatsappMsg)}`

            return (
              <div
                key={service.title}
                className="border-2 border-red-600 rounded-xl p-6 bg-gray-900/60 backdrop-blur-sm hover:-translate-y-1.5 transition-transform duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-red-600/15 border border-red-600/40 flex items-center justify-center text-red-500">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-center heading-secondary text-white">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed text-center font-century mb-6">
                    {service.description}
                  </p>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] w-full rounded-lg border border-red-600/50 hover:border-red-600 hover:bg-red-600 text-red-400 hover:text-white text-xs sm:text-sm font-semibold font-century inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <span>Saiba mais</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )
          })}
        </div>

        {scrollToSection && (
          <div className="text-center mt-10 sm:mt-12">
            <button
              type="button"
              onClick={() => scrollToSection("precos")}
              className="min-h-[48px] bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-xl font-semibold font-century inline-flex items-center justify-center gap-2 transition-all hover:scale-[1.02] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <span>VER PROTOCOLOS E PLANOS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
