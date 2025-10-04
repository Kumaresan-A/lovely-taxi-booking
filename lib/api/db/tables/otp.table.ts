import { mysqlTable, varchar, timestamp, int } from 'drizzle-orm/mysql-core';

// OTP records table for storing temporary OTP codes
export const otpRecords = mysqlTable('otp_records', {
  phone: varchar('phone', { length: 20 }).primaryKey(),
  code: varchar('code', { length: 6 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Rate limiting table for tracking OTP request attempts
export const rateLimitRecords = mysqlTable('rate_limit_records', {
  phone: varchar('phone', { length: 20 }).primaryKey(),
  requestCount: int('request_count').notNull().default(0),
  resetTime: timestamp('reset_time').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
