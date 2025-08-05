import z from "zod";

// Schema for web form validation
export const webVehicleTypeSchema = z.object({
  name: z.string().min(1, "Required"),
  description: z.string().nullable(),
  base_fare: z.coerce.number().min(0, "Base fare must be non-negative"),
  per_km_rate: z.coerce.number().min(0, "Per km rate must be non-negative"),
  per_minute_rate: z.coerce
    .number()
    .min(0, "Per minute rate must be non-negative"),
  is_active: z.coerce.boolean().default(true),
});

// Schema for database validation (with string decimal fields)
export const dbVehicleTypeSchema = z.object({
  name: z.string().min(1, "Required"),
  description: z.string().nullable(),
  base_fare: z.string(),
  per_km_rate: z.string(),
  per_minute_rate: z.string(),
  is_active: z.coerce.boolean().default(true),
});

export const webVehicleTypeInitialState = {
  name: "",
  description: "",
  base_fare: 0,
  per_km_rate: 0,
  per_minute_rate: 0,
  is_active: true,
};
