"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  Copy,
  Truck,
  RefreshCw,
  Award,
  MessageCircle,
} from "lucide-react"
import { STORE_PRODUCTS, formatBRL, type StoreProduct } from "@/lib/products"

interface CartItem {
  product: StoreProduct
  size: string
  quantity: number
}

const CART_STORAGE_KEY = "team-ramos-store-cart"

export default function LojaPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos")
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>(() =>
    Object.fromEntries(STORE_PRODUCTS.map((p) => [p.id, p.sizes[0]]))
  )
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartLoaded, setCartLoaded] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [justAddedId, setJustAddedId] = useState<number | null>(null)
  const [copiedOrder, setCopiedOrder] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setCart(parsed)
      }
    } catch {
      // ignore storage errors
    } finally {
      setCartLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!cartLoaded) return
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // ignore storage errors
    }
  }, [cart, cartLoaded])

  useEffect(() => {
    if (!isCartOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isCartOpen])

  const categories = ["Todos", "Camisetas", "Regatas", "Shorts", "Casacos", "Calças", "Acessórios"]

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Todos") return STORE_PRODUCTS
    return STORE_PRODUCTS.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)

  const handleAddToCart = (product: StoreProduct) => {
    const size = selectedSizes[product.id] || product.sizes[0]
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.size === size)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, size, quantity: 1 }]
    })
    setJustAddedId(product.id)
    setTimeout(() => setJustAddedId((curr) => (curr === product.id ? null : curr)), 1600)
  }

  const updateQuantity = (productId: number, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeItem = (productId: number, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.size === size)))
  }

  const clearCart = () => {
    setCart([])
  }

  const orderSummaryText = useMemo(() => {
    if (cart.length === 0) return ""
    const lines = cart.map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} (${item.size}) — ${formatBRL(
          item.product.price * item.quantity
        )}`
    )
    return `Olá! Tenho interesse nos seguintes produtos da Loja Team Ramos:\n\n${lines.join(
      "\n"
    )}\n\nSubtotal: ${formatBRL(subtotal)}`
  }, [cart, subtotal])

  const whatsappOrderUrl = orderSummaryText
    ? `https://wa.me/557181751951?text=${encodeURIComponent(orderSummaryText)}`
    : "https://wa.me/557181751951"

  const handleCopyOrder = async () => {
    if (!orderSummaryText) return
    try {
      await navigator.clipboard.writeText(orderSummaryText)
      setCopiedOrder(true)
      setTimeout(() => setCopiedOrder(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="min-h-screen bg-black text-white font-century">
      {/* Header da Loja */}
      <header className="bg-black/95 backdrop-blur-md sticky top-0 z-40 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            aria-label="Voltar ao site principal"
            className="min-h-[40px] min-w-[40px] inline-flex items-center gap-2 text-white hover:text-red-500 transition-colors whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline font-century text-sm font-medium">Voltar</span>
          </Link>

          <h1 className="text-base sm:text-xl md:text-2xl font-bold font-weezer text-center truncate">
            TEAM RAM<span className="text-red-600">O</span>S STORE
          </h1>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="min-h-[40px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <ShoppingCart className="w-4 h-4 shrink-0" />
            <span>Sacola ({totalItems})</span>
          </button>
        </div>
      </header>

      {/* Hero da Loja */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden bg-black">
        <img
          src="/images/loja_hero_banner_1796934933832.jpg"
          alt="Coleção Oficial Team Ramos"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent font-weezer drop-shadow-lg">
            LOJA TEAM RAMOS
          </h2>
          <p className="text-lg sm:text-xl text-gray-200 mb-2 font-century">Vista-se como um campeão</p>
          <p className="text-sm sm:text-base text-red-400 font-semibold font-century">
            Frete grátis acima de R$ 100 para todo o Brasil
          </p>
        </div>
      </section>

      {/* Produtos */}
      <section className="py-12 sm:py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filtros de Categoria */}
          <div
            role="tablist"
            aria-label="Filtrar produtos por categoria"
            className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-2 mb-10 sm:mb-12 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors font-century whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                    isSelected
                      ? "bg-red-600 text-white"
                      : "bg-gray-900 text-gray-300 hover:bg-gray-800 border border-gray-800"
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const selectedSize = selectedSizes[product.id] || product.sizes[0]
              const wasJustAdded = justAddedId === product.id

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl shadow-2xl overflow-hidden hover:-translate-y-1.5 transition-transform duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 right-3 bg-yellow-400 text-black px-2.5 py-1 rounded-md text-xs font-bold tabular-nums shadow-sm">
                        -30%
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 pb-3 text-black">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-red-600 font-century">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-0.5" aria-label="Avaliação 5 de 5 estrelas">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold mb-1.5 font-weezer">{product.name}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4 font-century">
                        {product.description}
                      </p>

                      {/* Seleção de tamanho */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))}
                            className={`min-w-[42px] min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                              selectedSize === size
                                ? "bg-black text-white border-black"
                                : "bg-gray-100 text-gray-800 border-gray-300 hover:border-black"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-baseline gap-2.5 mb-2 tabular-nums">
                        <span className="text-sm sm:text-base text-gray-500 line-through font-century">
                          {formatBRL(product.originalPrice)}
                        </span>
                        <span className="text-2xl font-bold text-red-600 font-century">
                          {formatBRL(product.price)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-2">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 font-bold py-3 rounded-xl text-base transition-all duration-200 shadow-md hover:shadow-lg font-century whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                        wasJustAdded
                          ? "bg-black text-white"
                          : "bg-gradient-to-r from-red-500 to-red-600 hover:opacity-95 text-white"
                      }`}
                    >
                      {wasJustAdded ? (
                        <>
                          <Check className="w-5 h-5" />
                          <span>ADICIONADO À SACOLA</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5" />
                          <span>COMPRAR AGORA</span>
                        </>
                      )}
                    </button>

                    {totalItems > 0 && wasJustAdded && (
                      <button
                        type="button"
                        onClick={() => setIsCartOpen(true)}
                        className="w-full min-h-[40px] rounded-xl border border-gray-300 hover:border-black text-xs font-bold text-gray-800 transition-colors"
                      >
                        Abrir Sacola ({totalItems})
                      </button>
                    )}

                    <p className="text-center text-xs text-gray-500 pt-1 font-century">
                      Parcelamento em até 6x sem juros no pedido
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Seção de Benefícios */}
      <section className="py-16 sm:py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6 border-2 border-red-600 rounded-xl bg-gray-800/50">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-red-600/15 border border-red-600/40 flex items-center justify-center text-red-500">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-weezer text-white">Frete Grátis</h3>
              <p className="text-gray-300 text-sm font-century">Acima de R$ 100 para todo Brasil</p>
            </div>

            <div className="text-center p-6 border-2 border-red-600 rounded-xl bg-gray-800/50">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-red-600/15 border border-red-600/40 flex items-center justify-center text-red-500">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-weezer text-white">Troca Garantida</h3>
              <p className="text-gray-300 text-sm font-century">30 dias para trocar ou devolver</p>
            </div>

            <div className="text-center p-6 border-2 border-red-600 rounded-xl bg-gray-800/50">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-red-600/15 border border-red-600/40 flex items-center justify-center text-red-500">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-weezer text-white">Qualidade Premium</h3>
              <p className="text-gray-300 text-sm font-century">Materiais de alta qualidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer da Loja */}
      <footer className="bg-black py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl font-bold mb-4 font-weezer">
            TEAM RAM<span className="text-red-600">O</span>S STORE
          </h3>
          <p className="text-gray-400 text-sm font-century">© 2026 Team Ramos Store. Todos os direitos reservados.</p>
          <div className="mt-4">
            <Link
              href="/"
              className="min-h-[40px] inline-flex items-center text-red-500 hover:text-red-400 transition-colors font-century font-medium"
            >
              Voltar ao site principal
            </Link>
          </div>
        </div>
      </footer>

      {/* Gaveta da Sacola */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Sua sacola">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full sm:max-w-md bg-gray-950 border-l border-gray-800 h-full flex flex-col text-white">
            <div className="px-5 sm:px-6 py-4 border-b border-gray-800 flex items-center justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-bold font-weezer tabular-nums">
                Sua Sacola ({totalItems})
              </h2>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="min-h-[36px] px-2.5 text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors"
                  >
                    Limpar
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Fechar sacola"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-gray-400 hover:text-white rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingCart className="w-10 h-10 text-gray-600 mx-auto" />
                  <p className="font-semibold text-gray-300">Sua sacola está vazia</p>
                  <p className="text-sm text-gray-500">Adicione produtos da loja para montar seu pedido.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 p-4 rounded-xl bg-gray-900 border border-gray-800"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-sm truncate">{item.product.name}</h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id, item.size)}
                          aria-label={`Remover ${item.product.name}`}
                          className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center text-gray-500 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 mb-3">Tamanho: {item.size}</p>
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-gray-700 rounded-lg">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.size, -1)}
                            aria-label="Diminuir quantidade"
                            className="w-9 h-9 inline-flex items-center justify-center hover:text-red-500"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.size, 1)}
                            aria-label="Aumentar quantidade"
                            className="w-9 h-9 inline-flex items-center justify-center hover:text-red-500"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-red-500 tabular-nums">
                          {formatBRL(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 sm:p-6 border-t border-gray-800 bg-black space-y-3">
                <div className="text-xs text-gray-400 tabular-nums">
                  {subtotal >= 100
                    ? "Frete grátis desbloqueado para este pedido!"
                    : `Faltam ${formatBRL(100 - subtotal)} para frete grátis.`}
                </div>
                <div className="flex items-center justify-between text-lg font-bold tabular-nums">
                  <span>Subtotal</span>
                  <span className="text-red-500">{formatBRL(subtotal)}</span>
                </div>
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:opacity-95 text-white font-bold py-3.5 rounded-xl transition-opacity whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>FINALIZAR NO WHATSAPP</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  aria-live="polite"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-700 hover:border-red-600 text-xs sm:text-sm font-semibold text-gray-200 transition-colors"
                >
                  {copiedOrder ? <Check className="w-4 h-4 text-red-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedOrder ? "Resumo copiado!" : "Copiar resumo do pedido"}</span>
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
