import CommonLayout from "@/components/Layout"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Toaster } from "sonner"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import type React from "react"
import "./globals.css"
import ProgressBar from "@/components/Common/ProgressBar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lovely Taxi - Book Your Ride in Seconds",
  description: "Fast, reliable, and comfortable taxi service at your fingertips.",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <ProgressBar />
          <CommonLayout>{children}</CommonLayout>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
