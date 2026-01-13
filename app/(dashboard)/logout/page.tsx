"use client"

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { handleLogout } from "@/lib/helpers/user.helpers";

const Logout = () => {
    const router = useRouter();

    useEffect(() => {
        handleLogout();
        router.push('/login');
    }, []);

    return <></>;
};

export default Logout;
