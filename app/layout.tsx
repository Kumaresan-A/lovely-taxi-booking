import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Toaster } from "@/components/ui/toaster"
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CommonLayout from "@/components/Layout";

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
    <html lang="en">
      <body className={inter.className}>
        <CommonLayout> {children} </CommonLayout>
      </body>
    </html>
  )
}
