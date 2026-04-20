"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Clock, Plus, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/format"
import { getTimeRemaining } from "@/lib/date-utils"
import { createClient } from "@/lib/supabase/client"
import type { Lot, Bid } from "@/lib/types"

interface BiddingPanelProps {
  lot: Lot
  bids: (Bid & { profiles?: { nickname: string } })[]
  userId?: string
  isRegistered: boolean
}

export function BiddingPanel({ lot, bids, userId, isRegistered }: BiddingPanelProps) {
  const [customBid, setCustomBid] = useState("")
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  const auction = lot.auctions as { end_date: string; slug: string } | undefined
  const timeRemaining = auction ? getTimeRemaining(auction.end_date) : null
  
  const currentBid = lot.current_bid || lot.starting_bid
  const minIncrement = lot.minimum_increment || 100
  
  const quickBids = [
    currentBid + minIncrement,
    currentBid + minIncrement * 2,
    currentBid + minIncrement * 3,
    currentBid + minIncrement * 4,
  ]

  const placeBid = async (amount: number) => {
    if (!userId) {
      router.push("/login")
      return
    }

    if (!isRegistered) {
      setError("Voce precisa se habilitar para este leilao antes de dar lances.")
      return
    }

    if (amount <= currentBid) {
      setError("O lance deve ser maior que o lance atual.")
      return
    }

    setError("")
    
    startTransition(async () => {
      const { error } = await supabase
        .from("bids")
        .insert({
          lot_id: lot.id,
          user_id: userId,
          amount,
        })

      if (error) {
        setError("Erro ao dar lance. Tente novamente.")
        return
      }

      router.refresh()
    })
  }

  const handleCustomBid = () => {
    const amount = parseFloat(customBid.replace(/\D/g, "")) / 100
    if (amount > 0) {
      placeBid(amount)
    }
  }

  const handleRegister = async () => {
    if (!userId) {
      router.push("/login")
      return
    }

    if (!lot.auction_id) return

    const { error } = await supabase
      .from("auction_registrations")
      .insert({
        user_id: userId,
        auction_id: lot.auction_id,
        approved: true,
      })

    if (error && !error.message.includes("duplicate")) {
      setError("Erro ao se habilitar. Tente novamente.")
      return
    }

    router.refresh()
  }

  const formatInputCurrency = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    const amount = parseInt(numbers) / 100
    return amount.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  return (
    <div className="space-y-4 sticky top-4">
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Lance para Lances</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <div>
              <p className="text-muted-foreground">Lance Minimo</p>
              <p className="font-bold">{lot.code}</p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Lote</p>
              <p className="font-bold">{lot.auction_id ? "1 / 1" : "-"}</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardContent className="pt-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between py-2 border-b">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="text-sm text-muted-foreground">Lance Inicial</span>
              </div>
              <span className="font-medium">{formatCurrency(lot.starting_bid)}</span>
            </div>

            {lot.fipe_price && (
              <div className="flex items-center justify-between py-2 border-b">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="text-sm text-muted-foreground">FIPE</span>
                </div>
                <span className="font-medium">{formatCurrency(lot.fipe_price)}</span>
              </div>
            )}

            {lot.market_price && (
              <div className="flex items-center justify-between py-2 border-b">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400" />
                  <span className="text-sm text-muted-foreground">Preco Medio</span>
                </div>
                <span className="font-medium">{formatCurrency(lot.market_price)}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2 mt-4">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                R$
              </span>
              <Input
                type="text"
                value={customBid}
                onChange={(e) => setCustomBid(formatInputCurrency(e.target.value))}
                placeholder="0,00"
                className="pl-10"
              />
            </div>
            <Button onClick={handleCustomBid} disabled={isPending}>
              Enviar
            </Button>
          </div>

          {!isRegistered && (
            <Button
              onClick={handleRegister}
              className="w-full mt-4 bg-primary hover:bg-primary/90"
            >
              Habilitar-se para leilao
            </Button>
          )}

          {timeRemaining && (
            <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{timeRemaining.text}</span>
            </div>
          )}

          <div className="text-center mt-4 py-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">Lance Atual</p>
            <p className="text-2xl font-bold text-foreground">
              {formatCurrency(currentBid)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              *Inclui taxa por Licenciamento, IPVA e DPVAT nao.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-yellow-50 border-yellow-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-yellow-800">
            Observacao
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-yellow-700 space-y-1">
          <p>LOTE VEICULO/DIESEL</p>
          <p>- O AUTOMOVEL E/OU REBOQUE ESTA SUJEITO A VENDA DE IPVA ATRASADOS.</p>
          <p>- TAXA DE LEILOEIRO - DESPESAS.</p>
          <p>OBSERVACAO: PARA A ENTREGA DO VEICULO.</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-4">
          <div className="space-y-2">
            {quickBids.map((amount, idx) => (
              <button
                key={idx}
                onClick={() => placeBid(amount)}
                disabled={isPending || !isRegistered}
                className="w-full flex items-center justify-between py-3 px-4 border rounded-lg hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="h-4 w-4 text-primary" />
                <span className="font-medium">{formatCurrency(amount)}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button
        onClick={isRegistered ? undefined : handleRegister}
        className="w-full bg-primary hover:bg-primary/90 h-12"
        disabled={isRegistered}
      >
        {isRegistered ? "Habilitado para leilao" : "Habilitar-se para leilao"}
      </Button>

      {timeRemaining && (
        <div className="text-center py-4">
          <div className="flex items-center justify-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-xl font-bold text-primary">
              {timeRemaining.days} dias
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {timeRemaining.hours} horas e {timeRemaining.minutes} minutos
          </p>
        </div>
      )}
    </div>
  )
}
