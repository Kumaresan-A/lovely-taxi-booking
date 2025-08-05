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
  // Validate against web schema first
  const webData = webVehicleTypeSchema.parse(data);

  // Format decimal fields for database
  const dbData = {
    ...webData,
    base_fare: webData.base_fare.toString(),
    per_km_rate: webData.per_km_rate.toString(),
    per_minute_rate: webData.per_minute_rate.toString(),
  };

  // Validate against database schema
  const parsed = dbVehicleTypeSchema.parse(dbData);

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
  // Validate against web schema first
  const webData = webVehicleTypeSchema.partial().parse(data);

  // Format decimal fields for database if they exist
  const dbData = {
    ...webData,
    base_fare: webData.base_fare?.toString(),
    per_km_rate: webData.per_km_rate?.toString(),
    per_minute_rate: webData.per_minute_rate?.toString(),
  };

  // Validate the input data
  const validatedData = dbVehicleTypeSchema.partial().parse(dbData);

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
