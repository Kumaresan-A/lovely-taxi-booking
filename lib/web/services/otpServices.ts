import type { ApiResponse } from "../apiClient";
// eslint-disable-next-line no-duplicate-imports
import { apiClient } from "../apiClient";
import { API_ROUTES } from "../constants/apiRoutes.constants";

export interface CreateOtpResponse {
  phone: string;
  expiresAt: number;
  code?: string; // Only present in development mode
}

export const otpServices = {
  create: async (
    phone: string
  ): Promise<ApiResponse<{ data: CreateOtpResponse }>> => {
    return apiClient.post(API_ROUTES.auth.otpCreate, { phone });
  },
  verify: async (
    phone: string,
    code: string
  ): Promise<ApiResponse<{ success: true }>> => {
    return apiClient.post(API_ROUTES.auth.otpVerify, { phone, code });
  },
};
