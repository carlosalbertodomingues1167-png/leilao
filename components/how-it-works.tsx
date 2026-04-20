import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function HowItWorks() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Leilão Online</h2>
            <h3 className="mb-4 text-xl text-muted-foreground">Como funciona?</h3>
            <p className="mb-4 text-muted-foreground">
              Você já pensou em participar de um leilão online? Saiba mais sobre como funciona, as vantagens
              e estratégias para arrematar o melhor lance.
            </p>
            <p className="mb-6 text-muted-foreground">
              Descubra como as oportunidades em um simples leilão, entenda como fazer escolhas
              inteligentes e evite armadilhas. Confira!
            </p>
            <Button variant="outline" asChild>
              <Link href="/como-funciona">Entenda como funciona</Link>
            </Button>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <Image
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800"
              alt="Veículos em leilão"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
