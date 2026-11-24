import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { Toaster } from "sonner";

import SessionProviderWrapper from "@/components/Common/SessionProviderWrapper";
import CommonLayout from "@/components/Layout";
import { ThemeProvider } from "@/components/ThemeProvider";

import PageLoader from "@/components/Common/PageLoader";
import ProgressBarProvider from "@/components/Common/PageProgressBar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lovely Taxi - Book Your Ride in Seconds",
  description:
    "Fast, reliable, and comfortable taxi service at your fingertips.",
  generator: "v0.dev",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-transparent`}>
        <SessionProviderWrapper>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <Suspense fallback={<PageLoader />}>
              <ProgressBarProvider>
                <CommonLayout>{children}</CommonLayout>
                <Toaster />
              </ProgressBarProvider>
            </Suspense>
          </ThemeProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
