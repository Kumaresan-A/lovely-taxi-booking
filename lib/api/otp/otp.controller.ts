 
/* eslint-disable no-console */
import { FEATURE_FLAGS } from "../../../config/featureFlag.constant";

import { checkRateLimit, deleteOtp, getOtp, storeOtp } from "./otp.model";

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes window

// Simple SMS/WhatsApp sending function
async function sendOTP(phone: string, code: string): Promise<boolean> {
  try {
    if (
      process.env.NODE_ENV === "development" ||
      !FEATURE_FLAGS.ENABLE_SMS_OTP
    ) {
      // In development or when SMS is disabled, just log the OTP
      console.log(`[DEV MODE] OTP for ${phone}: ${code}`);
      return true;
    }

    // In production, implement actual SMS/WhatsApp sending
    // For now, we'll use a simple console.log placeholder
    // TODO: Integrate with actual SMS provider (Twilio, AWS SNS, etc.)
    console.log(
      `[PRODUCTION] Would send OTP ${code} to ${phone} via SMS/WhatsApp`
    );

    // Example WhatsApp integration (commented out for now)
    /*
    const whatsappResponse = await fetch('https://api.whatsapp-business.com/v1/messages', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: phone,
        type: 'template',
        template: {
          name: 'otp_verification',
          language: { code: 'en' },
          components: [{
            type: 'body',
            parameters: [{
              type: 'text',
              text: code
            }]
          }]
        }
      })
    });

    if (!whatsappResponse.ok) {
      throw new Error('Failed to send WhatsApp message');
    }
    */

    return true;
  } catch (error) {
    console.error("Failed to send OTP:", error);
    return false;
  }
}

export interface CreateOtpRequest {
  phone: string;
}

export interface CreateOtpResponse {
  success: boolean;
  data?: {
    phone: string;
    expiresAt: number;
    code?: string; // Only present in development mode
  };
  message?: string;
}

export interface VerifyOtpRequest {
  phone: string;
  code: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message?: string;
}

// Controller function for creating OTP
export const createOtp = async (
  request: CreateOtpRequest
): Promise<CreateOtpResponse> => {
  const { phone } = request;

  // Validation
  if (!phone || typeof phone !== "string") {
    const error = new Error("Valid phone number is required");
    (error as any).status = 400;
    throw error;
  }

  // Rate limiting check using database
  try {
    const rateLimitOk = await checkRateLimit(phone);
    if (!rateLimitOk) {
      const error = new Error(
        `Too many OTP requests. Please try again after ${Math.ceil(RATE_LIMIT_WINDOW_MS / 60000)} minutes.`
      );
      (error as any).status = 429;
      throw error;
    }
  } catch (error) {
    // If rate limit check fails (e.g., database issues), log the error but allow the request
    console.warn("Rate limit check failed, allowing request:", error);
  }

  // Generate OTP
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = Date.now() + OTP_TTL_MS;

  try {
    // Store OTP in database
    await storeOtp(phone, code);

    // Send OTP via SMS/WhatsApp
    const smsSent = await sendOTP(phone, code);

    if (!smsSent) {
      const error = new Error("Failed to send OTP. Please try again.");
      (error as any).status = 500;
      throw error;
    }

    // Return response (don't expose actual code in production)
    return {
      success: true,
      data: {
        phone,
        expiresAt,
        ...(process.env.NODE_ENV === "development" && { code }), // Only include code in dev
      },
    };
  } catch (error) {
    console.error("OTP creation error:", error);
    const statusError = new Error("Failed to create OTP");
    (statusError as any).status = 500;
    throw statusError;
  }
};

// Controller function for verifying OTP
export const verifyOtp = async (
  request: VerifyOtpRequest
): Promise<VerifyOtpResponse> => {
  const { phone, code } = request;

  // Validation
  if (
    !phone ||
    typeof phone !== "string" ||
    !code ||
    typeof code !== "string"
  ) {
    const error = new Error("Phone and code are required");
    (error as any).status = 400;
    throw error;
  }

  try {
    // Get OTP from database
    const record = await getOtp(phone);
    if (!record) {
      const error = new Error("OTP not found. Please request a new one.");
      (error as any).status = 400;
      throw error;
    }

    if (record.code !== code) {
      const error = new Error("Invalid OTP code");
      (error as any).status = 400;
      throw error;
    }

    // OTP is valid, delete it from database
    await deleteOtp(phone);

    return { success: true };
  } catch (error) {
    console.error("OTP verification error:", error);
    const statusError = new Error("Failed to verify OTP");
    (statusError as any).status = 500;
    throw statusError;
  }
};
