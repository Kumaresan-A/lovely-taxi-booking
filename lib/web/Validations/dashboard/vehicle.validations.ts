import z from "zod";
import { IVehicleFormValues } from "../../../../src/types/web/vehiclePage.types";

export const webVehicleSchema = z.object({
  license_plate_number: z.string().min(1, "Required"),
  color: z.string().min(1, "Required"),
  model: z.string().min(1, "Required"),
  year: z.coerce
    .number()
    .int()
    .gte(1900, "Year must be valid")
    .lte(new Date().getFullYear(), "Year must be valid"),
  date_of_purchase: z.string().min(1, "Required"),
  owner_name: z.string().min(1, "Required"),
  owner_surname: z.string().min(1, "Required"),
  registration_end_date: z.string().min(1, "Required"),
  tax_paid_until: z.string().min(1, "Required"),
  commercial_permit_end_date: z.string().min(1, "Required"),
  fitness_expiry_date: z.string().min(1, "Required"),
  insurance_expiry_date: z.string().min(1, "Required"),
  puc_expiry_date: z.string().min(1, "Required"),
  status: z.enum(["active", "inactive", "suspended"]),
  is_active: z.coerce.boolean(),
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
};
