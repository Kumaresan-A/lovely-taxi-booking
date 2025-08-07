import { Footer } from "@/components/Layout/Footer";
import type React from "react";
import Header from "./Header";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen bg-gray-50">
      <Header />
      <div className="w-full">{children}</div>
      <Footer />
    </div>
  );
};

export default CommonLayout;
