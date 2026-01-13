"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import SideMenu from "@/components/Dashboard/SideMenu";
import { isLoggedIn } from "@/lib/helpers/user.helpers";

import { hasUserLoggedIn } from "../../lib/helpers/auth.helpers";
import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  const isAuth = isLoggedIn();
  const hasUserLogIn = hasUserLoggedIn();

  useEffect(() => {
    if (!isAuth || !hasUserLogIn) {
      router.push(PAGE_ROUTES.LOGIN);
    }
  }, [hasUserLogIn, isAuth, router]);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <SideMenu />
      <main className="flex-1 overflow-y-auto bg-gray-50 p-6">{children}</main>
    </div>
  );
};

export default AuthLayout;
