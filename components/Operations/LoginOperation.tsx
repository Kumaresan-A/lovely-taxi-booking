"use client";

import { getSession, signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleSetUserData } from "@/lib/helpers/user.helpers";
import type { ILoginFormValues } from "../../src/types/web/authPage.types";
import LoginForm from "../Auth/Login/LoginForm";
import { ErrorModal } from "../Shared/ErrorModal";

const LoginOperation = () => {
  const router = useRouter();
  const { status } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedInSuccess, setIsLoggedInSuccess] = useState(false);
  const [loginErrorMsg, setLoginErrorMsg] = useState("");

  useEffect(() => {
    if (status === "authenticated") {
      setIsLoggedInSuccess(true);
    }

    if (status === "unauthenticated") {
      setIsLoggedInSuccess(false);
    }
  }, [status]);

  const onLoginSubmit = async (loginData: ILoginFormValues) => {
    setIsLoading(true);

    try {
      setLoginErrorMsg("");

      const result = await signIn("credentials", {
        email: loginData.email,
        password: loginData.password,
        redirect: false,
      });

      if (!result?.ok || result.error) {
        const errorMessage =
          result?.error || "Login failed. Please try again.";
        setLoginErrorMsg(errorMessage);
        toast.error(errorMessage);
        return;
      }

      const updatedSession = await getSession();

      if (updatedSession?.user) {
        handleSetUserData(updatedSession.user);
      }

      toast.success("Login successful!");
      setIsLoggedInSuccess(true);
      router.push("/dashboard");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Login failed. Please try again.";
      setLoginErrorMsg(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <LoginForm
        onLoginSubmit={onLoginSubmit}
        isLoading={isLoading}
        isLoggedInSuccess={isLoggedInSuccess}
      />
      <ErrorModal
        isOpen={!!loginErrorMsg}
        onClose={() => setLoginErrorMsg("")}
        title="Login Error"
        errorMessage={loginErrorMsg}
      />
    </>
  );
};

export default LoginOperation;
