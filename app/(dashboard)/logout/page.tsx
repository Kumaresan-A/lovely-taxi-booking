"use client"

import { handleLogout } from "@/lib/helpers/user.helpers";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Logout = () => {
    const router = useRouter();

    useEffect(() => {
        handleLogout();
        router.push('/login');
    }, []);

    return <></>;
};

export default Logout;
