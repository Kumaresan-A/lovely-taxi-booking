"use client"

import { FORM_SCHEMA, getFormInitialValue } from "@/lib/Validations/bookingForm.validation"
import { useCallback, useEffect, useRef, useState } from "react"
import { z } from "zod"
import { bookingService } from "../../lib/api/services/bookingService"
import { whatsappService } from "../../lib/ApiHelpers/WhatsAppServices"
import BookingFormNew from '../Home1/BookingSection/booking-form-new'
import { BookingSuccessModal } from "../Shared/BookingSuccessModal"
import { VehicleType } from '../Shared/VehicleTypeModal'

export const BookingOperation = () => {
  const timeoutId = useRef<NodeJS.Timeout | null>(null);

  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<z.infer<typeof FORM_SCHEMA>>(getFormInitialValue());
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);

  const calculatePrice = (vehicleType: string): number => {
    // Base prices for different vehicle types
    const prices: Record<string, number> = {
      'economy': 500,
      'comfort': 800,
      'premium': 1200,
      'suv': 1000,
      'van': 1500,
    };

    // Default to economy price if vehicle type not found
    return prices[vehicleType.toLowerCase()] || 500;
  };

  const handleFormSubmit = (values: z.infer<typeof FORM_SCHEMA>) => {
    setFormData(values);
    setIsVehicleModalOpen(true);
    onSubmitBooking(values);
  }

  const onSubmitBooking = async (values: z.infer<typeof FORM_SCHEMA> & { price?: number }) => {
    setIsLoading(true);

    try {
      const bookingDataPayload = {
        ...values
      };

      await bookingService.createBooking(bookingDataPayload);

    } catch (error) {
      console.error('Error processing booking:', error);
    } finally {
      setIsLoading(false);
    }
  }

  // Using useCallback to memoize the function and prevent unnecessary re-renders
  const handleVehicleSelect = useCallback((vehicleType: string) => {
    if (!vehicleType) return;
    setIsLoading(true);
    setIsVehicleModalOpen(false);
    setSelectedVehicle(vehicleType);
  }, [formData]);

  // Memoize the close popup handler as well
  const handleCloseModal = useCallback(() => {
    setIsVehicleModalOpen(false);
    if (isBookingSuccess) {
      setFormData(getFormInitialValue());
      setSelectedVehicle(null);
    }
    setIsBookingSuccess(false);
  }, [isBookingSuccess]);

  // Handle the booking success flow after vehicle selection
  useEffect(() => {
    if (selectedVehicle) {
      const price = calculatePrice(selectedVehicle);
      whatsappService.sendBookingRequest({ ...formData, vehicle_type: selectedVehicle, price });

      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
      timeoutId.current = setTimeout(() => {
        setIsBookingSuccess(true);
        setIsLoading(false);
      }, 2000);
    }

    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    };
  }, [selectedVehicle, formData]);

  // Disable body scroll when modal is open
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = isVehicleModalOpen ? 'hidden' : 'unset';

      // Cleanup function to re-enable scrolling when component unmounts
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [isVehicleModalOpen]);

  return (
    <>
      <BookingFormNew
        isLoading={isLoading}
        handleFormSubmit={handleFormSubmit}
        resetTrigger={isBookingSuccess}
      />
      {isVehicleModalOpen && (
        <VehicleType
          handleVehicleSelectAction={handleVehicleSelect}
          handleClosePopupAction={handleCloseModal}
        />
      )}
      {isBookingSuccess && (
        <BookingSuccessModal
          handleClosePopupAction={handleCloseModal}
        />
      )}
    </>
  )
}
