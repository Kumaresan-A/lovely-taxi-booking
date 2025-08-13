import {
  boolean,
  date,
  int,
  mysqlTable,
  serial,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";
import { vehicleTypes } from "./vehicle-type.model";

export const vehicles = mysqlTable("vehicles", {
  id: serial("id").primaryKey(),
  license_plate_number: varchar("license_plate_number", { length: 32 })
    .notNull()
    .unique(),
  color: varchar("color", { length: 32 }),
  model: varchar("model", { length: 64 }),
  year: int("year"),
  date_of_purchase: date("date_of_purchase"),
  owner_name: varchar("owner_name", { length: 64 }),
  owner_surname: varchar("owner_surname", { length: 64 }),
  registration_end_date: date("registration_end_date"),
  tax_paid_until: date("tax_paid_until"),
  commercial_permit_end_date: date("commercial_permit_end_date"),
  fitness_expiry_date: date("fitness_expiry_date"),
  insurance_expiry_date: date("insurance_expiry_date"),
  puc_expiry_date: date("puc_expiry_date"),
  status: varchar("status", { length: 32 }).default("active"),
  is_active: boolean("is_active").default(true),
  vehicle_type_id: int("vehicle_type_id").references(() => vehicleTypes.id),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow().onUpdateNow(),
});
