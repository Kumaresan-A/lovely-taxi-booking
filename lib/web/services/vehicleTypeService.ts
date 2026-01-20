import { config } from "@/config";
import type { IVehicleType } from "@/src/types/web/vehicleType.types";

import { IS_SERVER, PAGE_REVALIDATE_TIME } from "../constants/common.constants";

// Helper function to create fetch options with proper headers
const createFetchOptions = (
  method: string,
  body?: any,
  isServerSide = IS_SERVER
) => {
  const options: RequestInit = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  // Add Next.js cache control for server-side calls
  if (isServerSide && IS_SERVER) {
    options.next = { revalidate: PAGE_REVALIDATE_TIME };
  }

  return options;
};

export const createVehicleType = async (
  data: Omit<IVehicleType, "id">
): Promise<IVehicleType> => {
  const response = await fetch(
    `${config.apiBaseUrl}/api/dashboard/vehicle-types`,
    createFetchOptions("POST", data)
  );

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Failed to create vehicle type");
  }

  return result.data;
};

export const updateVehicleType = async (
  id: number,
  data: Partial<IVehicleType>
): Promise<IVehicleType> => {
  const response = await fetch(
    `${config.apiBaseUrl}/api/dashboard/vehicle-types`,
    createFetchOptions("PUT", { id, ...data })
  );

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Failed to update vehicle type");
  }

  return result.data;
};

export const deleteVehicleType = async (id: number): Promise<void> => {
  const response = await fetch(
    `${config.apiBaseUrl}/api/dashboard/vehicle-types?id=${id}`,
    createFetchOptions("DELETE", undefined)
  );

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Failed to delete vehicle type");
  }
};

export const getVehicleTypes = async (params: {
  page: number;
  limit: number;
  search?: string;
  isActive?: boolean;
}) => {
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    limit: params.limit.toString(),
    ...(params.search && { search: params.search }),
    ...(params.isActive && { is_active: params.isActive.toString() }),
  });

  const response = await fetch(
    `${config.apiBaseUrl}/api/dashboard/vehicle-types?${queryParams}`,
    createFetchOptions("GET", undefined)
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch vehicle types: ${response.statusText}`);
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to fetch vehicle types");
  }

  return data;
};
