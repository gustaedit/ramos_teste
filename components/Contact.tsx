"use client"

import { useState } from "react"
import Image from "next/image"
import { Dumbbell, MessageCircle, Mail, Copy, Check } from "lucide-react"

const credentials = [
  "Criador do Método Lapidando Diamantes",
  "Graduado em Educação Física - UNIFACS",
  "Pós-graduado em Fisiologia do Exercício",
  "Especialista em Treinamento Feminino",
]

export default function Contact() {
  const [copied, setCopied] = useState<"phone" | "email" | null>(null)

  const handleCopy = async (field: "phone" | "email", value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(field)
      setTimeout(() => setCopied((prev) => (prev === field ? null : prev)), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section id="contato" className="py-16 sm:py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-2 heading-primary text-white">
            Treinador: Yago Ramos
          </h3>
          <p className="text-base sm:text-lg text-gray-300 font-century">CREF: 18177-G</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-4 order-2 lg:order-1">
            {credentials.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 p-4 border-2 border-red-600 rounded-lg bg-gray-800 hover:scale-[1.01] transition-transform"
              >
                <Dumbbell className="w-6 h-6 text-red-500 shrink-0" />
                <span className="text-white text-sm sm:text-base font-medium font-century">{item}</span>
              </div>
            ))}

            {/* Botões de contato funcionais */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://wa.me/557181751951?text=Ol%C3%A1%20Yago!%20Gostaria%20de%20saber%20mais%20sobre%20a%20consultoria."
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold font-century transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Chamar no WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("phone", "+55 71 8175-1951")}
                aria-live="polite"
                className="min-h-[46px] flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-red-600 bg-gray-800 hover:bg-gray-700 text-white font-semibold font-century transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                {copied === "phone" ? (
                  <Check className="w-4 h-4 text-red-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-red-400 shrink-0" />
                )}
                <span>{copied === "phone" ? "Número copiado!" : "Copiar WhatsApp"}</span>
              </button>
              <a
                href="mailto:TeamRamos@gmail.com"
                className="min-h-[46px] flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-700 bg-gray-800 hover:border-red-600 text-gray-200 font-century text-sm transition-colors min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <span className="truncate">TeamRamos@gmail.com</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("email", "TeamRamos@gmail.com")}
                aria-live="polite"
                className="min-h-[46px] flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-700 bg-gray-800 hover:border-red-600 text-gray-200 font-century text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                {copied === "email" ? (
                  <Check className="w-4 h-4 text-red-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-red-400 shrink-0" />
                )}
                <span>{copied === "email" ? "E-mail copiado!" : "Copiar E-mail"}</span>
              </button>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="relative max-w-[260px] sm:max-w-[340px] lg:max-w-md mx-auto w-full aspect-square rounded-lg overflow-hidden">
              <Image
                src="/trainer-pointing.png"
                alt="Yago Ramos Treinador"
                fill
                sizes="(min-width: 1024px) 448px, (min-width: 640px) 340px, 260px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
