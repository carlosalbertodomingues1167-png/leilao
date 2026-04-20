import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Lot } from "@/lib/types"
import { formatCurrency } from "@/lib/format"
import { formatDistanceToNow } from "@/lib/date-utils"

interface LotCardProps {
  lot: Lot
  showAuction?: boolean
}

export function LotCard({ lot, showAuction }: LotCardProps) {
  const isDirectSale = lot.is_direct_sale

  return (
    <div className="group overflow-hidden rounded-xl bg-card shadow-md transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3]">
        <Image
          src={lot.images?.[0] || "/placeholder-vehicle.jpg"}
          alt={lot.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        {lot.is_financing && (
          <div className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs text-white">
            LOTE
            <br />
            FINANCIAMENTO
          </div>
        )}
        {isDirectSale && (
          <Badge className="absolute right-3 top-3 bg-red-500 text-white">
            Venda Direta
          </Badge>
        )}
      </div>

      <div className="p-4">
        <h3 className="mb-2 font-semibold text-foreground">{lot.title}</h3>

        {lot.location && (
          <div className="mb-2 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{lot.location}</span>
          </div>
        )}

        <div className="mb-3 grid grid-cols-2 gap-2 text-sm">
          {lot.auction && (
            <>
              <div>
                <p className="text-muted-foreground">Abertura</p>
                <p className="font-medium">
                  {new Date(lot.auction.start_date).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Fechamento</p>
                <p className="font-medium">
                  {new Date(lot.auction.end_date).toLocaleDateString("pt-BR")}
                </p>
              </div>
            </>
          )}
        </div>

        {lot.auction && (
          <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{formatDistanceToNow(new Date(lot.auction.end_date))}</span>
          </div>
        )}

        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              {isDirectSale ? "Lance Mínimo" : "Lance Atual"}
            </p>
            <p className="text-lg font-bold text-primary">
              {formatCurrency(lot.current_bid || lot.starting_bid)}
            </p>
          </div>
          {isDirectSale && (
            <Badge variant="outline" className="border-primary text-primary">
              Venda Direta
            </Badge>
          )}
        </div>

        <Button
          className="w-full"
          variant={isDirectSale ? "secondary" : "default"}
          asChild
        >
          <Link href={`/lote/${lot.id}`}>
            {isDirectSale ? "Venda Direta" : "Acessar"}
          </Link>
        </Button>
      </div>
    </div>
  )
}
