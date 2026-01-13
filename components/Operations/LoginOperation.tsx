"use client";

import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import type { ILoginFormValues } from "../../src/types/web/authPage.types";
import LoginForm from "../Auth/Login/LoginForm";
import { ErrorModal } from "../Shared/ErrorModal";

const LoginOperation = () => {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedInSuccess, setIsLoggedInSuccess] = useState(false);
  const [loginErrorMsg, setLoginErrorMsg] = useState("");

  const onLoginSubmit = async (loginData: ILoginFormValues) => {
    setIsLoading(true);

    try {
      // const response = await authServices.login(loginData);

      console.log("loginData", loginData);

      await signIn("credentials", {
        email: loginData.email,
        password: loginData.password,
        callbackUrl: "/dashboard",
      });

      /* if (response.data?.data?.token) {
        handleSetUserData(response.data.data.user);
        toast.success("Login successful!");
        setIsLoggedInSuccess(true);
        router.push(PAGE_ROUTES.HOME);
      } */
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
