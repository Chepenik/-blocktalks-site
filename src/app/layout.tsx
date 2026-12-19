// src/app/layout.tsx
import "./globals.css"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})
const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Block Talks",
  description: "A microdose of Bitcoin knowledge",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={pressStart2P.variable}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pressStart2P.className} antialiased bg-gray-900 text-white`}
      >
        {children}
      </body>
    </html>
  )
}
