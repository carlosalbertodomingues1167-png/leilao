import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChatWidget } from "@/components/chat-widget"
import { LotDetails } from "@/components/lot-details"
import { BiddingPanel } from "@/components/bidding-panel"
import type { Lot } from "@/lib/types"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function LotPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Fetch lot with auction info
  const { data: lot } = await supabase
    .from("lots")
    .select("*, auctions(*)")
    .eq("id", id)
    .single()

  if (!lot) {
    notFound()
  }

  // Fetch bids for this lot
  const { data: bids } = await supabase
    .from("bids")
    .select("*, profiles(nickname)")
    .eq("lot_id", id)
    .order("created_at", { ascending: false })
    .limit(10)

  // Get current user
  const { data: { user } } = await supabase.auth.getUser()

  // Check if user is registered for this auction
  let isRegistered = false
  if (user && lot.auction_id) {
    const { data: registration } = await supabase
      .from("auction_registrations")
      .select("*")
      .eq("user_id", user.id)
      .eq("auction_id", lot.auction_id)
      .single()
    
    isRegistered = !!registration?.approved
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-card border-b">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary">
                Início
              </Link>
              <span>/</span>
              {lot.auctions && (
                <>
                  <Link 
                    href={`/event/${lot.auctions.slug}`} 
                    className="hover:text-primary"
                  >
                    {lot.auctions.title}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-foreground">{lot.title}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Lot Details - Left Side */}
            <div className="lg:col-span-2">
              <LotDetails lot={lot as Lot} />
            </div>

            {/* Bidding Panel - Right Side */}
            <div className="lg:col-span-1">
              <BiddingPanel 
                lot={lot as Lot} 
                bids={bids || []}
                userId={user?.id}
                isRegistered={isRegistered}
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary py-8 text-center mt-8">
          <Link href="/cadastro">
            <button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold px-8 py-3 text-lg rounded-full">
              Cadastre-se agora e participe do Leilão!
            </button>
          </Link>
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  )
}
