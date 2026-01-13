"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

import { bookingService } from "../../../../lib/web/services/bookingService";
import { UNIFIED_BOOKING_SCHEMA } from "../../../../lib/web/Validations/dashboard/unifiedBooking.validation";

interface IUseAddBookingReturn {
  isLoading: boolean;
  error: string | null;
  isSuccess: boolean;
  addBooking: (formData: any) => Promise<void>;
  resetState: () => void;
}

const useAddBooking = (): IUseAddBookingReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const addBooking = useCallback(async (formData: any) => {
    try {
      setError(null);
      setIsLoading(true);
      setIsSuccess(false);

      // Validate form data
      const validatedData = UNIFIED_BOOKING_SCHEMA.parse(formData);

      // Convert form data to API format (using camelCase as expected by IBookingRequest)
      const apiData = {
        tripType: validatedData.tripType,
        customerName: validatedData.customerName,
        customerPhone: validatedData.customerPhone,
        pickupLocation: validatedData.pickupLocation || { lat: 0, lng: 0 },
        pickupAddress: validatedData.pickupAddress,
        dropoffLocation: validatedData.dropoffLocation || { lat: 0, lng: 0 },
        dropoffAddress: validatedData.dropoffAddress,
        pickupDateTime: validatedData.pickupDateTime,
        returnDateTime: validatedData.returnDateTime,
        localHours: validatedData.localHours || undefined,
        status: validatedData.status,
        vehicleType: validatedData.vehicleType,
        notes: validatedData.notes,
        fareAmount: validatedData.fareAmount || undefined,
        price: validatedData.price || undefined,
        distance: validatedData.distance || undefined,
      };

      // Call the create service
      const response = await bookingService.createBooking(apiData);

      // Check if the response indicates success
      if (response.data && response.data.success) {
        setIsSuccess(true);
        toast.success("Booking created successfully!");
      } else {
        const errorMessage = response.data?.error || "Failed to create booking";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } catch (err: any) {
      let errorMessage = "An error occurred while creating the booking";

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
  }, []);

  const resetState = useCallback(() => {
    setError(null);
    setIsSuccess(false);
    setIsLoading(false);
  }, []);

  return {
    isLoading,
    error,
    isSuccess,
    addBooking,
    resetState,
  };
};

export default useAddBooking;
