import {
  dbVehicleTypeSchema,
  webVehicleTypeSchema,
} from "@/lib/web/Validations/dashboard/vehicle-type.validations";
import { z } from "zod";
import {
  createVehicleType,
  deleteVehicleType,
  findVehicleTypeById,
  listVehicleTypes,
  updateVehicleType,
} from "./vehicle.model";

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
  const validatedData = dbVehicleTypeSchema.parse(data);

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
