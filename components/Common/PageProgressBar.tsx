"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";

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
  const [_loadingCount, setLoadingCount] = useState(0);
  const timerIdRef = useRef<NodeJS.Timeout | null>(null);

  const startLoading = () => {
    setLoadingCount((prev) => prev + 1);
    setIsLoading(true);
  };

  const stopLoading = () => {
    setLoadingCount((prev) => {
      if (prev <= 0) return 0;
      const newCount = prev - 1;
      if (newCount <= 0) {
        setIsLoading(false);
        return 0;
      }
      return newCount;
    });
  };

  useEffect(() => {
    if (timerIdRef.current) clearTimeout(timerIdRef.current);
    startLoading();
    timerIdRef.current = setTimeout(stopLoading, 600);
    return () => {
      if (timerIdRef.current) clearTimeout(timerIdRef.current);
    };
  }, [pathname, searchParams]);

  return (
    <ProgressContext.Provider value={{ startLoading, stopLoading }}>
      {children}
      <div
        className={`progress-bar ${isLoading ? "loading" : ""}`}
        role="progressbar"
        aria-valuenow={isLoading ? 50 : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page loading progress"
      />
    </ProgressContext.Provider>
  );
};

const ProgressBarProvider: React.FC<IPageProgressBarProps> = ({ children }) => {
  return <InnerProgressBar>{children}</InnerProgressBar>;
};

export default ProgressBarProvider;
