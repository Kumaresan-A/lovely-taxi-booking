import { eq, lt } from 'drizzle-orm';

import { db } from '../db/connection';
import { otpRecords, rateLimitRecords } from '../db/tables/otp.table';

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_MAX = 3; // Max 3 OTP requests per phone number
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes window

export interface OtpRecord {
  code: string;
  expiresAt: number;
}

// In-memory fallback storage
interface MemoryOtpRecord {
  code: string;
  expiresAt: number;
  createdAt: number;
}

interface MemoryRateLimitRecord {
  requestCount: number;
  resetTime: number;
  createdAt: number;
}

const memoryOtpStorage = new Map<string, MemoryOtpRecord>();
const memoryRateLimitStorage = new Map<string, MemoryRateLimitRecord>();

// Helper function to check if we should use database or memory fallback
async function useDatabase(): Promise<boolean> {
  try {
    // Try a simple query to test database connectivity
    // Use a basic query that doesn't depend on specific table schemas
    const pool = (await import('../db/connection')).pool;
    await pool.query('SELECT 1');
    return true;
  } catch (error) {
    console.warn('Database unavailable, using in-memory fallback:', error);
    return false;
  }
}

// Model functions for OTP operations
export const storeOtp = async (phone: string, code: string): Promise<boolean> => {
  const useDb = await useDatabase();

  if (useDb) {
    try {
      const expiresAt = new Date(Date.now() + OTP_TTL_MS);
      await db
        .insert(otpRecords)
        .values({
          phone,
          code,
          expiresAt,
        })
        .onDuplicateKeyUpdate({
          set: {
            code,
            expiresAt,
          },
        });

      return true;
    } catch (error) {
      console.error('Failed to store OTP in database, falling back to memory:', error);
      // Fall back to memory storage
    }
  }

  // In-memory fallback
  const expiresAt = Date.now() + OTP_TTL_MS;
  memoryOtpStorage.set(phone, {
    code,
    expiresAt,
    createdAt: Date.now(),
  });

  return true;
};

export const getOtp = async (phone: string): Promise<OtpRecord | null> => {
  const useDb = await useDatabase();

  if (useDb) {
    try {
      const records = await db
        .select({
          code: otpRecords.code,
          expiresAt: otpRecords.expiresAt,
        })
        .from(otpRecords)
        .where(eq(otpRecords.phone, phone))
        .limit(1);

      if (records.length === 0) {
        return null;
      }

      const record = records[0];

      // Check if OTP is expired
      const recordExpiresAt = record.expiresAt instanceof Date ? record.expiresAt : new Date(record.expiresAt);

      if (Date.now() > recordExpiresAt.getTime()) {
        await deleteOtp(phone);
        return null;
      }

      return {
        code: record.code,
        expiresAt: recordExpiresAt.getTime(),
      };
    } catch (error) {
      console.error('Failed to get OTP from database, falling back to memory:', error);
      // Fall back to memory storage
    }
  }

  // In-memory fallback
  const record = memoryOtpStorage.get(phone);
  if (!record) {
    return null;
  }

  // Check if OTP is expired
  if (Date.now() > record.expiresAt) {
    memoryOtpStorage.delete(phone);
    return null;
  }

  return {
    code: record.code,
    expiresAt: record.expiresAt,
  };
};

export const deleteOtp = async (phone: string): Promise<boolean> => {
  const useDb = await useDatabase();

  if (useDb) {
    try {
      await db.delete(otpRecords).where(eq(otpRecords.phone, phone));

      return true;
    } catch (error) {
      console.error('Failed to delete OTP from database, falling back to memory:', error);
      // Fall back to memory storage
    }
  }

  // In-memory fallback
  memoryOtpStorage.delete(phone);
  return true;
};

export const cleanupExpiredOtps = async (): Promise<number> => {
  const useDb = await useDatabase();

  if (useDb) {
    try {
      const result = await db
        .delete(otpRecords)
        .where(lt(otpRecords.expiresAt, new Date()));

      return (result as any).affectedRows || 0;
    } catch (error) {
      console.error('Failed to cleanup expired OTPs from database:', error);
      return 0;
    }
  }

  // In-memory cleanup
  let cleanedCount = 0;
  for (const [phone, record] of memoryOtpStorage.entries()) {
    if (Date.now() > record.expiresAt) {
      memoryOtpStorage.delete(phone);
      cleanedCount++;
    }
  }

  return cleanedCount;
};

// Rate limiting model functions
export const checkRateLimit = async (phone: string): Promise<boolean> => {
  const useDb = await useDatabase();

  if (useDb) {
    try {
      const now = new Date();
      const resetTime = new Date(Date.now() + RATE_LIMIT_WINDOW_MS);
      const records = await db
        .select({
          requestCount: rateLimitRecords.requestCount,
          resetTime: rateLimitRecords.resetTime,
        })
        .from(rateLimitRecords)
        .where(eq(rateLimitRecords.phone, phone))
        .limit(1);

      if (records.length === 0) {
        await db.insert(rateLimitRecords).values({
          phone,
          requestCount: 1,
          resetTime,
        });
        return true;
      }

      const record = records[0];
      const recordResetTime = record.resetTime instanceof Date ? record.resetTime : new Date(record.resetTime);

      // Check if window expired
      if (now.getTime() > recordResetTime.getTime()) {
        await db
          .update(rateLimitRecords)
          .set({
            requestCount: 1,
            resetTime,
          })
          .where(eq(rateLimitRecords.phone, phone));
        return true;
      }

      // Check if limit exceeded
      if (record.requestCount >= RATE_LIMIT_MAX) {
        return false;
      }

      await db
        .update(rateLimitRecords)
        .set({
          requestCount: record.requestCount + 1,
        })
        .where(eq(rateLimitRecords.phone, phone));

      return true;
    } catch (error) {
      console.error('Failed to check rate limit in database, falling back to memory:', error);
      // Fall back to memory storage
    }
  }

  // In-memory fallback
  const now = Date.now();
  const resetTime = now + RATE_LIMIT_WINDOW_MS;

  const existing = memoryRateLimitStorage.get(phone);

  if (!existing) {
    // First request, create new record
    memoryRateLimitStorage.set(phone, {
      requestCount: 1,
      resetTime,
      createdAt: now,
    });
    return true;
  }

  // Check if window expired
  if (now > existing.resetTime) {
    // Reset counter
    memoryRateLimitStorage.set(phone, {
      requestCount: 1,
      resetTime,
      createdAt: now,
    });
    return true;
  }

  // Check if limit exceeded
  if (existing.requestCount >= RATE_LIMIT_MAX) {
    return false;
  }

  // Increment counter
  existing.requestCount += 1;
  return true;
};

export const cleanupExpiredRateLimits = async (): Promise<number> => {
  const useDb = await useDatabase();

  if (useDb) {
    try {
      const result = await db
        .delete(rateLimitRecords)
        .where(lt(rateLimitRecords.resetTime, new Date()));

      return (result as any).affectedRows || 0;
    } catch (error) {
      console.error('Failed to cleanup rate limits from database:', error);
      return 0;
    }
  }

  // In-memory cleanup
  let cleanedCount = 0;
  for (const [phone, record] of memoryRateLimitStorage.entries()) {
    if (Date.now() > record.resetTime) {
      memoryRateLimitStorage.delete(phone);
      cleanedCount++;
    }
  }

  return cleanedCount;
};