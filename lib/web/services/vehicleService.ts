import {
  IGetVehiclesParams,
  IVehicle,
} from "@/src/types/web/vehiclePage.types";

const API_BASE = "/api/dashboard/vehicle-list";

// Fetch vehicles with optional filters and pagination
export async function getVehicles(params: IGetVehiclesParams) {
  const url = new URL(API_BASE, window.location.origin);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });
  const res = await fetch(url.toString());
  const data = await res.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to fetch vehicle types");
  }

  return data;
}

// Create a new vehicle
export async function createVehicle(payload: Partial<IVehicle>) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

// Update an existing vehicle
export async function updateVehicle(id: number, payload: Partial<IVehicle>) {
  const res = await fetch(API_BASE, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...payload }),
  });
  return res.json();
}

// Delete a vehicle by id
export async function deleteVehicle(id: number) {
  const url = `${API_BASE}?id=${id}`;
  const res = await fetch(url, { method: "DELETE" });
  return res.json();
}
