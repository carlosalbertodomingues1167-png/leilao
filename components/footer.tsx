import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Institucional */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Institucional</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/sobre" className="hover:text-primary-foreground">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/como-funciona" className="hover:text-primary-foreground">
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link href="/termos" className="hover:text-primary-foreground">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-primary-foreground">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Leilões */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Leilões</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/?categoria=veiculos" className="hover:text-primary-foreground">
                  Veículos
                </Link>
              </li>
              <li>
                <Link href="/?categoria=motocicletas" className="hover:text-primary-foreground">
                  Motocicletas
                </Link>
              </li>
              <li>
                <Link href="/?categoria=caminhoes" className="hover:text-primary-foreground">
                  Caminhões
                </Link>
              </li>
              <li>
                <Link href="/?categoria=embarcacoes" className="hover:text-primary-foreground">
                  Embarcações
                </Link>
              </li>
              <li>
                <Link href="/?categoria=agricolas" className="hover:text-primary-foreground">
                  Agrícolas
                </Link>
              </li>
            </ul>
          </div>

          {/* Área do Arrematante */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Área do Arrematante</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/cadastro" className="hover:text-primary-foreground">
                  Cadastre-se
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary-foreground">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/minha-conta" className="hover:text-primary-foreground">
                  Minha Conta
                </Link>
              </li>
              <li>
                <Link href="/meus-lances" className="hover:text-primary-foreground">
                  Meus Lances
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contato</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p>(44) 4444-4444</p>
                  <p>(11) 9 6563-1183</p>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>contato@autolandrini.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Rua Vitória Régia, 123
                  <br />
                  Campestre - Santo André/SP
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            &copy; {new Date().getFullYear()} Auto Landrini Leilões. Todos os direitos
            reservados.
          </p>
          <p className="mt-2">
            Atendimento de Segunda à Sexta-feira das 9h às 18h.
          </p>
        </div>
      </div>
    </footer>
  )
}
