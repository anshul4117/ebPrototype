import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { AnimatedBusesBackground } from "@/components/animated-buses-background"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "eBusSuvidha - Public Transportation Tracker",
  description: "Real-time bus tracking and management system for commuters and authorities",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ScrollToTop />
        <AnimatedBusesBackground />
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
        </Suspense>
        <main className="min-h-screen relative z-10">{children}</main>
        <Analytics />
      </body>
    </html>
  )
}
