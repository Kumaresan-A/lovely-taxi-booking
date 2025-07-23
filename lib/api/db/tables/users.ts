import { sql } from 'drizzle-orm';
import { boolean, index, int, mysqlEnum, mysqlTable, timestamp, varchar } from 'drizzle-orm/mysql-core';

export const users = mysqlTable(
  'users',
  {
    id: int('id').primaryKey().autoincrement().notNull(),
    name: varchar('name', { length: 100 }).notNull(),
    email: varchar('email', { length: 100 }).notNull().unique(),
    phone: varchar('phone', { length: 20 }).notNull().unique(),
    password: varchar('password', { length: 255 }).notNull(),
    role: mysqlEnum('role', ['admin', 'driver', 'customer']).notNull().default('customer'),
    status: mysqlEnum('status', ['active', 'inactive', 'suspended']).notNull().default('active'),
    isActive: boolean('is_active').notNull().default(true),
    created_at: timestamp('created_at')
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
    updated_at: timestamp('updated_at')
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`)
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    emailIdx: index('email_idx').on(table.email),
    phoneIdx: index('phone_idx').on(table.phone),
  })
);

export type User = typeof users.$inferSelect;
