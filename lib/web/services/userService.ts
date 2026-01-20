/* eslint-disable no-duplicate-imports */
import type {
  ICreateUserPayload,
  IGetUsersParams,
  IUpdateUserPayload,
  IUserListResponse,
  IUserResponse,
} from "@/src/types/web/user.types";

import { CustomCLogs } from "../../helpers/logs.helpers";
import { API_ROUTES } from "../../web/constants/apiRoutes.constants";
import type { ApiResponse } from "../apiClient";
import { apiClient } from "../apiClient";

export const getUsers = async (
  params?: IGetUsersParams
): Promise<ApiResponse<IUserListResponse>> => {
  try {
    const queryParams = new URLSearchParams();

    if (params) {
      if (params.page) queryParams.append("page", params.page.toString());
      if (params.limit) queryParams.append("limit", params.limit.toString());
      if (params.search) queryParams.append("search", params.search);
      if (params.role) queryParams.append("role", params.role);
      if (params.status) queryParams.append("status", params.status);
      if (params.isActive !== undefined)
        queryParams.append("isActive", params.isActive.toString());
    }

    const queryString = queryParams.toString();
    const url = queryString
      ? `${API_ROUTES.users.list}?${queryString}`
      : API_ROUTES.users.list;

    return await apiClient.get(url);
  } catch (error) {
    CustomCLogs("Error fetching users:", error);
    throw error;
  }
};

export const getUserById = async (
  id: string
): Promise<ApiResponse<IUserResponse>> => {
  try {
    return await apiClient.get(`${API_ROUTES.users.byId}/${id}`);
  } catch (error) {
    CustomCLogs(`Error fetching user ${id}:`, error);
    throw error;
  }
};

export const createUser = async (
  userData: ICreateUserPayload
): Promise<ApiResponse<IUserResponse>> => {
  try {
    return await apiClient.post(API_ROUTES.users.create, userData);
  } catch (error) {
    CustomCLogs("Error creating user:", error);
    throw error;
  }
};

export const updateUser = async (
  userData: IUpdateUserPayload
): Promise<ApiResponse<IUserResponse>> => {
  try {
    return await apiClient.put(API_ROUTES.users.update, userData);
  } catch (error) {
    CustomCLogs(`Error updating user ${userData.id}:`, error);
    throw error;
  }
};

export const deleteUser = async (
  id: string
): Promise<ApiResponse<{ success: boolean; message?: string }>> => {
  try {
    return await apiClient.delete(API_ROUTES.users.delete);
  } catch (error) {
    CustomCLogs(`Error deleting user ${id}:`, error);
    throw error;
  }
};
