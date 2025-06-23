import type React from "react"
import { Toaster } from "@/components/ui/toaster"
import { Footer } from "@/components/Layout/Footer"
import Header from "./Header"

const CommonLayout = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="w-full">
        {children}
      </div>
      <Toaster />
      <Footer />
    </div>
  )
}

export default CommonLayout;
