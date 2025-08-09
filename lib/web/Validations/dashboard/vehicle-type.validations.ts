import * as z from "zod";
import { IVehicleType } from "../../../api/vehicle-type/vehicle.model";

// Base schema with common fields
const baseVehicleTypeSchema = {
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),
  description: z.string().nullable(),
  is_active: z.boolean().default(true),
};

// Schema for web form validation
export const webVehicleTypeSchema = z.object({
  ...baseVehicleTypeSchema,
  base_fare: z.number().min(0, "Base fare must be positive"),
  per_km_rate: z.number().min(0, "Per KM rate must be positive"),
  per_hour_rate: z.number().min(0, "Per hour rate must be positive"),
});

// Schema for database operations (API)
export const dbVehicleTypeSchema = z.object({
  ...baseVehicleTypeSchema,
  base_fare: z.string(),
  per_km_rate: z.string(),
  per_hour_rate: z.string(),
});

// Schema for partial updates
export const partialDbVehicleTypeSchema = dbVehicleTypeSchema.partial();

// Initial state for the form
export const vehicleTypeInitialState: z.infer<typeof webVehicleTypeSchema> = {
  name: "",
  description: null,
  base_fare: 0,
  per_km_rate: 0,
  per_hour_rate: 0,
  is_active: true,
};

// Type for form values
export type IVehicleTypeFormValues = z.infer<typeof webVehicleTypeSchema>;

// Type for database values
export type IVehicleTypeDBValues = z.infer<typeof dbVehicleTypeSchema>;

// Helper functions to convert between form and API types
export const formToApiData = (
  formData: IVehicleTypeFormValues
): Omit<IVehicleType, "id" | "created_at" | "updated_at"> => ({
  name: formData.name,
  description: formData.description,
  base_fare: formData.base_fare.toString(),
  per_km_rate: formData.per_km_rate.toString(),
  per_hour_rate: formData.per_hour_rate.toString(),
  is_active: formData.is_active,
});

export const apiToFormData = (
  apiData: IVehicleType
): IVehicleTypeFormValues => ({
  id: apiData.id,
  name: apiData.name,
  description: apiData.description,
  base_fare: parseFloat(apiData.base_fare),
  per_km_rate: parseFloat(apiData.per_km_rate),
  per_hour_rate: parseFloat(apiData.per_hour_rate),
  is_active: apiData.is_active ?? true,
});
