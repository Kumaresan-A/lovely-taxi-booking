import type React from "react";

import { Footer } from "@/components/Layout/Footer";
import { FloatingContactWidget } from "@/components/Shared/FloatingContactWidget";

import Header from "./Header";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="app-shell relative overflow-x-hidden">
      <Header />
      <div className="w-full flex justify-center">
        <div className="w-full">{children}</div>
      </div>
      <Footer />
      <FloatingContactWidget />
    </div>
  );
};

export default CommonLayout;
