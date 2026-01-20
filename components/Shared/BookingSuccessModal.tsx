"use client";

import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface BookingSuccessModalProps {
  handleClosePopupAction: () => void;
}

export function BookingSuccessModal({ handleClosePopupAction }: BookingSuccessModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 rounded-full bg-green-100 p-3">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Booking Successful!</h2>
          <p className="mb-6 text-gray-600">
            Thank you for choosing Lovely Taxi. Your booking has been confirmed.
          </p>
          <p className="mb-6 text-sm text-gray-500">
            We'll contact you shortly to confirm the details. For any queries, please call our customer support.
          </p>
          <Button
            onClick={handleClosePopupAction}
            className="w-full bg-green-600 hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
