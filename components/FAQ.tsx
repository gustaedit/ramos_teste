"use client"

import { useState } from "react"
import { Plus, MessageCircle } from "lucide-react"

interface FAQProps {
  scrollToSection?: (sectionId: string) => void
}

const faqItems = [
  {
    question: "Como funciona a consultoria online?",
    answer:
      "A consultoria online funciona através de videochamadas personalizadas onde desenvolvemos seu plano de treino específico para seus objetivos. Você recebe todo o material via WhatsApp e tem acompanhamento constante.",
  },
  {
    question: "Preciso ter experiência com treinos?",
    answer:
      "Não é necessário ter experiência prévia. Nosso método é desenvolvido para se adaptar a todos os níveis, desde iniciantes até avançados, com progressão gradual e segura.",
  },
  {
    question: "Quanto tempo para ver resultados?",
    answer:
      "Os primeiros resultados aparecem já nas primeiras 2-3 semanas. Transformações significativas ocorrem entre 8-12 semanas com dedicação e seguindo o protocolo.",
  },
  {
    question: "O acompanhamento é realmente personalizado?",
    answer:
      "Sim! Cada protocolo é único, considerando seu biotipo, objetivos, limitações e disponibilidade de tempo para treinar.",
  },
]

export default function FAQ({ scrollToSection }: FAQProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <section id="faq" className="py-16 sm:py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-red-600 heading-primary">FAQ</h2>
          <p className="text-base sm:text-lg text-gray-300 font-century">Dúvidas frequentes sobre o método</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openFaq === index
            return (
              <div key={item.question} className="rounded-lg overflow-hidden border border-gray-800 bg-gray-800">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full min-h-[58px] text-left p-4 sm:p-6 bg-gray-800 flex items-center justify-between gap-4 hover:bg-gray-700/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <span className="font-semibold heading-secondary text-white text-base sm:text-lg">
                    {item.question}
                  </span>
                  <div
                    className={`shrink-0 transform transition-transform duration-200 ${
                      isOpen ? "rotate-45 text-red-500" : "rotate-0 text-white"
                    }`}
                  >
                    <Plus className="w-5 h-5" />
                  </div>
                </button>
                {isOpen && (
                  <div className="p-4 sm:p-6 pt-2 sm:pt-3 bg-gray-800/70 border-t border-gray-700/70">
                    <p className="text-gray-200 text-sm sm:text-base leading-relaxed font-century">{item.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12 sm:mt-16 space-y-5">
          <p className="text-base sm:text-lg text-gray-300 font-century">Melhore sua saúde e seus resultados</p>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 max-w-xs sm:max-w-none mx-auto">
            <a
              href="https://wa.me/557181751951?text=Ol%C3%A1%20Yago!%20Tenho%20uma%20d%C3%BAvida%20sobre%20a%20consultoria."
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-xl font-semibold font-century inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tirar Dúvidas no WhatsApp</span>
            </a>
            {scrollToSection && (
              <button
                type="button"
                onClick={() => scrollToSection("precos")}
                className="min-h-[46px] border-2 border-red-600 hover:bg-red-600 text-white px-7 py-3 rounded-xl font-semibold font-century inline-flex items-center justify-center transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Ver Planos
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
