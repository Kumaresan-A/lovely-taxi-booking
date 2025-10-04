"use client";

import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { otpServices } from "@/lib/web/services/otpServices";
import { useEffect, useState } from "react";

interface OtpModalProps {
  phone: string;
  isOpen: boolean;
  onCloseAction: () => void;
  onVerifiedAction: () => void;
}

export const OtpModal = ({
  phone,
  isOpen,
  onCloseAction,
  onVerifiedAction,
}: OtpModalProps) => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);

  useEffect(() => {
    setCode("");
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await otpServices.create(phone);
        setExpiresAt(res.data?.data?.expiresAt ?? null);
      } catch (e: any) {
        setError(e?.response?.message || e?.message || "Failed to send OTP");
      } finally {
        setLoading(false);
      }
    })();
  }, [isOpen, phone]);

  const handleVerify = async () => {
    if (!code || code.length < 6) {
      setError("Enter the 6-digit code");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await otpServices.verify(phone, code);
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
              if (loading) return;
              onCloseAction();
            }}
            className="text-sm text-gray-500 disabled:opacity-50"
            disabled={loading}
          >
            Close
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          We sent a 6-digit code to {phone}
        </p>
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
        {expiresAt && (
          <div className="text-xs text-gray-500 mb-4">
            Code expires at {new Date(expiresAt).toLocaleTimeString()}
          </div>
        )}
        <Button
          className="w-full"
          onClick={handleVerify}
          disabled={loading || code.length < 6}
        >
          {loading ? "Verifying..." : "Verify"}
        </Button>
      </div>
    </div>
  );
};

export default OtpModal;
