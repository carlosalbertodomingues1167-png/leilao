"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { Search, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre Nós" },
  { href: "/contato", label: "Fale Conosco" },
]

interface HeaderProps {
  user?: { email: string } | null
}

export function Header({ user }: HeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      router.push(`/busca?q=${encodeURIComponent(search)}`)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-primary shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-tight text-primary-foreground md:text-2xl">
              Auto
            </span>
            <span className="text-xl font-bold leading-tight text-primary-foreground md:text-2xl">
              Landrini
            </span>
          </div>
          <span className="text-xs text-primary-foreground/80">LEILÕES</span>
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground",
                pathname === link.href && "text-primary-foreground underline underline-offset-4"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search */}
        <form onSubmit={handleSearch} className="hidden flex-1 max-w-md lg:flex">
          <div className="relative w-full">
            <Input
              type="search"
              placeholder="O que você está procurando?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border-0 bg-white pl-4 pr-10 text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </form>

        {/* Auth Buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <Button
              variant="outline"
              className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/minha-conta">Minha Conta</Link>
            </Button>
          ) : (
            <>
              <Button
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                asChild
              >
                <Link href="/cadastro">CADASTRE-SE</Link>
              </Button>
              <Button
                variant="ghost"
                className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                asChild
              >
                <Link href="/login">LOGIN</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-primary-foreground lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-primary-foreground/20 bg-primary px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <Input
                type="search"
                placeholder="O que você está procurando?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border-0 bg-white pl-4 pr-10"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </form>

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground",
                  pathname === link.href && "bg-primary-foreground/10 text-primary-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2">
            {user ? (
              <Button
                variant="outline"
                className="w-full border-primary-foreground bg-transparent text-primary-foreground"
                asChild
              >
                <Link href="/minha-conta">Minha Conta</Link>
              </Button>
            ) : (
              <>
                <Button
                  className="w-full bg-primary-foreground text-primary"
                  asChild
                >
                  <Link href="/cadastro">CADASTRE-SE</Link>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-primary-foreground hover:bg-primary-foreground/10"
                  asChild
                >
                  <Link href="/login">LOGIN</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
