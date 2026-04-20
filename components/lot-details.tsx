"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Clock, MapPin, Tag, FileText } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { formatCurrency } from "@/lib/format"
import type { Lot } from "@/lib/types"

interface LotDetailsProps {
  lot: Lot
}

export function LotDetails({ lot }: LotDetailsProps) {
  const [currentImage, setCurrentImage] = useState(0)
  const images = lot.images || []

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  const specs = [
    { label: "Marca", value: lot.brand },
    { label: "Modelo", value: lot.model },
    { label: "Ano Fabricação", value: lot.year_manufacture },
    { label: "Ano Modelo", value: lot.year_model },
    { label: "Cor", value: lot.color },
    { label: "Combustível", value: lot.fuel },
    { label: "Câmbio", value: lot.transmission },
    { label: "Km", value: lot.mileage?.toLocaleString("pt-BR") },
    { label: "Placa", value: lot.plate ? `***${lot.plate.slice(-4)}` : "—" },
    { label: "Chassi", value: lot.chassis ? `***${lot.chassis.slice(-6)}` : "—" },
    { label: "Motor", value: lot.engine },
    { label: "Potência", value: lot.power },
    { label: "Portas", value: lot.doors },
    { label: "Lugares", value: lot.seats },
    { label: "Condição", value: lot.condition },
    { label: "Localização", value: lot.location },
  ].filter((spec) => spec.value)

  // Mock data for FIPE table
  const fipeData = [
    { month: "Janeiro/2026", fipe: lot.fipe_price, avgPrice: lot.market_price },
    { month: "Fevereiro/2026", fipe: lot.fipe_price ? lot.fipe_price * 0.99 : null, avgPrice: lot.market_price ? lot.market_price * 0.99 : null },
    { month: "Março/2026", fipe: lot.fipe_price ? lot.fipe_price * 0.98 : null, avgPrice: lot.market_price ? lot.market_price * 0.98 : null },
  ]

  return (
    <div className="space-y-6">
      {/* Title & Badges */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">{lot.title}</h1>
        <div className="flex items-center gap-2 mt-2">
          {lot.is_financing && (
            <Badge className="bg-foreground text-background">
              Recuperados de Financiamento
            </Badge>
          )}
          {lot.is_direct_sale && (
            <Badge variant="destructive">Venda Direta</Badge>
          )}
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
        {images.length > 0 ? (
          <>
            <Image
              src={images[currentImage]}
              alt={`${lot.title} - Imagem ${currentImage + 1}`}
              fill
              className="object-cover"
            />
            
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            {lot.is_financing && (
              <div className="absolute bottom-4 right-4 bg-foreground/90 text-background px-3 py-1 rounded text-sm font-medium">
                LOTE FINANCIAMENTO
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            Sem imagem disponível
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={`relative w-20 h-16 rounded overflow-hidden flex-shrink-0 border-2 ${
                currentImage === idx ? "border-primary" : "border-transparent"
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Description */}
      <Accordion type="single" collapsible className="w-full" defaultValue="description">
        <AccordionItem value="description">
          <AccordionTrigger className="text-lg font-semibold">
            Descrição
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {specs.map((spec, idx) => (
                <div key={idx}>
                  <p className="text-xs text-muted-foreground uppercase">{spec.label}</p>
                  <p className="font-medium text-foreground">{spec.value}</p>
                </div>
              ))}
            </div>

            {lot.description && (
              <p className="mt-4 text-muted-foreground">{lot.description}</p>
            )}
          </AccordionContent>
        </AccordionItem>

        {/* FIPE Table */}
        {lot.fipe_price && (
          <AccordionItem value="fipe">
            <AccordionTrigger className="text-lg font-semibold">
              Histórico de Lances
            </AccordionTrigger>
            <AccordionContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 text-muted-foreground font-medium">Mês/Ano</th>
                      <th className="text-right py-2 text-muted-foreground font-medium">FIPE</th>
                      <th className="text-right py-2 text-muted-foreground font-medium">Preço Médio</th>
                      <th className="text-right py-2 text-muted-foreground font-medium">Diferença</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fipeData.map((row, idx) => (
                      <tr key={idx} className="border-b">
                        <td className="py-2 text-primary">{row.month}</td>
                        <td className="py-2 text-right">{row.fipe ? formatCurrency(row.fipe) : "—"}</td>
                        <td className="py-2 text-right">{row.avgPrice ? formatCurrency(row.avgPrice) : "—"}</td>
                        <td className="py-2 text-right text-primary">
                          {row.fipe && row.avgPrice 
                            ? formatCurrency(row.fipe - row.avgPrice) 
                            : "—"
                          }
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {/* Visitação */}
        <AccordionItem value="visitation">
          <AccordionTrigger className="text-lg font-semibold">
            Visitação
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <p>
                <strong>Visitação:</strong> Lote será entregue ao Lote, das{" "}
                <span className="text-primary">09:00h</span> às{" "}
                <span className="text-primary">18:00h</span>.
              </p>
              <p>
                <strong>Retirada:</strong> De 72h à retirada do lance a{" "}
                <span className="text-primary">comprovação do pagamento</span>.
              </p>
              <p>
                <strong>Endereço:</strong> Lote será entregue ao Lote.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Condições de Venda */}
        <AccordionItem value="conditions">
          <AccordionTrigger className="text-lg font-semibold">
            Condições de Venda
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 text-sm text-muted-foreground">
              <p>
                <strong>LOTE VEÍCULO:</strong> - Quem é que define a aceitação...
              </p>
              <p>
                Os veículos não passam por nenhum tipo de vistoria técnica ou mecânica. 
                São vendidos no estado em que se encontram, sem garantia de nenhum tipo.
              </p>
              <p>
                <strong>Documentação:</strong> O arrematante é responsável por todas as 
                transferências e pendências documentais.
              </p>
              <p>
                <strong>Taxas:</strong> IPVA e licenciamento são de responsabilidade do arrematante.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Importante */}
        <AccordionItem value="important">
          <AccordionTrigger className="text-lg font-semibold">
            Importante
          </AccordionTrigger>
          <AccordionContent>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>
                Não realize a arrecadação a arrematar somente em Leilão Landrini Oficial, 
                documentação que é trâmites.
              </li>
              <li>
                Clique na apresentação do Valor Pago: a apresentação em transferência 
                em enviado a cada 24 horas para e empresa a aferição.
              </li>
              <li>
                O Prazo para liberação do veículo: entrada do veículo é de até 24 horas 
                a entrada do Valor Pago.
              </li>
              <li>
                Código da liberação de 24h a 144h úteis da apresentação inicial na 
                conta bancária arrecadação.
              </li>
            </ol>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
