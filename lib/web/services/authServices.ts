/* eslint-disable no-duplicate-imports */
import type {
  ILoginFormValues,
  ILoginResponse,
  IRegisterFormValues,
  IRegisterResponse,
} from "@/src/types/web/authPage.types";

import { CustomCLogs } from "../../helpers/logs.helpers";
import { API_ROUTES } from "../../web/constants/apiRoutes.constants";
import type { ApiResponse } from "../apiClient";
import { apiClient } from "../apiClient";

const login = async (
  loginData: ILoginFormValues
): Promise<ApiResponse<ILoginResponse>> => {
  try {
    return await apiClient.post<ILoginResponse>(
      API_ROUTES.auth.login,
      loginData
    );
  } catch (error: any) {
    CustomCLogs("Error during login:", error);
    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      "Login failed. Please try again.";
    const errorToThrow = new Error(errorMessage);
    // Attach the response data to the error object
    (errorToThrow as any).response = error.response?.data;
    throw errorToThrow;
  }
};

const register = async (
  registerData: Omit<IRegisterFormValues, "confirmPassword" | "terms">
): Promise<ApiResponse<IRegisterResponse>> => {
  try {
    return await apiClient.post<IRegisterResponse>(
      API_ROUTES.auth.register,
      registerData
    );
  } catch (error: any) {
    CustomCLogs("Error during registration:", error);
    // Extract the error message from the response
    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      "Registration failed. Please try again.";
    const errorToThrow = new Error(errorMessage);
    // Attach the response data to the error object
    (errorToThrow as any).response = error.response?.data;
    throw errorToThrow;
  }
};

const forgotPassword = async (
  email: string
): Promise<ApiResponse<{ message: string }>> => {
  try {
    return await apiClient.post<{ message: string }>(
      API_ROUTES.auth.forgotPassword,
      { email }
    );
  } catch (error: any) {
    CustomCLogs("Error during forgot password request:", error);
    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      "Failed to send reset email. Please try again.";
    const errorToThrow = new Error(errorMessage);
    (errorToThrow as any).response = error.response?.data;
    throw errorToThrow;
  }
};

export const authServices = {
  login,
  register,
  forgotPassword,
};
