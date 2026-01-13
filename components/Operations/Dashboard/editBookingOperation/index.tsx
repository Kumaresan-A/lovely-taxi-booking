"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

import { bookingService } from "../../../../lib/web/services/bookingService";
import {
  EDIT_BOOKING_SCHEMA,
  convertFormDataToApiFormat,
} from "../../../../lib/web/Validations/editBookingForm.validation";

interface IUseEditBookingReturn {
  isLoading: boolean;
  error: string | null;
  isSuccess: boolean;
  addEditBooking: (bookingId: number, formData: any) => Promise<void>;
  resetState: () => void;
}

const useEditBooking = (): IUseEditBookingReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const addEditBooking = useCallback(
    async (bookingId: number | null, formData: any) => {
      try {
        setError(null);
        setIsLoading(true);
        setIsSuccess(false);

        // Validate form data
        const validatedData = EDIT_BOOKING_SCHEMA.parse(formData);

        // Convert form data to API format
        const apiData = convertFormDataToApiFormat(validatedData);

        // Call the update service
        const response = await bookingService.updateBooking(
          apiData,
          bookingId || undefined
        );

        if (response.data?.success) {
          setIsSuccess(true);
          toast.success("Booking updated successfully!");
        } else {
          const errorMessage =
            response.data?.message || "Failed to update booking";
          setError(errorMessage);
          toast.error(errorMessage);
        }
      } catch (err: any) {
        let errorMessage = "An error occurred while updating the booking";

        if (err?.message) {
          errorMessage = err.message;
        } else if (err?.errors) {
          // Handle validation errors
          errorMessage = err.errors.map((e: any) => e.message).join(", ");
        }

        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const resetState = useCallback(() => {
    setError(null);
    setIsSuccess(false);
    setIsLoading(false);
  }, []);

  return {
    isLoading,
    error,
    isSuccess,
    addEditBooking,
    resetState,
  };
};

export default useEditBooking;
