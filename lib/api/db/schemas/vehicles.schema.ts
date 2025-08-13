import { z } from "zod";

export const vehicleSchema = z.object({
  license_plate_number: z.string().min(1),
  color: z.string().min(1).nullable(),
  model: z.string().min(1).nullable(),
  year: z.number().int().gte(1900).nullable(),
  date_of_purchase: z
    .string()
    .transform((val) => new Date(val))
    .nullable(),
  owner_name: z.string().min(1).nullable(),
  owner_surname: z.string().min(1).nullable(),
  registration_end_date: z
    .string()
    .transform((val) => new Date(val))
    .nullable(),
  tax_paid_until: z
    .string()
    .transform((val) => new Date(val))
    .nullable(),
  commercial_permit_end_date: z
    .string()
    .transform((val) => new Date(val))
    .nullable(),
  fitness_expiry_date: z
    .string()
    .transform((val) => new Date(val))
    .nullable(),
  insurance_expiry_date: z
    .string()
    .transform((val) => new Date(val))
    .nullable(),
  puc_expiry_date: z
    .string()
    .transform((val) => new Date(val))
    .nullable(),
  status: z
    .enum(["active", "inactive", "suspended"])
    .default("active")
    .nullable(),
  is_active: z.boolean().default(true).nullable(),
  vehicle_type_id: z
    .number()
    .int()
    .positive("Vehicle type is required")
    .nullable(),
});
