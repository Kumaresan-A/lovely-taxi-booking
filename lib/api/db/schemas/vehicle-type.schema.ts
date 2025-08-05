import { z } from "zod";

export const vehicleTypeSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  base_fare: z.number().min(0, "Base fare must be non-negative"),
  per_km_rate: z.number().min(0, "Per km rate must be non-negative"),
  per_minute_rate: z.number().min(0, "Per minute rate must be non-negative"),
  is_active: z.boolean().default(true),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});
