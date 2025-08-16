"use client";

import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import {
  createBooking,
  updateBooking,
} from "@/lib/web/services/bookingService";
import { IBookingListTypes } from "@/src/types/web/bookingPage.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  CREATE_BOOKING_SCHEMA,
  getCreateBookingFormInitialValue,
} from "../../../lib/web/Validations/dashboard/createBooking.validations";
import BookingForm from "./BookingForm";

interface IBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  booking?: IBookingListTypes;
  mode: "create" | "edit" | "view";
}

const BookingModal = ({
  isOpen,
  onClose,
  onSuccess,
  booking,
  mode,
}: IBookingModalProps) => {
  const form = useForm<any>({
    resolver: zodResolver(CREATE_BOOKING_SCHEMA),
    defaultValues: booking
      ? {
          ...booking,
          booking_date: booking.booking_time.split("T")[0],
          booking_time_only: booking.booking_time.split("T")[1].substring(0, 5),
          pickup_location: booking.pickup_location || { lat: 0, lng: 0 },
          dropoff_location: booking.dropoff_location || {
            lat: 0,
            lng: 0,
          },
        }
      : getCreateBookingFormInitialValue(),
  });

  const [isLoading, setIsLoading] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(false);

  const handleFormSubmit = async (formData: any) => {
    setIsLoading(true);

    try {
      if (mode === "create") {
        await createBooking(formData);
        toast.success("Booking created successfully");
      } else if (mode === "edit" && booking?.id) {
        await updateBooking(formData, booking.id);
        toast.success("Booking updated successfully");
      }
      onSuccess();
      onClose();
      setResetTrigger((prev) => !prev); // Reset form after successful submission
    } catch (error: any) {
      console.log("form submit error", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form when resetTrigger changes
  useEffect(() => {
    if (resetTrigger) {
      form.reset(getCreateBookingFormInitialValue());
    }
  }, [resetTrigger, form]);

  const modalTitle = {
    create: "Create New Booking",
    edit: "Edit Booking",
    view: "Booking Details",
  }[mode];

  return (
    <Modal open={isOpen} onOpenChange={onClose}>
      <ModalContent className="max-w-2xl w-[95vw] max-h-[90vh] overflow-y-auto">
        <ModalHeader>
          <ModalTitle>{modalTitle}</ModalTitle>
        </ModalHeader>

        <div className="py-4">
          <BookingForm
            form={form}
            isLoading={isLoading}
            handleFormSubmit={handleFormSubmit}
            mode={mode}
          />
        </div>

        <ModalFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          {mode !== "view" && (
            <Button type="submit" form="booking-form" disabled={isLoading}>
              {isLoading
                ? "Processing..."
                : mode === "create"
                  ? "Create"
                  : "Update"}
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default BookingModal;
