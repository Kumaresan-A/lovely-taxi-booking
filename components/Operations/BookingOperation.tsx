"use client"

import { FORM_SCHEMA, FROM_INTIAL_VALUE } from "@/lib/Validations/bookingForm.validation"
import { useCallback, useEffect, useState } from "react"
import { z } from "zod"
import { bookingService } from "../../lib/api/services/bookingService"
import { whatsappService } from "../../lib/ApiHelpers/WhatsAppServices"
import { CustomCLogs } from "../../lib/helpers/logs.helpers"
import BookingFormNew from '../Home1/BookingSection/booking-form-new'
import { VehicleType } from '../Shared/VehicleTypeModal'

export const BookingOperation = () => {
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<z.infer<typeof FORM_SCHEMA>>(FROM_INTIAL_VALUE);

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
    CustomCLogs('values', values);
    setIsLoading(true);

    try {
      const bookingDataPayload = {
        ...values
      };

      await bookingService.createBooking(bookingDataPayload);

    } catch (error) {
      console.error('Error processing booking:', error);
      // You can add error handling or user feedback here
    } finally {
      setIsLoading(false);
    }
  }

  console.log('form data data', formData);

  // Using useCallback to memoize the function and prevent unnecessary re-renders
  const handleVehicleSelect = useCallback((vehicleType: string) => {
    setIsVehicleModalOpen(false);
    setFormData({ ...formData, vehicle_type: vehicleType });

    const price = calculatePrice(vehicleType);
    console.log('whatsapp payload data', { ...formData, vehicle_type: vehicleType, price });
    whatsappService.sendBookingRequest({ ...formData, vehicle_type: vehicleType, price });
  }, [formData]);

  // Memoize the close popup handler as well
  const handleCloseModal = useCallback(() => {
    setIsVehicleModalOpen(false);
  }, []);

  // Disable body scroll when modal is open
  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (isVehicleModalOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }

      // Cleanup function to re-enable scrolling when component unmounts
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [isVehicleModalOpen]);

  return (
    <>
      <BookingFormNew isLoading={isLoading} handleFormSubmit={handleFormSubmit}/>
      {isVehicleModalOpen && (
        <VehicleType
          handleVehicleSelectAction={handleVehicleSelect}
          handleClosePopupAction={handleCloseModal}
        />
      )}
    </>
  )
}
