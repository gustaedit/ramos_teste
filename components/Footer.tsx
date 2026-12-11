"use client"

import Link from "next/link"
import { Mail, MessageCircle, Instagram } from "lucide-react"

interface FooterProps {
  scrollToSection: (sectionId: string) => void
}

export default function Footer({ scrollToSection }: FooterProps) {
  const navigationItems = [
    { label: "Home", id: "inicio" },
    { label: "Sobre mim", id: "sobre" },
    { label: "Serviços", id: "servicos" },
    { label: "Contato", id: "contato" },
    { label: "Planos", id: "precos" },
  ]

  return (
    <footer className="bg-black py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div>
            <h3 className="text-xl font-bold mb-4 heading-primary text-white">
              TEAM RAM<span className="text-red-600">O</span>S
            </h3>
            <div className="space-y-1">
              <a
                href="mailto:TeamRamos@gmail.com"
                className="min-h-[36px] inline-flex items-center text-gray-400 hover:text-red-500 transition-colors font-century"
              >
                <Mail className="w-4 h-4 mr-2 shrink-0" />
                <span>TeamRamos@gmail.com</span>
              </a>
              <div>
                <a
                  href="https://wa.me/557181751951"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] inline-flex items-center text-gray-400 hover:text-red-500 transition-colors font-century"
                >
                  <MessageCircle className="w-4 h-4 mr-2 shrink-0" />
                  <span>+55 71 8175-1951</span>
                </a>
              </div>
            </div>
            <p className="text-gray-500 text-sm mt-4 font-century">© 2026 TEAM RAMOS.</p>
            <p className="text-gray-500 text-sm font-century">Todos os direitos reservados.</p>
          </div>

          <div>
            <h4 className="font-bold mb-4 heading-secondary text-white">Links</h4>
            <div className="flex flex-col items-start space-y-1 text-gray-400">
              {navigationItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className="min-h-[36px] inline-flex items-center hover:text-red-500 transition-colors font-century text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/loja"
                className="min-h-[36px] inline-flex items-center hover:text-red-500 transition-colors font-century focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                Loja
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 heading-secondary text-white">Redes Sociais</h4>
            <div className="flex flex-col items-start space-y-1 text-gray-400">
              <a
                href="https://www.instagram.com/teamramos94/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] inline-flex items-center gap-2 hover:text-red-500 cursor-pointer transition-colors font-century focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://wa.me/557181751951"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] inline-flex items-center gap-2 hover:text-red-500 cursor-pointer transition-colors font-century focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
