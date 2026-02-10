"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface OtpModalProps {
  phone: string;
  otpCode: string | null;
  isOpen: boolean;
  expiresAt: number | null;
  isOtpLoading: boolean;
  otpError: string | null;
  onCloseAction: () => void;
  onVerifiedAction: () => void;
}

export const OtpModal = ({
  phone,
  otpCode,
  isOpen,
  expiresAt,
  isOtpLoading,
  otpError,
  onCloseAction,
  onVerifiedAction,
}: OtpModalProps) => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCode("");
  }, []);

  const handleVerify = async () => {
    if (!code || code.length < 6) {
      setError("Enter the 6-digit code");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      // await otpServices.verify(phone, code);
      if (code !== otpCode) {
        throw new Error("Invalid OTP");
      }
      onVerifiedAction();
      onCloseAction();
    } catch (e: any) {
      setError(e?.response?.message || e?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Verify your phone</h3>
          <button
            onClick={() => {
              if (loading || isOtpLoading) return;
              onCloseAction();
            }}
            className="text-sm text-gray-500 disabled:opacity-50"
            disabled={loading || isOtpLoading}
          >
            Close
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-2">
          We sent a 6-digit code to {phone}
        </p>
        {otpCode && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
            <p className="text-xs text-blue-600 font-medium mb-1">OTP Code:</p>
            <p className="text-2xl font-bold text-blue-800 text-center tracking-wider">
              {otpCode}
            </p>
          </div>
        )}
        <div className="flex justify-center mb-4">
          <InputOTP maxLength={6} value={code} onChange={setCode}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
        {otpError && (
          <div className="text-sm text-red-600 mb-2">{otpError}</div>
        )}
        {expiresAt && (
          <div className="text-xs text-gray-500 mb-4">
            Code expires at {new Date(expiresAt).toLocaleTimeString()}
          </div>
        )}
        <Button
          className="w-full"
          onClick={handleVerify}
          disabled={loading || code.length < 6 || isOtpLoading}
        >
          {loading ? "Verifying..." : "Verify"}
        </Button>
      </div>
    </div>
  );
};

export default OtpModal;
