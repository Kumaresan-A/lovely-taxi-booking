import React from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ISharedModalProps {
  /**
   * Title of the modal
   */
  title: string;
  /**
   * Whether the modal is open
   */
  open: boolean;
  /**
   * Callback when modal open state changes
   */
  onOpenChange: (open: boolean) => void;
  /**
   * The main content of the modal
   */
  children: React.ReactNode;
  /**
   * Footer component containing actions (buttons, etc.)
   */
  footer: React.ReactNode;
  /**
   * Optional class name for the dialog content
   */
  className?: string;
  /**
   * Optional flag to disable closing when clicking outside or pressing escape
   */
  preventClose?: boolean;
}

/**
 * SharedModal - A reusable modal component with standardized layout
 *
 * Features:
 * - Fixed header with title
 * - Scrollable content area
 * - Fixed footer for actions
 * - Consistent styling and spacing
 *
 * @example
 * ```tsx
 * <SharedModal
 *   title="Add User"
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 *   footer={
 *     <div className="flex justify-end space-x-2">
 *       <Button onClick={onCancel}>Cancel</Button>
 *       <Button onClick={onSave}>Save</Button>
 *     </div>
 *   }
 * >
 *   <div>Modal content here</div>
 * </SharedModal>
 * ```
 */
export const SharedModal: React.FC<ISharedModalProps> = ({
  title,
  open,
  onOpenChange,
  children,
  footer,
  className = "sm:max-w-[425px]",
  preventClose = false,
}) => {
  const handleOpenChange = (isOpen: boolean) => {
    if (preventClose && !isOpen) {
      return;
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className={`h-[90vh] p-0 flex flex-col ${className}`}>
        {/* Header */}
        <div className="bg-white px-4 pt-4 pb-3 border-b">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 py-4">{children}</div>
        </div>

        {/* Footer */}
        <div className="bg-white border-t px-4 py-4">{footer}</div>
      </DialogContent>
    </Dialog>
  );
};
