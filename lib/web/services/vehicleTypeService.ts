import { IVehicleType } from "@/src/types/web/vehicleType.types";

export const createVehicleType = async (
  data: Omit<IVehicleType, "id">
): Promise<IVehicleType> => {
  const response = await fetch("/api/dashboard/vehicle-types", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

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
  const response = await fetch("/api/dashboard/vehicle-types", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Failed to update vehicle type");
  }

  return result.data;
};

export const deleteVehicleType = async (id: number): Promise<void> => {
  const response = await fetch(`/api/dashboard/vehicle-types?id=${id}`, {
    method: "DELETE",
  });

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

  const response = await fetch(`/api/dashboard/vehicle-types?${queryParams}`);
  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to fetch vehicle types");
  }

  return data;
};
