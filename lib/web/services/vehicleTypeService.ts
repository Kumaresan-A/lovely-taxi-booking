import type { IVehicleType } from "@/src/types/web/vehicleType.types";

import { apiClient, type ApiResponse } from "../apiClient";
import { API_ROUTES } from "../constants/apiRoutes.constants";

export const createVehicleType = async (
  data: Omit<IVehicleType, "id">,
): Promise<ApiResponse<IVehicleType>> => {
  return await apiClient.post(API_ROUTES.vehicleTypes.create, data);
};

export const updateVehicleType = async (
  id: number,
  data: Partial<IVehicleType>,
): Promise<ApiResponse<IVehicleType>> => {
  return await apiClient.put(API_ROUTES.vehicleTypes.update, { id, ...data });
};

export const deleteVehicleType = async (
  id: number,
): Promise<ApiResponse<{ success: boolean; message?: string }>> => {
  return await apiClient.delete(`${API_ROUTES.vehicleTypes.delete}?id=${id}`);
};

export const getVehicleTypes = async (params: {
  page: number;
  limit: number;
  search?: string;
  isActive?: boolean;
}): Promise<ApiResponse<any>> => {
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    limit: params.limit.toString(),
    ...(params.search && { search: params.search }),
    ...(params.isActive !== undefined && {
      is_active: params.isActive.toString(),
    }),
  });

  const queryString = queryParams.toString();
  const url = queryString
    ? `${API_ROUTES.vehicleTypes.list}?${queryString}`
    : API_ROUTES.vehicleTypes.list;

  return await apiClient.get(url);
};
