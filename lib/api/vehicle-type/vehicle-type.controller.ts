import type { z } from "zod";

import type {
  webVehicleTypeSchema} from "@/lib/web/Validations/dashboard/vehicle-type.validations";
import {
  dbVehicleTypeSchema,
  partialDbVehicleTypeSchema
} from "@/lib/web/Validations/dashboard/vehicle-type.validations";


import {
  createVehicleType,
  deleteVehicleType,
  findVehicleTypeById,
  listVehicleTypes,
  updateVehicleType,
} from "./vehicle-type.model";

export async function createVehicleTypeController(
  data: z.infer<typeof webVehicleTypeSchema>
) {
  const parsed = dbVehicleTypeSchema.parse(data);

  // Create the vehicle type using the model
  const vehicleType = await createVehicleType(parsed);

  if (!vehicleType) {
    throw new Error("Failed to create vehicle type");
  }

  return vehicleType;
}

export async function updateVehicleTypeController(
  id: number,
  data: Partial<z.infer<typeof webVehicleTypeSchema>>
) {
  // Convert numeric values to strings before validation
  const stringifiedData = {
    ...data,
    ...(data.base_fare !== undefined && {
      base_fare: data.base_fare.toString(),
    }),
    ...(data.per_km_rate !== undefined && {
      per_km_rate: data.per_km_rate.toString(),
    }),
    ...(data.per_hour_rate !== undefined && {
      per_hour_rate: data.per_hour_rate.toString(),
    }),
  };

  const validatedData = partialDbVehicleTypeSchema.parse(stringifiedData);

  // Check if vehicle type exists
  const existingType = await findVehicleTypeById(id);
  if (!existingType) {
    throw new Error("Vehicle type not found");
  }

  // Update the vehicle type
  const updated = await updateVehicleType(id, validatedData);
  if (!updated) {
    throw new Error("Failed to update vehicle type");
  }

  return updated;
}

export async function deleteVehicleTypeController(id: number) {
  // Check if vehicle type exists
  const existingType = await findVehicleTypeById(id);
  if (!existingType) {
    throw new Error("Vehicle type not found");
  }

  // Delete the vehicle type
  await deleteVehicleType(id);
}

export async function listVehicleTypesController(options: {
  search?: string;
  page?: number;
  limit?: number;
  is_active?: boolean;
}) {
  return await listVehicleTypes(options);
}

export async function getVehicleTypeController(id: number) {
  const vehicleType = await findVehicleTypeById(id);
  if (!vehicleType) {
    throw new Error("Vehicle type not found");
  }
  return vehicleType;
}
