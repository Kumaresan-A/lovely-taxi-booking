import type {
  IGetVehiclesParams,
  IVehicle,
} from "@/src/types/web/vehiclePage.types";

import { apiClient, type ApiResponse } from "../apiClient";
import { API_ROUTES } from "../constants/apiRoutes.constants";

// Fetch vehicles with optional filters and pagination
export async function getVehicles(
  params: IGetVehiclesParams,
): Promise<ApiResponse<any>> {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, String(value));
    }
  });

  const queryString = queryParams.toString();
  const url = queryString
    ? `${API_ROUTES.vehicleList.list}?${queryString}`
    : API_ROUTES.vehicleList.list;

  return await apiClient.get(url);
}

// Create a new vehicle
export async function createVehicle(
  payload: Partial<IVehicle>,
): Promise<ApiResponse<any>> {
  return await apiClient.post(API_ROUTES.vehicleList.list, payload);
}

// Update an existing vehicle
export async function updateVehicle(
  id: number,
  payload: Partial<IVehicle>,
): Promise<ApiResponse<any>> {
  return await apiClient.put(API_ROUTES.vehicleList.list, { id, ...payload });
}

// Delete a vehicle by id
export async function deleteVehicle(id: number): Promise<ApiResponse<any>> {
  return await apiClient.delete(`${API_ROUTES.vehicleList.list}?id=${id}`);
}
