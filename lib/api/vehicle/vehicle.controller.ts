import type { z } from "zod";

import { vehicleSchema } from "@/lib/api/db/schemas/vehicles.schema";
import type { webVehicleSchema } from "@/lib/web/Validations/dashboard/vehicle.validations";

import { formatDateForDB } from "../../helpers/api.helpers";

import { createVehicle } from "./vehicle.model";


export async function createVehicleController(
  data: z.infer<typeof webVehicleSchema>
) {
  // Create a copy of the data to avoid mutating the original
  const vehicleData = { ...data } as Record<string, any>;

  // Format date fields
  const dateFields = [
    "date_of_purchase",
    "registration_end_date",
    "tax_paid_until",
    "commercial_permit_end_date",
    "fitness_expiry_date",
    "insurance_expiry_date",
    "puc_expiry_date",
  ] as const;

  // Format each date field
  dateFields.forEach((field) => {
    if (vehicleData[field]) {
      vehicleData[field] = formatDateForDB(vehicleData[field]);
    }
  });

  // Validate against database schema
  const parsed = vehicleSchema.parse(vehicleData);

  // Create the vehicle using the model
  const vehicle = await createVehicle(parsed);

  if (!vehicle) {
    throw new Error("Failed to create vehicle");
  }

  return vehicle;
}
