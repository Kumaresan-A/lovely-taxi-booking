"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { toast } from "sonner";
import { bookingService } from "../../lib/web/services/bookingService";
import { getFormInitialValue } from "../../lib/web/Validations/bookingForm.validation";
import { whatsappService } from "../../lib/web/WhatsAppServices";
import {
  IBookingRequest,
  IBookingResponse,
} from "../../src/types/web/bookingPage.types";
import BookingFormNew from "../Home1/BookingSection/booking-form-new";
import { BookingSuccessModal } from "../Shared/BookingSuccessModal";
import { VehicleType } from "../Shared/VehicleTypeModal";
import { useVehicleTypesForWidget } from "./Dashboard/vehicleTypesOperation/useVehicleTypesForWidget";

export const BookingOperation = () => {
  const timeoutId = useRef<NodeJS.Timeout | null>(null);

  const {
    vehicleTypes,
    isLoading: vehicleTypesLoading,
    error: vehicleTypesError,
  } = useVehicleTypesForWidget();

  console.log(
    "vehicleTypesLoading",
    vehicleTypesLoading,
    "vehicleTypes",
    vehicleTypes
  );
  console.log("vehicleTypesError", vehicleTypesError);

  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<any>(getFormInitialValue());
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);

  const calculatePrice = (vehicleType: string): number => {
    // Base prices for different vehicle types
    const prices: Record<string, number> = {
      economy: 500,
      comfort: 800,
      premium: 1200,
      suv: 1000,
      van: 1500,
    };

    // Default to economy price if vehicle type not found
    return prices[vehicleType.toLowerCase()] || 500;
  };

  const onSubmitBooking = async (values: IBookingRequest) => {
    try {
      setIsLoading(true);
      const bookingDataPayload = { ...values };
      const response = await bookingService.createBooking(bookingDataPayload);
      const responseData = response.data as unknown as IBookingResponse;
      if (responseData?.success) {
        setIsBookingSuccess(true);
      } else {
        toast.error(responseData?.message || "Booking creation failed");
      }
    } catch (error) {
      console.error("Error processing booking:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (values: IBookingRequest) => {
    setFormData(values);
    setIsVehicleModalOpen(true);
  };

  const handleVehicleSelect = useCallback(
    (vehicleType: string) => {
      if (!vehicleType) return;
      setIsVehicleModalOpen(false);
      setSelectedVehicle(vehicleType);
      onSubmitBooking({ ...formData, vehicleType: vehicleType });
    },
    [formData, onSubmitBooking]
  );

  const handleCloseModal = useCallback(() => {
    setIsVehicleModalOpen(false);
    if (isBookingSuccess) {
      setFormData(getFormInitialValue());
    }
    setSelectedVehicle(null);
    setIsBookingSuccess(false);
  }, [isBookingSuccess]);

  useEffect(() => {
    if (selectedVehicle) {
      const price = calculatePrice(selectedVehicle);
      whatsappService.sendBookingRequest({
        ...formData,
        vehicle_type: selectedVehicle,
        price,
      });

      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    }

    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    };
  }, [selectedVehicle, formData]);

  // Disable body scroll when modal is open
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = isVehicleModalOpen ? "hidden" : "unset";

      // Cleanup function to re-enable scrolling when component unmounts
      return () => {
        document.body.style.overflow = "unset";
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
          vehicleTypes={vehicleTypes}
          isLoading={vehicleTypesLoading}
          error={vehicleTypesError}
        />
      )}
      {isBookingSuccess && (
        <BookingSuccessModal handleClosePopupAction={handleCloseModal} />
      )}
    </>
  );
};
