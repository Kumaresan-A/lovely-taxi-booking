"use client"

import { isLoggedIn } from "@/lib/helpers/user.helpers";
import { Sidebar } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";

const AuthLayout = () => {
    const router = useRouter();

  const isAuth = isLoggedIn();

  useEffect(() => {

    if (!isAuth) {
        router.push(PAGE_ROUTES.LOGIN)
    }
  }, []);

    return (
        <div>
            {/* <Navbar /> */}
            <div>
                <Sidebar />
                <div>
                    <slot />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
