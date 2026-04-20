"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const banners = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=1920",
    title: "VEÍCULOS PARA",
    subtitle: "USAR OU INVESTIR",
    description: "Já prontos para sair!",
    date: "Quinta-feira às 09h30",
    badge: "IPVA 2026 PAGO",
    cta: "QUERO PARTICIPAR",
    href: "/leilao/recuperados-financiamento-31",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920",
    title: "CAMINHÕES E",
    subtitle: "MÁQUINAS",
    description: "Oportunidades únicas!",
    date: "Sexta-feira às 10h00",
    badge: "LOTE FINANCIAMENTO",
    cta: "VER LEILÃO",
    href: "/leilao/recuperados-financiamento-117",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1920",
    title: "EMBARCAÇÕES E",
    subtitle: "JET SKIS",
    description: "Aproveite o verão!",
    date: "Sábado às 09h00",
    badge: "NOVIDADE",
    cta: "CONFERIR",
    href: "/leilao/leilao-embarcacoes-149",
  },
]

export function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length)
  }

  const banner = banners[currentIndex]

  return (
    <section className="relative mx-auto max-w-7xl px-4">
      <div className="relative overflow-hidden rounded-2xl">
        <div className="relative aspect-[21/9] md:aspect-[3/1]">
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="px-8 md:px-16">
              <h2 className="text-2xl font-bold text-white md:text-4xl lg:text-5xl">
                {banner.title}
                <br />
                {banner.subtitle}
              </h2>
              <p className="mt-2 text-lg text-white/90 md:text-xl">
                {banner.description}
              </p>
              <p className="mt-1 text-white/80">{banner.date}</p>
              <div className="mt-4 inline-block rounded border-2 border-secondary bg-secondary px-4 py-1 font-semibold text-secondary-foreground">
                {banner.badge}
              </div>
              <div className="mt-6">
                <Button
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  asChild
                >
                  <Link href={banner.href}>{banner.cta}</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Quality Badge */}
          <div className="absolute right-8 top-8 hidden md:block">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-dashed border-secondary bg-secondary/90">
              <div className="text-center">
                <p className="text-xs font-bold text-secondary-foreground">QUALIDADE</p>
                <p className="text-xs font-bold text-secondary-foreground">GARANTIDA</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition hover:bg-white/30"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition hover:bg-white/30"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="mt-4 flex justify-center gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={cn(
              "h-3 w-3 rounded-full transition-colors",
              index === currentIndex
                ? "bg-primary"
                : "bg-primary/30 hover:bg-primary/50"
            )}
          />
        ))}
      </div>
    </section>
  )
}
