import z from "zod";

import type { IVehicleFormValues } from "../../../../src/types/web/vehiclePage.types";

export const webVehicleSchema = z.object({
  license_plate_number: z.string().min(1, "Required"),
  color: z.string().min(1, "Required").nullable(),
  model: z.string().min(1, "Required").nullable(),
  year: z.coerce
    .number()
    .int()
    .gte(1900, "Year must be valid")
    .lte(new Date().getFullYear(), "Year must be valid")
    .nullable(),
  date_of_purchase: z.string().min(1, "Required").nullable(),
  owner_name: z.string().min(1, "Required").nullable(),
  owner_surname: z.string().min(1, "Required").nullable(),
  registration_end_date: z.string().min(1, "Required").nullable(),
  tax_paid_until: z.string().min(1, "Required").nullable(),
  commercial_permit_end_date: z.string().min(1, "Required").nullable(),
  fitness_expiry_date: z.string().min(1, "Required").nullable(),
  insurance_expiry_date: z.string().min(1, "Required").nullable(),
  puc_expiry_date: z.string().min(1, "Required").nullable(),
  status: z.enum(["active", "inactive", "suspended"]).nullable(),
  is_active: z.coerce.boolean().nullable(),
  vehicle_type_id: z.coerce.number().int().positive("Vehicle type is required"),
});

export const webVehicleInitialState: IVehicleFormValues = {
  license_plate_number: "",
  color: "",
  model: "",
  year: new Date().getFullYear(),
  date_of_purchase: "",
  owner_name: "",
  owner_surname: "",
  registration_end_date: "",
  tax_paid_until: "",
  commercial_permit_end_date: "",
  fitness_expiry_date: "",
  insurance_expiry_date: "",
  puc_expiry_date: "",
  status: "active",
  is_active: true,
  vehicle_type_id: 0,
};
