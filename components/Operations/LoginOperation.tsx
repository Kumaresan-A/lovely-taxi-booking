"use client"

import { authServices } from "@/lib/web/services/authServices";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { handleSetUserData } from "../../lib/helpers/user.helpers";
import { ILoginFormValues } from "../../src/types/web/authPage.types";
import LoginForm from "../Auth/Login/LoginForm";
import { ErrorModal } from "../Shared/ErrorModal";

const LoginOperation = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedInSuccess, setIsLoggedInSuccess] = useState(false);
  const [loginErrorMsg, setLoginErrorMsg] = useState('');

  const onLoginSubmit = async (loginData: ILoginFormValues) => {
    setIsLoading(true);

    try {
      console.log("Login data:", loginData);
      const response = await authServices.login(loginData);

      if (response.data?.token) {
        handleSetUserData(response.data.user);

        toast.success("Login successful!");
        setIsLoggedInSuccess(true);

        router.push("/home1");
      }
    } catch (error: any) {
      console.error("Login failed:", error);
      // Extract error message from the error object or its response
      const errorMessage = error.response?.data?.message ||
                         error.message ||
                         'Login failed. Please try again.';
      setLoginErrorMsg(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <>
        <LoginForm onLoginSubmit={onLoginSubmit} isLoading={isLoading} isLoggedInSuccess={isLoggedInSuccess} />
        <ErrorModal
          isOpen={!!loginErrorMsg}
          onClose={() => setLoginErrorMsg('')}
          title="Login Error"
          errorMessage={loginErrorMsg}
        />
      </>
  )
}

export default LoginOperation;
