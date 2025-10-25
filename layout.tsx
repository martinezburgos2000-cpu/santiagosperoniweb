import type React from "react"
import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const outfit = Outfit({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Santiago Speroni - DJ | House · Organic · Groove",
  description:
    "DJ argentino con una propuesta que fusiona el house melódico y el groove orgánico, creando atmósferas profundas y sets envolventes.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${outfit.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
