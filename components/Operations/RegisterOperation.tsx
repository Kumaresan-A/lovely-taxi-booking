"use client";

import { useRouter } from "next/navigation";
import { getSession, signIn } from "next-auth/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

import { RegisterErrorModal } from "@/components/Auth/Modals/RegisterErrorModal";
import { RegisterSuccessModal } from "@/components/Auth/Modals/RegisterSuccessModal";
import { RegisterForm } from "@/components/Auth/Register/RegisterForm";
import { authServices } from "@/lib/web/services/authServices";
import type { IRegisterFormValues } from "@/src/types/web/authPage.types";

import { handleSetUserData } from "../../lib/helpers/user.helpers";
import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";

const RegisterOperation = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isRegisteredSuccess, setIsRegisteredSuccess] = useState(false);
  const [isRegisteredError, setIsRegisteredError] = useState("");
  const [loginCredentials, setLoginCredentials] = useState<{
    email: string;
    password: string;
  } | null>(null);
  const [isLogingLoading, setIsLogingLoading] = useState(false);

  const handleRegister = useCallback(
    async (registerData: Omit<IRegisterFormValues, "confirmPassword">) => {
      try {
        setIsLoading(true);
        const { confirmPassword: _confirmPassword, ...registrationData } =
          registerData as IRegisterFormValues;

        const response = await authServices.register(registrationData);

        if (response.data) {
          setLoginCredentials({
            email: registerData.email,
            password: registerData.password,
          });
          setIsRegisteredSuccess(true);
        }
      } catch (error: any) {
        const errorMessage =
          error.response?.message ||
          error.message ||
          "Registration failed. Please try again.";
        setIsRegisteredError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const handleLogin = async () => {
    if (!loginCredentials?.email || !loginCredentials?.password) {
      router.push("/login");
      return;
    }

    try {
      setIsLogingLoading(true);
      const result = await signIn("credentials", {
        ...loginCredentials,
        redirect: false,
      });

      if (!result?.ok || result.error) {
        setIsRegisteredError(
          result?.error || "Login failed. Please try again.",
        );
        return;
      }

      const session = await getSession();
      if (session?.user) {
        handleSetUserData(session.user);
      }

      toast.success("Login successful!");
      router.push(PAGE_ROUTES.HOME);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";
      setIsRegisteredError(errorMessage);
    } finally {
      setIsLogingLoading(false);
    }
  };

  return (
    <>
      <RegisterForm
        onRegisterSubmitAction={handleRegister}
        isLoading={isLoading}
        isRegisteredSuccess={isRegisteredSuccess}
      />

      <RegisterSuccessModal
        isOpen={isRegisteredSuccess}
        onClose={() => {
          setIsRegisteredSuccess(false);
          router.push("/login");
        }}
        handleLogin={handleLogin}
        isLogingLoading={isLogingLoading}
      />

      <RegisterErrorModal
        isOpen={!!isRegisteredError}
        onClose={() => setIsRegisteredError("")}
        errorMessage={isRegisteredError}
      />
    </>
  );
};

export default RegisterOperation;
