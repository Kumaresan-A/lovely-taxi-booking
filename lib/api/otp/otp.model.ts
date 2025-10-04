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

// Model functions for OTP operations
export const storeOtp = async (phone: string, code: string): Promise<boolean> => {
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
    console.error('Failed to store OTP:', error);
    throw new Error('Failed to store OTP');
  }
};

export const getOtp = async (phone: string): Promise<OtpRecord | null> => {
  try {
    const result = await db
      .select()
      .from(otpRecords)
      .where(eq(otpRecords.phone, phone))
      .limit(1);

    if (result.length === 0) {
      return null;
    }

    const record = result[0];

    // Check if OTP is expired
    if (Date.now() > record.expiresAt.getTime()) {
      await deleteOtp(phone);
      return null;
    }

    return {
      code: record.code,
      expiresAt: record.expiresAt.getTime(),
    };
  } catch (error) {
    console.error('Failed to get OTP:', error);
    throw new Error('Failed to retrieve OTP');
  }
};

export const deleteOtp = async (phone: string): Promise<boolean> => {
  try {
    await db
      .delete(otpRecords)
      .where(eq(otpRecords.phone, phone));

    return true;
  } catch (error) {
    console.error('Failed to delete OTP:', error);
    throw new Error('Failed to delete OTP');
  }
};

export const cleanupExpiredOtps = async (): Promise<number> => {
  try {
    const result = await db
      .delete(otpRecords)
      .where(lt(otpRecords.expiresAt, new Date()));

    return result.length || 0;
  } catch (error) {
    console.error('Failed to cleanup expired OTPs:', error);
    return 0;
  }
};

// Rate limiting model functions
export const checkRateLimit = async (phone: string): Promise<boolean> => {
  try {
    const now = new Date();
    const resetTime = new Date(Date.now() + RATE_LIMIT_WINDOW_MS);

    // Get existing record
    const existing = await db
      .select()
      .from(rateLimitRecords)
      .where(eq(rateLimitRecords.phone, phone))
      .limit(1);

    if (existing.length === 0) {
      // First request, create new record
      await db.insert(rateLimitRecords).values({
        phone,
        requestCount: 1,
        resetTime,
      });
      return true;
    }

    const record = existing[0];

    // Check if window expired
    if (now.getTime() > record.resetTime.getTime()) {
      // Reset counter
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

    // Increment counter
    await db
      .update(rateLimitRecords)
      .set({
        requestCount: record.requestCount + 1,
      })
      .where(eq(rateLimitRecords.phone, phone));

    return true;
  } catch (error) {
    console.error('Failed to check rate limit:', error);
    throw new Error('Failed to check rate limit');
  }
};

export const cleanupExpiredRateLimits = async (): Promise<number> => {
  try {
    const result = await db
      .delete(rateLimitRecords)
      .where(lt(rateLimitRecords.resetTime, new Date()));

    return result.length || 0;
  } catch (error) {
    console.error('Failed to cleanup rate limits:', error);
    return 0;
  }
};