"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError("E-mail ou senha incorretos")
      setLoading(false)
      return
    }

    router.push("/")
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary h-14 flex items-center justify-between px-4">
        <Link href="/">
          <svg
            viewBox="0 0 100 80"
            className="h-10 w-12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M30 10L50 70M50 70L70 10M50 70L50 80M40 40H60"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              className="text-foreground"
            />
          </svg>
        </Link>
        <Link
          href="/cadastro"
          className="text-primary-foreground font-medium hover:underline"
        >
          Criar minha conta
        </Link>
      </header>

      {/* Login Form */}
      <main className="max-w-md mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold text-center text-foreground mb-8 italic">
          Entre com a sua conta
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
              {error}
            </div>
          )}

          <div>
            <Input
              type="email"
              placeholder="E-mail ou Apelido"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 border-primary/30 focus:border-primary"
              required
            />
          </div>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Confirmar Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-14 border-primary/30 focus:border-primary pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>

          <Button
            type="submit"
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <div className="text-center mt-6">
          <Link
            href="/cadastro"
            className="text-primary hover:underline font-medium"
          >
            Cadastre-se Grátis
          </Link>
        </div>

        {/* SSL Badge */}
        <div className="flex justify-center mt-16">
          <div className="flex items-center border-2 border-yellow-400 rounded px-3 py-2 bg-gradient-to-r from-gray-100 to-gray-200">
            <div className="text-left mr-2">
              <div className="text-xs font-bold text-gray-800">SSL</div>
              <div className="text-[10px] text-gray-600">Secure</div>
              <div className="text-[10px] text-gray-600">Connection</div>
            </div>
            <div className="bg-yellow-400 rounded p-1">
              <svg className="h-6 w-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
