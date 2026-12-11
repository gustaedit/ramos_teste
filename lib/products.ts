export interface StoreProduct {
  id: number
  name: string
  price: number
  originalPrice: number
  image: string
  category: "Camisetas" | "Regatas" | "Acessórios" | "Shorts" | "Casacos" | "Calças"
  description: string
  sizes: string[]
}

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 1,
    name: "Camiseta Team Ramos",
    price: 49.9,
    originalPrice: 69.9,
    image: "/images/product_tshirt_ramos_1796843560339.jpg",
    category: "Camisetas",
    description: "Algodão penteado de alta gramatura com emblema bordado TR no peito.",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 2,
    name: "Regata Treino Dry-Fit",
    price: 39.9,
    originalPrice: 54.9,
    image: "/images/product_tank_top_1796843560219.jpg",
    category: "Regatas",
    description: "Tecido respirável microperfurado com costura reforçada para treinos intensos.",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 3,
    name: "Garrafa Térmica Team Ramos",
    price: 29.9,
    originalPrice: 39.9,
    image: "/images/product_bottle_tr_1796934934105.jpg",
    category: "Acessórios",
    description: "Aço inoxidável 500 ml com isolamento térmico e acabamento fosco.",
    sizes: ["500 ml"],
  },
  {
    id: 4,
    name: "Shorts Treino Performance",
    price: 59.9,
    originalPrice: 79.9,
    image: "/images/product_shorts_tr_1796934933801.jpg",
    category: "Shorts",
    description: "Modelagem atlética dry-fit com bolsos laterais com zíper oculto.",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 5,
    name: "Casaco Moletom TR",
    price: 89.9,
    originalPrice: 119.9,
    image: "/images/product_hoodie_ramos_1796843561450.jpg",
    category: "Casacos",
    description: "Moletom pesado com capuz estruturado e monograma TR bordado.",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 6,
    name: "Calça Legging Compressão",
    price: 69.9,
    originalPrice: 94.9,
    image: "/images/product_legging_fitness_1796843562521.jpg",
    category: "Calças",
    description: "Cós alto anatômico com compressão firme e zero transparência.",
    sizes: ["P", "M", "G", "GG"],
  },
]

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}
