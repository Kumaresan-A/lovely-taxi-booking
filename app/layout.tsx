import CommonLayout from "@/components/Layout";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type React from "react";
import { Toaster } from "sonner";
import ProgressBarProvider from "../components/Common/PageProgressBar";
import "./globals.css";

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
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ProgressBarProvider showSpinner={true}>
            <CommonLayout>{children}</CommonLayout>
            <Toaster />
          </ProgressBarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
