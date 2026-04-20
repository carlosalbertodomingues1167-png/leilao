"use client"

import { AuctionCard } from "@/components/auction-card"
import { Carousel } from "@/components/carousel"
import type { Auction } from "@/lib/types"

interface AuctionCarouselProps {
  auctions: Auction[]
}

export function AuctionCarousel({ auctions }: AuctionCarouselProps) {
  if (auctions.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-muted-foreground/30 p-8 text-center">
        <p className="text-muted-foreground">Nenhum leilão disponível no momento.</p>
      </div>
    )
  }

  return (
    <Carousel
      itemsPerView={{ mobile: 1, tablet: 2, desktop: 4 }}
    >
      {auctions.map((auction) => (
        <AuctionCard key={auction.id} auction={auction} />
      ))}
    </Carousel>
  )
}
