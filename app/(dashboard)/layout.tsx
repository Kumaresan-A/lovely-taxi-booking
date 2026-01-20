"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import SideMenu from "@/components/Dashboard/SideMenu";

import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const { status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(PAGE_ROUTES.LOGIN);
    }
  }, [router, status]);

  if (status === "loading" || status === "unauthenticated") {
    return null;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <SideMenu />
      <main className="flex-1 overflow-y-auto bg-gray-50 p-6">{children}</main>
    </div>
  );
};

export default AuthLayout;
