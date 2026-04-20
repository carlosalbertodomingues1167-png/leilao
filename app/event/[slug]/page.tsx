import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Clock, MapPin, Tag } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChatWidget } from "@/components/chat-widget"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/format"
import { getTimeRemaining, formatDate } from "@/lib/date-utils"
import type { Auction, Lot } from "@/lib/types"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function AuctionPage({ params }: PageProps) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch auction
  const { data: auction } = await supabase
    .from("auctions")
    .select("*, categories(*)")
    .eq("slug", slug)
    .single()

  if (!auction) {
    notFound()
  }

  // Fetch lots for this auction
  const { data: lots } = await supabase
    .from("lots")
    .select("*")
    .eq("auction_id", auction.id)
    .order("code", { ascending: true })

  const timeRemaining = getTimeRemaining(auction.end_date)
  const auctionLots = (lots || []).filter((lot: Lot) => !lot.is_direct_sale)
  const directSaleLots = (lots || []).filter((lot: Lot) => lot.is_direct_sale)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Auction Header */}
        <div className="bg-card border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Link href="/" className="hover:text-primary">
                Início
              </Link>
              <span>/</span>
              <span>{auction.title}</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{auction.title}</h1>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Tag className="h-4 w-4" />
                    Cód. {auction.code}
                  </span>
                  <span>{auction.lot_count} Lotes</span>
                </div>
              </div>

              <div className="flex flex-col items-end">
                <div className="text-sm text-muted-foreground">
                  Abertura: {formatDate(auction.start_date)}
                </div>
                <div className="text-sm text-muted-foreground">
                  Fechamento: {formatDate(auction.end_date)}
                </div>
                <div className="flex items-center gap-2 mt-2 text-primary font-medium">
                  <Clock className="h-4 w-4" />
                  {timeRemaining.text}
                </div>
              </div>
            </div>

            {auction.is_financing && (
              <div className="inline-block mt-4 px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded">
                Recuperados de Financiamento
              </div>
            )}
          </div>
        </div>

        {/* Lots Grid */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Auction Lots */}
          {auctionLots.length > 0 && (
            <section className="mb-12">
              <h2 className="text-xl font-bold text-foreground mb-6">
                Lotes do Leilão ({auctionLots.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {auctionLots.map((lot: Lot) => (
                  <LotCard key={lot.id} lot={lot} auctionSlug={slug} />
                ))}
              </div>
            </section>
          )}

          {/* Direct Sale Lots */}
          {directSaleLots.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-foreground mb-6">
                Venda Direta ({directSaleLots.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {directSaleLots.map((lot: Lot) => (
                  <LotCard key={lot.id} lot={lot} auctionSlug={slug} isDirectSale />
                ))}
              </div>
            </section>
          )}

          {(!lots || lots.length === 0) && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Nenhum lote disponível neste leilão.
              </p>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="bg-primary py-8 text-center">
          <Link href="/cadastro">
            <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold px-8 py-6 text-lg rounded-full">
              Cadastre-se agora e participe do Leilão!
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  )
}

function LotCard({ 
  lot, 
  auctionSlug, 
  isDirectSale = false 
}: { 
  lot: Lot
  auctionSlug: string
  isDirectSale?: boolean 
}) {
  const timeRemaining = lot.auction_id ? getTimeRemaining(new Date(Date.now() + 86400000 * 3).toISOString()) : null

  return (
    <Link
      href={`/lote/${lot.id}`}
      className="bg-card rounded-lg overflow-hidden border hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-[4/3]">
        <Image
          src={lot.images?.[0] || "/placeholder.jpg"}
          alt={lot.title}
          fill
          className="object-cover"
        />
        {lot.is_financing && (
          <div className="absolute bottom-2 right-2 bg-foreground/80 text-background text-xs px-2 py-1 rounded">
            LOTE FINANCIAMENTO
          </div>
        )}
        {isDirectSale && (
          <div className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded">
            Venda Direta
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-foreground text-sm mb-1">{lot.title}</h3>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Abertura</span>
          <span>Fechamento</span>
        </div>
        
        {timeRemaining && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
            <Clock className="h-3 w-3" />
            <span>{timeRemaining.days} dias</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">
              {isDirectSale ? "Preço" : "Lance Atual"}
            </p>
            <p className="font-bold text-primary">
              {formatCurrency(isDirectSale ? lot.direct_sale_price : lot.current_bid || lot.starting_bid)}
            </p>
          </div>
          
          <Button
            size="sm"
            className={isDirectSale 
              ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground" 
              : "bg-primary hover:bg-primary/90"
            }
          >
            {isDirectSale ? "Venda Direta" : "Acessar"}
          </Button>
        </div>
      </div>
    </Link>
  )
}
