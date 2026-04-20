import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Auto Landrini - Leilões de Veículos",
  description:
    "Plataforma de leilões online de veículos, embarcações, caminhões e máquinas agrícolas. Participe dos melhores leilões do Brasil.",
  keywords:
    "leilão, veículos, carros, motos, caminhões, embarcações, máquinas agrícolas",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
