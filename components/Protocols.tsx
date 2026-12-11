"use client"

import { Check, Crown } from "lucide-react"

const onlinePlan = {
  name: "ONLINE",
  kicker: "Acompanhamento Mensal",
  subtitle: "Consultoria online completa",
  whatsappLink: "https://wa.me/557181751951?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Plano%20Online.",
  features: [
    "Avaliação por vídeo chamada!",
    "Treino personalizado online",
    "Atendimento via WhatsApp 24/7",
    "Acompanhamento semanal",
    "Ajustes de treino ilimitados",
  ],
}

export default function Protocols() {
  return (
    <section id="precos" className="py-16 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent heading-primary">
            Plano Online
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-2 font-century">
            Transforme seu corpo com nosso acompanhamento online
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden hover:-translate-y-1.5 transition-transform duration-200 flex flex-col justify-between">
            <div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 sm:p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                <div className="relative z-10 text-center">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/75 mb-4 font-century">
                    {onlinePlan.kicker}
                  </p>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <Crown className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 heading-primary">{onlinePlan.name}</h3>
                  <p className="text-white/85 text-sm font-century">{onlinePlan.subtitle}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8 pb-4 flex flex-col items-center">
                <ul className="space-y-3.5 sm:space-y-4 mb-6 text-gray-700 font-century w-full">
                  {onlinePlan.features.map((feature) => (
                    <li key={feature} className="flex items-start text-gray-800">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 shrink-0">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-sm sm:text-base leading-snug font-century">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 sm:pb-8">
              <a
                href={onlinePlan.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] inline-flex items-center justify-center bg-gradient-to-r from-red-500 to-red-600 hover:opacity-95 text-white font-bold py-3.5 rounded-2xl text-base sm:text-lg transition-all duration-200 shadow-lg hover:shadow-xl font-century whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                COMEÇAR AGORA
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
