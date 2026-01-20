import { RefreshCw, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "../../ui/modal";

export const DeleteBookingConfirmation = ({
  isOpen,
  onConfirm,
  isDeleting,
  deleteConfirmation,
  isDisabled,
  onCancel,
}: {
  isOpen: boolean;
  onConfirm: () => void;
  isDeleting: boolean;
  deleteConfirmation: {
    isOpen: boolean;
    bookingId: number | null;
  };
  isDisabled: boolean;
  onCancel: () => void;
}) => {
  return (
    <Modal open={isOpen} onOpenChange={onCancel}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Delete Booking</ModalTitle>
        </ModalHeader>
        <div className="p-6">
          <p>
            Are you sure you want to delete this booking? This action cannot be
            undone.
          </p>
        </div>
        <ModalFooter>
          <Button variant="outline" disabled={isDisabled} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isDisabled}
          >
            {isDisabled ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash className="h-4 w-4 mr-2" />
                Delete
              </>
            )}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
