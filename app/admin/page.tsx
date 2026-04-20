import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Gavel, Package, Users, DollarSign } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch stats
  const [
    { count: auctionsCount },
    { count: lotsCount },
    { count: usersCount },
    { data: recentBids },
  ] = await Promise.all([
    supabase.from("auctions").select("*", { count: "exact", head: true }),
    supabase.from("lots").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase
      .from("bids")
      .select("*, lots(title), profiles(nickname)")
      .order("created_at", { ascending: false })
      .limit(10),
  ])

  const stats = [
    {
      title: "Leiloes Ativos",
      value: auctionsCount || 0,
      icon: Gavel,
      color: "text-primary",
    },
    {
      title: "Lotes Totais",
      value: lotsCount || 0,
      icon: Package,
      color: "text-blue-500",
    },
    {
      title: "Usuarios",
      value: usersCount || 0,
      icon: Users,
      color: "text-green-500",
    },
    {
      title: "Lances Hoje",
      value: recentBids?.length || 0,
      icon: DollarSign,
      color: "text-yellow-500",
    },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Bids */}
      <Card>
        <CardHeader>
          <CardTitle>Lances Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          {recentBids && recentBids.length > 0 ? (
            <div className="space-y-4">
              {recentBids.map((bid: {
                id: string
                amount: number
                created_at: string
                lots?: { title: string }
                profiles?: { nickname: string }
              }) => (
                <div
                  key={bid.id}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <div>
                    <p className="font-medium">{bid.lots?.title || "Lote"}</p>
                    <p className="text-sm text-muted-foreground">
                      por {bid.profiles?.nickname || "Usuario"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">
                      R$ {bid.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(bid.created_at).toLocaleString("pt-BR")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              Nenhum lance recente
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
