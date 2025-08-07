"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import "./progress-bar.css";

interface IPageProgressBarProps {
  children: React.ReactNode;
}

const ProgressBarProvider: React.FC<IPageProgressBarProps> = ({ children }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return (
    <>
      {children}
      <div className={`progress-bar ${isLoading ? "loading" : ""}`} />
    </>
  );
};

export default ProgressBarProvider;
