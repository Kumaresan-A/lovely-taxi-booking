import { sql } from "drizzle-orm";
import {
  datetime,
  decimal,
  double,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const bookings = mysqlTable(
  "bookings",
  {
    id: int("id").primaryKey().autoincrement().notNull(),
    customer_name: varchar("customer_name", { length: 255 }),
    customer_phone: varchar("customer_phone", { length: 32 }),
    customer_id: int("customer_id"),
    driver_id: int("driver_id"),
    pickup_location: text("pickup_location").notNull(), // Will store POINT data as text
    pickup_address: text("pickup_address").notNull(),
    dropoff_location: text("dropoff_location").notNull(), // Will store POINT data as text
    dropoff_address: text("dropoff_address").notNull(),
    pickup_datetime: datetime("pickup_datetime"),
    return_datetime: datetime("return_datetime"),
    status: mysqlEnum("status", [
      "pending",
      "assigned",
      "in_progress",
      "completed",
      "cancelled",
      "rejected",
    ])
      .default("pending")
      .notNull(),
    vehicle_type: varchar("vehicle_type", { length: 32 }),
    trip_type: mysqlEnum("trip_type", ["one_way", "round_trip", "local"])
      .notNull()
      .default("one_way"),
    local_hours: int("local_hours"),
    distance: double("distance"),
    fare_amount: decimal("fare_amount", { precision: 10, scale: 2 }),
    price: decimal("price", { precision: 10, scale: 2 }),
    notes: text("notes"),
    created_at: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
    updated_at: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    customer_id_idx: index("customer_id_idx").on(table.customer_id),
    driver_id_idx: index("driver_id_idx").on(table.driver_id),
    status_idx: index("status_idx").on(table.status),
    trip_type_idx: index("idx_bookings_trip_type").on(table.trip_type),
  })
);

export type IBooking = typeof bookings.$inferSelect;
// Type for creating a new booking
export type INewBooking = typeof bookings.$inferInsert;
