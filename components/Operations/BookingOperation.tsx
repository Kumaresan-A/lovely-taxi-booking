/* eslint-disable no-undef */
"use client"

import { bookingService } from "@/lib/api/services/bookingService"
import { FORM_SCHEMA, FROM_INTIAL_VALUE } from "@/lib/Validations/bookingForm.validation"
import { useEffect, useState } from "react"
import { z } from "zod"
import { CustomCLogs } from "../../lib/helpers/logs.helpers"
import BookingFormNew from '../Home1/BookingSection/booking-form-new'
import { VehicleType } from '../Shared/VehicleTypeModal'

export const BookingOperation = () => {
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<z.infer<typeof FORM_SCHEMA>>(FROM_INTIAL_VALUE)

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

    try {
      // Calculate price if not already calculated
      const price = values.price || calculatePrice(values.vehicle_type || '');

      // Prepare booking data with required fields
      const bookingData = {
        ...values,
        price,
        pickupAddress: values.pickup_address,
        dropoffAddress: values.dropoff_address,
        bookingDate: new Date(values.booking_time).toISOString().split('T')[0],
        bookingTime: new Date(values.booking_time).toTimeString().split(' ')[0],
        vehicleType: values.vehicle_type || 'standard',
        status: values.status || 'pending'
      };

      const data = await bookingService.createBooking(bookingData);
      CustomCLogs('Booking response:', data);

      // toast({
      //   title: "Booking Successful",
      //   description: "Your booking has been created successfully!",
      //   variant: "default",
      // });

    } catch (error) {
      // Error is already handled by the API client
      CustomCLogs('Booking error:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const onVehicleSelect = (vehicleType: string) => {
    setIsVehicleModalOpen(false);
    setFormData({ ...formData, vehicle_type: vehicleType });

    // Calculate price based on selected vehicle type
    // const price = calculatePrice(vehicle_type);

    /* const payload = {
      ...formData,
      vehicleType,
      price
    };

    bookingUpdate(payload); */
  }

  /* const bookingUpdate = async (values: z.infer<typeof FORM_SCHEMA> & { price?: number }) => {
    try {
      // Calculate price if not already calculated
      const price = values.price || calculatePrice(values.vehicleType);

      // Prepare booking data with required fields
      const bookingData = {
        ...values,
        price,
        date: values.date.toISOString(),
      };

      const data = await bookingService.updateBooking(bookingData, values.id);
      CustomCLogs('Booking response:', data);

      toast({
        title: "Booking Updated",
        description: "Your booking has been updated successfully!",
        variant: "default",
      });

      // Reset form
      setFormData(FROM_INTIAL_VALUE);
      setIsVehicleModalOpen(false);
    } catch (error) {
      // Error is already handled by the API client
      CustomCLogs('Booking error:', error);
    } finally {
      setIsLoading(false);
    }
  } */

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
          onVehicleSelect={onVehicleSelect}
          onClose={() => setIsVehicleModalOpen(false)}
        />
      )}
    </>
  )
}
