"use client";

import { Suspense } from "react";

interface IClientSuspenseProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function ClientSuspense({
  children,
  fallback = null,
}: IClientSuspenseProps) {
  return <Suspense fallback={fallback}>{children}</Suspense>;
}
