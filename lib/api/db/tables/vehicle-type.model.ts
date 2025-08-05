import {
  boolean,
  decimal,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const vehicleTypes = mysqlTable("vehicle_types", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  base_fare: decimal("base_fare", { precision: 10, scale: 2 }).notNull(),
  per_km_rate: decimal("per_km_rate", { precision: 10, scale: 2 }).notNull(),
  per_minute_rate: decimal("per_minute_rate", {
    precision: 10,
    scale: 2,
  }).notNull(),
  is_active: boolean("is_active").default(true),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow().onUpdateNow(),
});
