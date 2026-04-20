"use client"

import { LotCard } from "@/components/lot-card"
import { Carousel } from "@/components/carousel"
import type { Lot } from "@/lib/types"

interface LotCarouselProps {
  lots: Lot[]
}

export function LotCarousel({ lots }: LotCarouselProps) {
  if (lots.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-muted-foreground/30 p-8 text-center">
        <p className="text-muted-foreground">Nenhum lote disponível no momento.</p>
      </div>
    )
  }

  return (
    <Carousel
      itemsPerView={{ mobile: 1, tablet: 2, desktop: 4 }}
    >
      {lots.map((lot) => (
        <LotCard key={lot.id} lot={lot} />
      ))}
    </Carousel>
  )
}
