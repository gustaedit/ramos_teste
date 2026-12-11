"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from "lucide-react"

interface StudentStory {
  id: string
  name: string
  firstName: string
  handle: string
  program: string
  result: string
  timeframe: string
  quote: string
  image: string
}

const studentStories: StudentStory[] = [
  {
    id: "emily",
    name: "Emily Bispo",
    firstName: "Emily",
    handle: "@emilybispo",
    program: "Consultoria Online · Treino Feminino",
    result: "Transformação completa",
    timeframe: "12 semanas",
    quote:
      "A mudança que eu queria veio na decisão que tomei, o melhor treino é aquele feito com determinação e foco.",
    image: "/emily-testimonial.jpg",
  },
  {
    id: "maria",
    name: "Maria Silva",
    firstName: "Maria",
    handle: "@mariasilva",
    program: "Método Lapidando Diamantes",
    result: "-15kg em 6 meses",
    timeframe: "6 meses",
    quote:
      "Em 6 meses consegui não só perder peso, mas ganhar confiança e disciplina que levarei para toda vida.",
    image: "/images/story_aluna_maria_1796843873899.jpg",
  },
  {
    id: "juliana",
    name: "Juliana Costa",
    firstName: "Juliana",
    handle: "@julianacosta",
    program: "Consultoria Online · Hipertrofia",
    result: "+6kg de massa magra",
    timeframe: "5 meses",
    quote:
      "O método realmente funciona. Não é só sobre exercício, é sobre mudança de mentalidade e consistência.",
    image: "/images/story_aluna_juliana_1796843874314.jpg",
  },
  {
    id: "camila",
    name: "Camila Rocha",
    firstName: "Camila",
    handle: "@camilarocha",
    program: "Método Lapidando Diamantes",
    result: "Definição muscular e força",
    timeframe: "4 meses",
    quote:
      "Aprendi a treinar com técnica e constância mesmo na rotina corrida. Os resultados vieram rápido e ficaram.",
    image: "/images/story_aluna_camila_1796934934204.jpg",
  },
  {
    id: "ana",
    name: "Ana Beatriz",
    firstName: "Ana",
    handle: "@anabeatriz",
    program: "Consultoria Online · Treino Feminino",
    result: "-10kg e muito mais disposição",
    timeframe: "16 semanas",
    quote:
      "Cada ajuste semanal fez diferença. Hoje tenho prazer em treinar e me reconheço no espelho.",
    image: "/images/story_aluna_ana_1796934934558.jpg",
  },
]

const STORY_DURATION_MS = 4000

interface TransformationsProps {
  scrollToSection?: (sectionId: string) => void
}

export default function Transformations({ scrollToSection }: TransformationsProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isHolding, setIsHolding] = useState(false)

  const elapsedRef = useRef(0)
  const holdTimerRef = useRef<number | null>(null)
  const wasLongPressRef = useRef(false)

  const goToNext = useCallback(() => {
    elapsedRef.current = 0
    setProgress(0)
    setCurrentIndex((prev) => (prev + 1) % studentStories.length)
  }, [])

  const goToPrev = useCallback(() => {
    elapsedRef.current = 0
    setProgress(0)
    setCurrentIndex((prev) => (prev - 1 + studentStories.length) % studentStories.length)
  }, [])

  const selectStory = (index: number) => {
    elapsedRef.current = 0
    setProgress(0)
    setCurrentIndex(index)
  }

  // Pré-carrega todas as imagens dos stories para troca instantânea
  useEffect(() => {
    studentStories.forEach((story) => {
      const img = new window.Image()
      img.src = story.image
    })
  }, [])

  // Garante liberação do estado de pausa por toque em qualquer lugar da janela
  useEffect(() => {
    const releaseHold = () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current)
        holdTimerRef.current = null
      }
      setIsHolding(false)
    }

    window.addEventListener("pointerup", releaseHold)
    window.addEventListener("pointercancel", releaseHold)
    return () => {
      window.removeEventListener("pointerup", releaseHold)
      window.removeEventListener("pointercancel", releaseHold)
    }
  }, [])

  // Avanço automático contínuo dos Stories
  useEffect(() => {
    if (isPaused || isHolding) return

    let lastTick = performance.now()
    let completed = false

    const intervalId = window.setInterval(() => {
      if (completed) return
      const now = performance.now()
      const delta = Math.min(200, Math.max(0, now - lastTick))
      lastTick = now

      elapsedRef.current += delta
      const nextProgress = Math.min(100, (elapsedRef.current / STORY_DURATION_MS) * 100)

      if (nextProgress >= 100) {
        completed = true
        window.clearInterval(intervalId)
        elapsedRef.current = 0
        setProgress(0)
        setCurrentIndex((prev) => (prev + 1) % studentStories.length)
      } else {
        setProgress(nextProgress)
      }
    }, 30)

    return () => {
      completed = true
      window.clearInterval(intervalId)
    }
  }, [isPaused, isHolding, currentIndex])

  const handlePointerDown = () => {
    wasLongPressRef.current = false
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current)
    }
    holdTimerRef.current = window.setTimeout(() => {
      wasLongPressRef.current = true
      setIsHolding(true)
    }, 180)
  }

  const handleZoneClick = (direction: "prev" | "next") => {
    if (wasLongPressRef.current) {
      wasLongPressRef.current = false
      return
    }
    if (direction === "prev") {
      goToPrev()
    } else {
      goToNext()
    }
  }

  const activeStory = studentStories[currentIndex]

  return (
    <section id="transformations" className="py-16 sm:py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 heading-primary">
            Alunos <span className="text-red-600">TR</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-century">
            Veja os resultados reais de quem decidiu transformar sua vida com o método Lapidando Diamantes
          </p>
        </div>

        {/* Avatares estilo Instagram Stories */}
        <div className="mb-8 sm:mb-10 overflow-x-auto no-scrollbar py-1">
          <div
            className="flex items-center gap-3.5 sm:gap-6 w-max mx-auto px-2"
            role="tablist"
            aria-label="Stories das alunas"
          >
            {studentStories.map((story, idx) => {
              const isActive = idx === currentIndex
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectStory(idx)}
                  className="flex flex-col items-center gap-2 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-xl p-1"
                >
                  <div
                    className={`p-[3px] rounded-full transition-transform duration-200 ${
                      isActive
                        ? "bg-gradient-to-tr from-red-600 via-red-500 to-yellow-400 scale-105"
                        : "bg-gray-700 group-hover:bg-red-600/70"
                    }`}
                  >
                    <div className="p-[2px] rounded-full bg-zinc-900">
                      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden">
                        <img
                          src={story.image}
                          alt={story.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-century ${isActive ? "text-white font-semibold" : "text-gray-400"}`}>
                    {story.firstName}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Player Stories 9:16 */}
        <div
          className="relative max-w-[300px] sm:max-w-[340px] md:max-w-[360px] mx-auto"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") goToPrev()
            if (e.key === "ArrowRight") goToNext()
          }}
        >
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Transformação anterior"
            className="hidden sm:flex absolute -left-14 top-1/2 -translate-y-1/2 z-20 bg-black/80 hover:bg-red-600 text-white w-11 h-11 items-center justify-center rounded-full border border-zinc-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Próxima transformação"
            className="hidden sm:flex absolute -right-14 top-1/2 -translate-y-1/2 z-20 bg-black/80 hover:bg-red-600 text-white w-11 h-11 items-center justify-center rounded-full border border-zinc-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="relative w-full aspect-[9/16] rounded-3xl overflow-hidden border-2 border-red-600 bg-black shadow-2xl select-none">
            <img
              key={activeStory.id}
              src={activeStory.image}
              alt={activeStory.name}
              referrerPolicy="no-referrer"
              className="absolute inset-0 z-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-transparent to-black/90 pointer-events-none" />

            {/* Áreas de toque Esquerda / Direita + Segurar para Pausar */}
            <div className="absolute inset-0 z-20 flex" onPointerDown={handlePointerDown}>
              <button
                type="button"
                onClick={() => handleZoneClick("prev")}
                aria-label="Story anterior"
                className="w-1/3 h-full cursor-pointer focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleZoneClick("next")}
                aria-label="Próximo story"
                className="w-2/3 h-full cursor-pointer focus:outline-none"
              />
            </div>

            {/* Barras de progresso e cabeçalho do Story */}
            <div className="relative z-30 p-4 space-y-3 pointer-events-none">
              <div
                className="grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${studentStories.length}, minmax(0, 1fr))` }}
              >
                {studentStories.map((story, idx) => {
                  const fill = idx < currentIndex ? 100 : idx === currentIndex ? progress : 0
                  return (
                    <div key={story.id} className="h-1 rounded-full bg-white/30 overflow-hidden">
                      <div
                        className="h-full w-full bg-white origin-left"
                        style={{ transform: `scaleX(${fill / 100})` }}
                      />
                    </div>
                  )
                })}
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-red-600 shrink-0">
                    <img
                      src={activeStory.image}
                      alt={activeStory.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate font-century">
                      {activeStory.name}
                    </div>
                    <div className="text-[11px] text-gray-300 truncate font-century">
                      {activeStory.handle} · {activeStory.timeframe}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Continuar stories" : "Pausar stories"}
                  className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 hover:bg-red-600 text-white inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Legenda inferior do Story */}
            <div className="absolute inset-x-0 bottom-0 z-30 p-4 sm:p-5 space-y-1.5 pointer-events-none">
              <p className="text-red-500 font-bold text-base sm:text-lg font-century">{activeStory.result}</p>
              <blockquote className="text-white text-xs sm:text-sm italic leading-relaxed font-century">
                “{activeStory.quote}”
              </blockquote>
            </div>
          </div>

          {/* Controles móveis e indicador numérico */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Story anterior"
              className="sm:hidden min-w-[44px] min-h-[44px] rounded-full bg-black/70 hover:bg-red-600 border border-zinc-700 text-white inline-flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-gray-300 text-sm font-century tabular-nums px-3">
              {currentIndex + 1} de {studentStories.length}
            </span>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Próximo story"
              className="sm:hidden min-w-[44px] min-h-[44px] rounded-full bg-black/70 hover:bg-red-600 border border-zinc-700 text-white inline-flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="text-center mt-10">
          <p className="text-gray-300 mb-6 font-century">Quer ser a próxima a transformar sua vida?</p>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => scrollToSection?.("precos")}
              className="min-h-[48px] bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors font-century inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <span>VER PLANOS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/557181751951?text=Ol%C3%A1!%20Quero%20Come%C3%A7ar%20Agora!!"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] border-2 border-red-600 text-white hover:bg-red-600 px-8 py-3.5 rounded-xl font-semibold transition-colors font-century inline-flex items-center justify-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              COMEÇAR AGORA
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
