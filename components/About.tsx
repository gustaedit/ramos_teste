"use client"

import { useState } from "react"
import { Instagram, Copy, Check } from "lucide-react"
import Image from "next/image"

export default function About() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("@teamramos94")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section id="sobre" className="py-16 sm:py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl sm:text-[2rem] font-bold mb-6 heading-primary text-white">
                Team Ramos - <span className="text-red-600">O Seu Treinador 💎</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed mb-8 text-base sm:text-lg font-century">
                <p className="font-semibold text-white">Lapidando Corpo, Mente e Disciplina</p>
                <p>
                  Seja bem-vindo! Aqui, você encontra mais do que um treino, é uma jornada até o seu objetivo. Sou Yago Ramos, treinador especialista em treino para mulheres, e te ajudo a reconquistar a autoestima que você merece!
                </p>
                <p className="text-sm sm:text-base text-gray-400">
                  Bacharel em Educação Física – UNIFACS · Pós-graduado em Fisiologia do Exercício
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href="https://www.instagram.com/teamramos94/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg inline-flex items-center justify-center gap-2 font-century font-semibold hover:scale-[1.02] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <span>SEGUIR NO INSTAGRAM</span>
                  <Instagram className="w-5 h-5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-live="polite"
                  className="min-h-[46px] border-2 border-red-600/80 hover:border-red-600 hover:bg-red-600/10 text-white px-5 py-3 rounded-lg inline-flex items-center justify-center gap-2 font-century text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  {copied ? <Check className="w-4 h-4 text-red-500" /> : <Copy className="w-4 h-4 text-red-500" />}
                  <span>{copied ? "@teamramos94 copiado!" : "Copiar @teamramos94"}</span>
                </button>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-red-600 bg-zinc-900 hover:scale-[1.03] transition-transform shadow-[0_0_30px_rgba(220,38,38,0.25)]">
                <Image
                  src="/images/about_trainer_portrait_1796934933097.jpg"
                  alt="Yago Ramos — Team Ramos"
                  fill
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 224px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
