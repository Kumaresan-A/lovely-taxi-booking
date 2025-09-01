"use client";

import { BookingOperation } from "@/components/Operations/BookingOperation";
import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { IBookingListTypes } from "@/src/types/web/bookingPage.types";
import { useState } from "react";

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
  const [isLoading] = useState(false);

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
          <BookingOperation />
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
