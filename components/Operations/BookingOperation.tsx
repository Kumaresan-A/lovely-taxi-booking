"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { toast } from "sonner";

import OtpModal from "@/components/Shared/OtpModal";

import { bookingService } from "../../lib/web/services/bookingService";
import { otpServices } from "../../lib/web/services/otpServices";
import { getFormInitialValue } from "../../lib/web/Validations/bookingForm.validation";
import { whatsappService } from "../../lib/web/WhatsAppServices";
import type {
  IBookingFormNewProps,
  IBookingRequest,
  IBookingResponse,
} from "../../src/types/web/bookingPage.types";
import BookingFormNew from "../Home1/BookingSection/booking-form-new";
import { BookingSuccessModal } from "../Shared/BookingSuccessModal";
import { VehicleType } from "../Shared/VehicleTypeModal";

import { useVehicleTypesForWidget } from "./Dashboard/vehicleTypesOperation/useVehicleTypesForWidget";

type BookingOperationProps = {
  FormComponent?: ComponentType<IBookingFormNewProps>;
};

export const BookingOperation = ({
  FormComponent = BookingFormNew,
}: BookingOperationProps = {}) => {
  const timeoutId = useRef<NodeJS.Timeout | null>(null);

  const {
    vehicleTypes,
    isLoading: vehicleTypesLoading,
    error: vehicleTypesError,
  } = useVehicleTypesForWidget();

  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<any>(getFormInitialValue());
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [otpOpen, setOtpOpen] = useState(false);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [otpCode, setOtpCode] = useState<string | null>(null);
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);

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

  const onSubmitBooking = useCallback(async (values: IBookingRequest) => {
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
  }, []);

  const handleFormSubmit = (values: IBookingRequest) => {
    setFormData(values);
    setIsVehicleModalOpen(true);
  };

  const handleVehicleSelect = useCallback(
    (vehicleType: string) => {
      if (!vehicleType) return;
      const phone =
        (formData as any)?.customer_phone || (formData as any)?.customerPhone;
      if (!phone) {
        toast.error("Please enter a valid phone number to continue.");
        return;
      }
      setIsVehicleModalOpen(false);
      setSelectedVehicle(vehicleType);
      setOtpOpen(true);
    },
    [formData],
  );

  const handleOtpVerified = useCallback(() => {
    const phone =
      (formData as any)?.customer_phone || (formData as any)?.customerPhone;
    const vehicleType = selectedVehicle;
    if (!vehicleType) return;
    // Send WhatsApp message only after OTP verification
    const price = calculatePrice(vehicleType);
    whatsappService.sendBookingRequest({
      ...formData,
      vehicle_type: vehicleType,
      price,
    });
    onSubmitBooking({ ...formData, vehicleType, customer_phone: phone });
  }, [formData, onSubmitBooking, selectedVehicle]);

  const handleCloseModal = useCallback(() => {
    setIsVehicleModalOpen(false);
    if (isBookingSuccess) {
      setFormData(getFormInitialValue());
    }
    setSelectedVehicle(null);
    setIsBookingSuccess(false);
  }, [isBookingSuccess]);

  useEffect(() => {
    const timeoutCurrent = timeoutId.current;
    return () => {
      if (timeoutCurrent) {
        clearTimeout(timeoutCurrent);
      }
    };
  }, []);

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

  useEffect(() => {
    if (!otpOpen) return;
    const phone =
      (formData as any)?.customer_phone || (formData as any)?.customerPhone;

    (async () => {
      try {
        setIsOtpLoading(true);
        setOtpError(null);
        const res = await otpServices.create(phone);
        setOtpCode(res.data?.data?.code ?? null);
        setExpiresAt(res.data?.data?.expiresAt ?? null);
      } catch (e: any) {
        setOtpError(e?.response?.message || e?.message || "Failed to send OTP");
      } finally {
        setIsOtpLoading(false);
      }
    })();
  }, [formData, otpOpen]);

  return (
    <>
      <FormComponent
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
      <OtpModal
        phone={
          (formData as any)?.customer_phone || (formData as any)?.customerPhone
        }
        otpCode={otpCode}
        isOpen={otpOpen}
        onCloseAction={() => setOtpOpen(false)}
        onVerifiedAction={handleOtpVerified}
        expiresAt={expiresAt}
        isOtpLoading={isOtpLoading}
        otpError={otpError}
      />
    </>
  );
};
