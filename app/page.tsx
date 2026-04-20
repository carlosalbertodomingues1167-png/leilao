import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChatWidget } from "@/components/chat-widget"
import { HeroBanner } from "@/components/hero-banner"
import { CategoryIcons } from "@/components/category-icons"
import { AuctionCarousel } from "@/components/auction-carousel"
import { LotCarousel } from "@/components/lot-carousel"
import { HowItWorks } from "@/components/how-it-works"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function HomePage() {
  const supabase = await createClient()

  // Get user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get categories with counts
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name")

  // Get auction counts per category
  const { data: auctionCounts } = await supabase.rpc("get_category_counts")

  const categoriesWithCounts =
    categories?.map((cat) => ({
      ...cat,
      count:
        auctionCounts?.find((c: { category_id: string; count: number }) => c.category_id === cat.id)?.count || 0,
    })) || []

  // Get featured auctions (open status)
  const { data: auctions } = await supabase
    .from("auctions")
    .select("*, category:categories(*)")
    .eq("status", "open")
    .order("start_date", { ascending: true })
    .limit(8)

  // Get featured lots
  const { data: lots } = await supabase
    .from("lots")
    .select("*, auction:auctions(*)")
    .eq("status", "available")
    .eq("is_direct_sale", false)
    .order("created_at", { ascending: false })
    .limit(8)

  // Get direct sale lots
  const { data: directSaleLots } = await supabase
    .from("lots")
    .select("*, auction:auctions(*)")
    .eq("status", "available")
    .eq("is_direct_sale", true)
    .order("created_at", { ascending: false })
    .limit(8)

  return (
    <div className="min-h-screen bg-background">
      <Header user={user ? { email: user.email || "" } : null} />

      <main>
        {/* Hero Banner */}
        <section className="py-6">
          <HeroBanner />
        </section>

        {/* Category Navigation */}
        <section className="py-8">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="mb-6 text-center text-xl font-semibold text-foreground">
              Navegue pelas categorias
            </h2>
            <CategoryIcons categories={categoriesWithCounts} />
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="border-b bg-background pb-4">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex gap-4">
              <Button variant="ghost" className="text-foreground">
                Venda Direta
              </Button>
              <Button variant="ghost" className="text-foreground">
                Em Condicional
              </Button>
              <Button variant="ghost" className="text-foreground">
                Arrematados
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Auctions */}
        <section className="py-10">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">Leilões</h2>
              <p className="text-muted-foreground">em destaque</p>
            </div>
            <AuctionCarousel auctions={auctions || []} />
          </div>
        </section>

        {/* Featured Lots */}
        <section className="py-10">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">Lotes</h2>
              <p className="text-muted-foreground">em destaque</p>
            </div>
            <LotCarousel lots={lots || []} />
          </div>
        </section>

        {/* Direct Sale Lots */}
        {directSaleLots && directSaleLots.length > 0 && (
          <section className="py-10">
            <div className="mx-auto max-w-7xl px-4">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground">Compre antes</h2>
                <p className="text-muted-foreground">do Leilão</p>
              </div>
              <LotCarousel lots={directSaleLots} />
            </div>
          </section>
        )}

        {/* How It Works */}
        <HowItWorks />

        {/* CTA */}
        <section className="bg-primary py-12">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <Link href="/cadastro">Cadastre-se agora e participe do Leilão!</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  )
}
