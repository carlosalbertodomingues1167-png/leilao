"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff } from "lucide-react"

type Step = 1 | 2 | 3 | 4

interface FormData {
  cpf: string
  fullName: string
  rg: string
  gender: string
  birthDay: string
  birthMonth: string
  birthYear: string
  email: string
  phone: string
  mobile: string
  cep: string
  street: string
  number: string
  complement: string
  neighborhood: string
  city: string
  state: string
  country: string
  nickname: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

export default function CadastroPage() {
  const [step, setStep] = useState<Step>(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    cpf: "",
    fullName: "",
    rg: "",
    gender: "",
    birthDay: "",
    birthMonth: "",
    birthYear: "",
    email: "",
    phone: "",
    mobile: "",
    cep: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    country: "Brasil",
    nickname: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })

  const router = useRouter()
  const supabase = createClient()

  const updateForm = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    return numbers
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .slice(0, 14)
  }

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 10) {
      return numbers
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2")
    }
    return numbers
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{1})(\d{4})(\d)/, "$1 $2-$3")
  }

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    return numbers.replace(/(\d{5})(\d)/, "$1-$2").slice(0, 9)
  }

  const fetchAddress = async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, "")
    if (cleanCep.length !== 8) return

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
      const data = await response.json()
      if (!data.erro) {
        updateForm("street", data.logradouro || "")
        updateForm("neighborhood", data.bairro || "")
        updateForm("city", data.localidade || "")
        updateForm("state", data.uf || "")
      }
    } catch {
      // Silently fail
    }
  }

  const validateStep1 = () => {
    const cpfNumbers = formData.cpf.replace(/\D/g, "")
    if (cpfNumbers.length !== 11) {
      setError("CPF inválido")
      return false
    }
    return true
  }

  const validateStep2 = () => {
    if (!formData.fullName || !formData.rg || !formData.gender) {
      setError("Preencha todos os campos obrigatórios")
      return false
    }
    if (!formData.birthDay || !formData.birthMonth || !formData.birthYear) {
      setError("Data de nascimento inválida")
      return false
    }
    return true
  }

  const validateStep3 = () => {
    if (!formData.email || !formData.mobile) {
      setError("Preencha todos os campos obrigatórios")
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError("E-mail inválido")
      return false
    }
    return true
  }

  const validateStep4 = () => {
    if (!formData.nickname || !formData.password) {
      setError("Preencha todos os campos obrigatórios")
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      setError("As senhas não coincidem")
      return false
    }
    if (formData.password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres")
      return false
    }
    if (!formData.acceptTerms) {
      setError("Você deve aceitar os termos de uso")
      return false
    }
    return true
  }

  const handleNext = () => {
    setError("")
    let isValid = false

    switch (step) {
      case 1:
        isValid = validateStep1()
        break
      case 2:
        isValid = validateStep2()
        break
      case 3:
        isValid = validateStep3()
        break
      default:
        isValid = true
    }

    if (isValid && step < 4) {
      setStep((step + 1) as Step)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!validateStep4()) return

    setLoading(true)

    try {
      // Create user account
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      })

      if (authError) throw authError

      if (authData.user) {
        // Update profile
        const birthDate = `${formData.birthYear}-${formData.birthMonth.padStart(2, "0")}-${formData.birthDay.padStart(2, "0")}`
        
        const { error: profileError } = await supabase
          .from("profiles")
          .update({
            cpf: formData.cpf.replace(/\D/g, ""),
            full_name: formData.fullName,
            nickname: formData.nickname,
            rg: formData.rg,
            gender: formData.gender,
            birth_date: birthDate,
            phone: formData.phone.replace(/\D/g, ""),
            mobile: formData.mobile.replace(/\D/g, ""),
            cep: formData.cep.replace(/\D/g, ""),
            street: formData.street,
            number: formData.number,
            complement: formData.complement,
            neighborhood: formData.neighborhood,
            city: formData.city,
            state: formData.state,
            country: formData.country,
          })
          .eq("id", authData.user.id)

        if (profileError) throw profileError
      }

      router.push("/")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar conta")
    } finally {
      setLoading(false)
    }
  }

  const months = [
    { value: "01", label: "JAN" },
    { value: "02", label: "FEV" },
    { value: "03", label: "MAR" },
    { value: "04", label: "ABR" },
    { value: "05", label: "MAI" },
    { value: "06", label: "JUN" },
    { value: "07", label: "JUL" },
    { value: "08", label: "AGO" },
    { value: "09", label: "SET" },
    { value: "10", label: "OUT" },
    { value: "11", label: "NOV" },
    { value: "12", label: "DEZ" },
  ]

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i)
  const days = Array.from({ length: 31 }, (_, i) => i + 1)

  const states = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
    "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
    "RS", "RO", "RR", "SC", "SP", "SE", "TO"
  ]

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
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-primary-foreground font-medium hover:underline">
            LOGIN
          </Link>
          <span className="text-primary-foreground font-medium">CADASTRE-SE</span>
        </div>
      </header>

      {/* Form */}
      <main className="max-w-lg mx-auto px-4 py-8">
        {/* Step 1: CPF */}
        {step === 1 && (
          <>
            <h1 className="text-2xl font-bold text-center text-foreground mb-2 italic">
              Criação de Cadastro
            </h1>
            <p className="text-center text-muted-foreground mb-8">Etapa 1 de 4</p>

            <div className="space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                  {error}
                </div>
              )}

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  CPF ou CNPJ
                </label>
                <Input
                  type="text"
                  value={formData.cpf}
                  onChange={(e) => updateForm("cpf", formatCPF(e.target.value))}
                  className="h-14 border-primary/30 focus:border-primary"
                  placeholder="000.000.000-00"
                />
              </div>

              <Button
                onClick={handleNext}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg"
              >
                Acessar
              </Button>
            </div>
          </>
        )}

        {/* Step 2: Personal Data */}
        {step === 2 && (
          <>
            <h1 className="text-2xl font-bold text-center text-foreground mb-2 italic">
              Dados Pessoais
            </h1>
            <p className="text-center text-muted-foreground mb-8">Etapa 2 de 4</p>

            <div className="space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                  {error}
                </div>
              )}

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  CPF
                </label>
                <Input
                  type="text"
                  value={formData.cpf}
                  disabled
                  className="h-14 border-primary/30 bg-muted/50"
                />
              </div>

              <div className="relative">
                <Input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => updateForm("fullName", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary bg-primary/5"
                  placeholder="Nome Completo"
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  RG
                </label>
                <Input
                  type="text"
                  value={formData.rg}
                  onChange={(e) => updateForm("rg", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary"
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  Sexo
                </label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) => updateForm("gender", value)}
                >
                  <SelectTrigger className="h-14 border-primary/30 focus:border-primary">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Masculino">Masculino</SelectItem>
                    <SelectItem value="Feminino">Feminino</SelectItem>
                    <SelectItem value="Outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Data de Nascimento</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                      Dia
                    </label>
                    <Select
                      value={formData.birthDay}
                      onValueChange={(value) => updateForm("birthDay", value)}
                    >
                      <SelectTrigger className="h-14 border-primary/30">
                        <SelectValue placeholder="Dia" />
                      </SelectTrigger>
                      <SelectContent>
                        {days.map((day) => (
                          <SelectItem key={day} value={String(day)}>
                            {day}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                      Mês
                    </label>
                    <Select
                      value={formData.birthMonth}
                      onValueChange={(value) => updateForm("birthMonth", value)}
                    >
                      <SelectTrigger className="h-14 border-primary/30">
                        <SelectValue placeholder="Mês" />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month) => (
                          <SelectItem key={month.value} value={month.value}>
                            {month.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                      Ano
                    </label>
                    <Select
                      value={formData.birthYear}
                      onValueChange={(value) => updateForm("birthYear", value)}
                    >
                      <SelectTrigger className="h-14 border-primary/30">
                        <SelectValue placeholder="Ano" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={String(year)}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleNext}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg"
              >
                Enviar
              </Button>
            </div>
          </>
        )}

        {/* Step 3: Contact Info */}
        {step === 3 && (
          <>
            <h1 className="text-2xl font-bold text-center text-foreground mb-2 italic">
              Informações de Contato
            </h1>
            <p className="text-center text-muted-foreground mb-8">Etapa 3 de 4</p>

            <div className="space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                  {error}
                </div>
              )}

              <div className="relative">
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateForm("email", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary bg-primary/5"
                  placeholder="E-mail"
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  Telefone Fixo
                </label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateForm("phone", formatPhone(e.target.value))}
                  className="h-14 border-primary/30 focus:border-primary"
                  placeholder="(00) 0000-0000"
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  Celular
                </label>
                <Input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => updateForm("mobile", formatPhone(e.target.value))}
                  className="h-14 border-primary/30 focus:border-primary"
                  placeholder="(00) 0 0000-0000"
                />
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                    CEP
                  </label>
                  <Input
                    type="text"
                    value={formData.cep}
                    onChange={(e) => updateForm("cep", formatCEP(e.target.value))}
                    onBlur={(e) => fetchAddress(e.target.value)}
                    className="h-14 border-primary/30 focus:border-primary"
                    placeholder="00000-000"
                  />
                </div>
                <Button
                  type="button"
                  onClick={() => fetchAddress(formData.cep)}
                  className="h-14 bg-primary hover:bg-primary/90"
                >
                  OK
                </Button>
              </div>

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  Logradouro
                </label>
                <Input
                  type="text"
                  value={formData.street}
                  onChange={(e) => updateForm("street", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary bg-primary/5"
                  disabled
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                    N°
                  </label>
                  <Input
                    type="text"
                    value={formData.number}
                    onChange={(e) => updateForm("number", e.target.value)}
                    className="h-14 border-primary/30 focus:border-primary"
                  />
                </div>
                <Input
                  type="text"
                  value={formData.complement}
                  onChange={(e) => updateForm("complement", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary"
                  placeholder="Complemento (opcional)"
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  Bairro
                </label>
                <Input
                  type="text"
                  value={formData.neighborhood}
                  onChange={(e) => updateForm("neighborhood", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary bg-primary/5"
                  disabled
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="relative col-span-2">
                  <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                    Cidade
                  </label>
                  <Input
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateForm("city", e.target.value)}
                    className="h-14 border-primary/30 focus:border-primary bg-primary/5"
                    disabled
                  />
                </div>
                <div className="relative">
                  <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                    Estado
                  </label>
                  <Select
                    value={formData.state}
                    onValueChange={(value) => updateForm("state", value)}
                  >
                    <SelectTrigger className="h-14 border-primary/30 bg-primary/5">
                      <SelectValue placeholder="UF" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="relative">
                <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-primary">
                  País
                </label>
                <Input
                  type="text"
                  value={formData.country}
                  onChange={(e) => updateForm("country", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary bg-primary/5"
                  disabled
                />
              </div>

              <Button
                onClick={handleNext}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg"
              >
                Enviar
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Ao enviar, você permite que o Landrini entre em contato com você.
              </p>
            </div>
          </>
        )}

        {/* Step 4: Access Credentials */}
        {step === 4 && (
          <>
            <h1 className="text-2xl font-bold text-center text-foreground mb-2 italic">
              Criação de Acesso
            </h1>
            <p className="text-center text-muted-foreground mb-8">Etapa 4 de 4</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                  {error}
                </div>
              )}

              <Input
                type="text"
                value={formData.nickname}
                onChange={(e) => updateForm("nickname", e.target.value)}
                className="h-14 border-primary/30 focus:border-primary"
                placeholder="Apelido (a forma como você aparecerá no site)"
              />

              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => updateForm("password", e.target.value)}
                  className="h-14 border-primary/30 focus:border-primary pr-12"
                  placeholder="Senha"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              <Input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => updateForm("confirmPassword", e.target.value)}
                className="h-14 border-primary/30 focus:border-primary"
                placeholder="Confirmar Senha"
              />

              <div className="flex items-start gap-2">
                <Checkbox
                  id="terms"
                  checked={formData.acceptTerms}
                  onCheckedChange={(checked) => updateForm("acceptTerms", checked === true)}
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground">
                  Eu, {formData.fullName || "..."}, aceito os{" "}
                  <Link href="/termos" className="text-primary underline">
                    Termos e Condições de Uso
                  </Link>
                </label>
              </div>

              <Button
                type="submit"
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg"
                disabled={loading}
              >
                {loading ? "Criando conta..." : "Entrar"}
              </Button>
            </form>
          </>
        )}

        {/* SSL Badge */}
        <div className="flex justify-center mt-8">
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
