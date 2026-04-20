import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Plus, Edit, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/date-utils"

export default async function AdminAuctionsPage() {
  const supabase = await createClient()

  const { data: auctions } = await supabase
    .from("auctions")
    .select("*, categories(name)")
    .order("created_at", { ascending: false })

  const statusColors: Record<string, string> = {
    scheduled: "bg-yellow-100 text-yellow-800",
    open: "bg-green-100 text-green-800",
    closed: "bg-gray-100 text-gray-800",
    cancelled: "bg-red-100 text-red-800",
  }

  const statusLabels: Record<string, string> = {
    scheduled: "Agendado",
    open: "Aberto",
    closed: "Fechado",
    cancelled: "Cancelado",
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Leiloes</h1>
        <Button asChild>
          <Link href="/admin/auctions/new">
            <Plus className="h-4 w-4 mr-2" />
            Novo Leilao
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todos os Leiloes</CardTitle>
        </CardHeader>
        <CardContent>
          {auctions && auctions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Codigo
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Titulo
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Categoria
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Lotes
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Abertura
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Acoes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {auctions.map((auction: {
                    id: string
                    code: string
                    title: string
                    slug: string
                    lot_count: number
                    status: string
                    start_date: string
                    categories?: { name: string }
                  }) => (
                    <tr key={auction.id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{auction.code}</td>
                      <td className="py-3 px-4">{auction.title}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {auction.categories?.name || "-"}
                      </td>
                      <td className="py-3 px-4">{auction.lot_count}</td>
                      <td className="py-3 px-4">
                        <Badge className={statusColors[auction.status] || ""}>
                          {statusLabels[auction.status] || auction.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {formatDate(auction.start_date)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/event/${auction.slug}`}
                            className="p-2 hover:bg-muted rounded"
                            target="_blank"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            href={`/admin/auctions/${auction.id}`}
                            className="p-2 hover:bg-muted rounded"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              Nenhum leilao cadastrado
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
