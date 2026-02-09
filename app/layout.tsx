import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type React from "react";
import { Toaster } from "sonner";

import SessionProviderWrapper from "@/components/Common/SessionProviderWrapper";
import CommonLayout from "@/components/Layout";
import { ThemeProvider } from "@/components/ThemeProvider";

import "./globals.css";
import ProgressBarProvider from "../components/Common/PageProgressBar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lovely Taxi - Book Your Ride in Seconds",
  description:
    "Fast, reliable, and comfortable taxi service at your fingertips.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SessionProviderWrapper>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <ProgressBarProvider>
              <CommonLayout>{children}</CommonLayout>
              <Toaster />
            </ProgressBarProvider>
          </ThemeProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
