"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

import { ClientSuspense } from "./ClientSuspense";
import "./progress-bar.css";

interface IProgressContextType {
  startLoading: () => void;
  stopLoading: () => void;
}

interface IPageProgressBarProps {
  children: React.ReactNode;
}

const ProgressContext = createContext<IProgressContextType>({
  startLoading: () => {},
  stopLoading: () => {},
});

export const useProgress = () => {
  return useContext(ProgressContext);
};

const InnerProgressBar: React.FC<IPageProgressBarProps> = ({ children }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingCount, setLoadingCount] = useState(0);

  const startLoading = () => {
    setLoadingCount((prev) => prev + 1);
    setIsLoading(true);
  };

  const stopLoading = () => {
    setLoadingCount((prev) => {
      const newCount = prev - 1;
      if (newCount <= 0) {
        setIsLoading(false);
        return 0;
      }
      return newCount;
    });
  };

  useEffect(() => {
    startLoading();
    const timer = setTimeout(stopLoading, 500);
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return (
    <ProgressContext.Provider value={{ startLoading, stopLoading }}>
      {children}
      <div className={`progress-bar ${isLoading ? "loading" : ""}`} />
    </ProgressContext.Provider>
  );
};

const ProgressBarProvider: React.FC<IPageProgressBarProps> = ({ children }) => {
  return (
    <ClientSuspense>
      <InnerProgressBar>{children}</InnerProgressBar>
    </ClientSuspense>
  );
};

export default ProgressBarProvider;
