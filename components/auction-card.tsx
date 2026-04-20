import Image from "next/image"
import Link from "next/link"
import { Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Auction } from "@/lib/types"
import { formatDistanceToNow } from "@/lib/date-utils"

interface AuctionCardProps {
  auction: Auction
}

export function AuctionCard({ auction }: AuctionCardProps) {
  const timeRemaining = formatDistanceToNow(new Date(auction.end_date))

  return (
    <div className="group overflow-hidden rounded-xl bg-card shadow-md transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3]">
        <Image
          src={auction.image_url || "/placeholder-auction.jpg"}
          alt={auction.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <Badge className="absolute right-3 top-3 bg-white/90 text-foreground">
          {auction.lot_count} Lotes
        </Badge>
        {auction.is_financing && (
          <div className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs text-white">
            LOTE
            <br />
            FINANCIAMENTO
          </div>
        )}
        <Badge
          variant="secondary"
          className="absolute bottom-3 left-3 bg-black/70 text-white"
        >
          {auction.title}
        </Badge>
        <span className="absolute left-3 top-3 text-xs text-white/80">
          Cód. {auction.code}
        </span>
      </div>

      <div className="p-4">
        <div className="mb-3 grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-muted-foreground">Abertura</p>
            <p className="font-medium">
              {new Date(auction.start_date).toLocaleDateString("pt-BR")} -{" "}
              {new Date(auction.start_date).toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Fechamento</p>
            <p className="font-medium">
              {new Date(auction.end_date).toLocaleDateString("pt-BR")} -{" "}
              {new Date(auction.end_date).toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{timeRemaining}</span>
        </div>

        <Button className="w-full" asChild>
          <Link href={`/leilao/${auction.slug}`}>Aberto para Lances</Link>
        </Button>
      </div>
    </div>
  )
}
