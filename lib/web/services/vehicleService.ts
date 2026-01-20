import { config } from "@/config";
import type {
  IGetVehiclesParams,
  IVehicle,
} from "@/src/types/web/vehiclePage.types";

import { API_ROUTES } from "../constants/apiRoutes.constants";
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

// Fetch vehicles with optional filters and pagination
export async function getVehicles(params: IGetVehiclesParams) {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, String(value));
    }
  });

  const response = await fetch(
    `${config.apiBaseUrl}${API_ROUTES.vehicleList.list}?${queryParams}`,
    createFetchOptions("GET")
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch vehicles: ${response.statusText}`);
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to fetch vehicles");
  }

  return data;
}

// Create a new vehicle
export async function createVehicle(payload: Partial<IVehicle>) {
  const response = await fetch(
    `${config.apiBaseUrl}${API_ROUTES.vehicleList.list}`,
    createFetchOptions("POST", payload)
  );

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to create vehicle");
  }

  return data;
}

// Update an existing vehicle
export async function updateVehicle(id: number, payload: Partial<IVehicle>) {
  const response = await fetch(
    `${config.apiBaseUrl}${API_ROUTES.vehicleList.list}`,
    createFetchOptions("PUT", { id, ...payload })
  );

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to update vehicle");
  }

  return data;
}

// Delete a vehicle by id
export async function deleteVehicle(id: number) {
  const response = await fetch(
    `${config.apiBaseUrl}${API_ROUTES.vehicleList.list}?id=${id}`,
    createFetchOptions("DELETE")
  );

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to delete vehicle");
  }

  return data;
}
