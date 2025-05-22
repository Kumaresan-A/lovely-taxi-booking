import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Toaster } from "@/components/ui/toaster"
import { Footer } from "@/components/Layout/Footer";

import Header from "./Header"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lovely Taxi - Book Your Ride in Seconds",
  description: "Fast, reliable, and comfortable taxi service at your fingertips.",
  generator: 'v0.dev'
}

const CommonLayout = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Header />

          {children}
          <Toaster />

          <Footer />
        </ThemeProvider>
  )
}

export default CommonLayout;
