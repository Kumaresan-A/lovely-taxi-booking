import { sql } from 'drizzle-orm';
import { decimal, index, int, mysqlEnum, mysqlTable, text, timestamp } from 'drizzle-orm/mysql-core';

// Type for MySQL POINT
type Point = {
  x: number;
  y: number;
};

export const bookings = mysqlTable(
  'bookings',
  {
    id: int('id').primaryKey().autoincrement().notNull(),
    customer_id: int('customer_id').notNull(),
    driver_id: int('driver_id'),
    pickup_lat: decimal('pickup_lat', { precision: 10, scale: 6 }),
    pickup_lng: decimal('pickup_lng', { precision: 10, scale: 6 }),
    pickup_address: text('pickup_address'),
    dropoff_lat: decimal('dropoff_lat', { precision: 10, scale: 6 }),
    dropoff_lng: decimal('dropoff_lng', { precision: 10, scale: 6 }),
    dropoff_address: text('dropoff_address'),
    booking_time: timestamp('booking_time', { mode: 'date' }),
    status: mysqlEnum('status', [
      'pending',
      'assigned',
      'in_progress',
      'completed',
      'cancelled',
      'rejected',
    ]).default('pending'),
    fare_amount: decimal('fare_amount', { precision: 10, scale: 2 }),
    distance: decimal('distance', { precision: 10, scale: 2 }),
    notes: text('notes'),
    created_at: timestamp('created_at')
      .default(sql`CURRENT_TIMESTAMP`),
    updated_at: timestamp('updated_at')
      .default(sql`CURRENT_TIMESTAMP`)
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    customer_id_idx: index('customer_id_idx').on(table.customer_id),
    driver_id_idx: index('driver_id_idx').on(table.driver_id),
    status_idx: index('status_idx').on(table.status),
    booking_time_idx: index('booking_time_idx').on(table.booking_time),
  })
);

export type IBooking = typeof bookings.$inferSelect;
// Type for creating a new booking
export type INewBooking = typeof bookings.$inferInsert;
