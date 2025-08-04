import { z } from "zod";

export const vehicleSchema = z.object({
  license_plate_number: z.string().min(1),
  color: z.string().min(1),
  model: z.string().min(1),
  year: z.number().int().gte(1900),
  date_of_purchase: z.string().transform((val) => new Date(val)),
  owner_name: z.string().min(1),
  owner_surname: z.string().min(1),
  registration_end_date: z.string().transform((val) => new Date(val)),
  tax_paid_until: z.string().transform((val) => new Date(val)),
  commercial_permit_end_date: z.string().transform((val) => new Date(val)),
  fitness_expiry_date: z.string().transform((val) => new Date(val)),
  insurance_expiry_date: z.string().transform((val) => new Date(val)),
  puc_expiry_date: z.string().transform((val) => new Date(val)),
  status: z.enum(["active", "inactive", "suspended"]).default("active"),
  is_active: z.boolean().default(true),
});
