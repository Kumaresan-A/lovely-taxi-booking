import { Loader2, MoreHorizontal, User } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { IBookingListTypes } from "@/src/types/web/bookingPage.types";
import { BOOKING_STATUS } from "../../../lib/web/constants/booking.constants";

// Status color mappings
const statusColors: Record<string, string> = {
  [BOOKING_STATUS.PENDING]: "bg-yellow-100 text-yellow-800",
  [BOOKING_STATUS.ASSIGNED]: "bg-blue-100 text-blue-800",
  [BOOKING_STATUS.IN_PROGRESS]: "bg-purple-100 text-purple-800",
  [BOOKING_STATUS.COMPLETED]: "bg-green-100 text-green-800",
  [BOOKING_STATUS.CANCELLED]: "bg-red-100 text-red-800",
  [BOOKING_STATUS.REJECTED]: "bg-red-100 text-red-800",
};

// Status labels
const statusLabels: Record<string, string> = {
  [BOOKING_STATUS.PENDING]: "Pending",
  [BOOKING_STATUS.ASSIGNED]: "Assigned",
  [BOOKING_STATUS.IN_PROGRESS]: "In Progress",
  [BOOKING_STATUS.COMPLETED]: "Completed",
  [BOOKING_STATUS.CANCELLED]: "Cancelled",
  [BOOKING_STATUS.REJECTED]: "Rejected",
};

interface StatusUpdateDropdownProps {
  booking: IBookingListTypes;
  onStatusUpdate: (
    bookingId: number,
    newStatus:
      | "pending"
      | "assigned"
      | "in_progress"
      | "completed"
      | "cancelled"
      | "rejected",
  ) => Promise<void>;
  onAssignDriver?: (booking: IBookingListTypes) => void;
  disabled?: boolean;
}

const StatusUpdateDropdown: React.FC<StatusUpdateDropdownProps> = ({
  booking,
  onStatusUpdate,
  onAssignDriver,
  disabled = false,
}) => {
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleStatusUpdate = async (
    newStatus: (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS],
  ) => {
    if (booking.status === newStatus) {
      return; // No change needed
    }

    setIsUpdating(newStatus);

    try {
      await onStatusUpdate(booking.id, newStatus);
      toast.success(`Booking status updated to ${statusLabels[newStatus]}`);
    } catch (err: any) {
      toast.error(err.message || "Failed to update status");
    } finally {
      setIsUpdating(null);
    }
  };

  const handleAssignDriver = () => {
    if (onAssignDriver) {
      onAssignDriver(booking);
    }
  };

  // Get available status transitions based on current status
  const getAvailableStatuses = () => {
    const currentStatus = booking.status;
    const statuses: (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS][] =
      Object.values(BOOKING_STATUS);

    // Filter out current status and apply business logic
    return statuses.filter((status) => {
      if (status === currentStatus) return false;

      // Business rules for status transitions
      switch (currentStatus) {
        case BOOKING_STATUS.PENDING:
          return (
            status === BOOKING_STATUS.ASSIGNED ||
            status === BOOKING_STATUS.CANCELLED ||
            status === BOOKING_STATUS.REJECTED
          );
        case BOOKING_STATUS.ASSIGNED:
          return (
            status === BOOKING_STATUS.IN_PROGRESS ||
            status === BOOKING_STATUS.CANCELLED
          );
        case BOOKING_STATUS.IN_PROGRESS:
          return (
            status === BOOKING_STATUS.COMPLETED ||
            status === BOOKING_STATUS.CANCELLED
          );
        case BOOKING_STATUS.COMPLETED:
        case BOOKING_STATUS.CANCELLED:
        case BOOKING_STATUS.REJECTED:
          return false; // Terminal states
        default:
          return true;
      }
    });
  };

  // Check if assign driver option should be shown
  const shouldShowAssignDriver = () => {
    return (
      booking.status === BOOKING_STATUS.PENDING &&
      !booking.driver_id &&
      onAssignDriver
    );
  };

  const availableStatuses = getAvailableStatuses();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-8 w-8 p-0"
          disabled={disabled || availableStatuses.length === 0}
        >
          <span className="sr-only">Update status</span>
          {isUpdating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <MoreHorizontal className="h-4 w-4" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-3 py-2 border-b">
          <div className="text-sm font-medium text-gray-900 mb-1">
            Booking Status
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                statusColors[booking.status?.toLowerCase()] ||
                "bg-gray-100 text-gray-800"
              }`}
            >
              {booking.status}
            </span>
            <span className="text-xs text-gray-500">Current</span>
          </div>
        </div>

        {shouldShowAssignDriver() && (
          <>
            <DropdownMenuItem
              onClick={handleAssignDriver}
              className="flex items-center gap-2 py-3"
            >
              <User className="h-4 w-4 text-blue-600" />
              <div>
                <div className="font-medium">Assign Driver</div>
                <div className="text-xs text-gray-500">
                  No driver assigned yet
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}

        {availableStatuses.length === 0 && !shouldShowAssignDriver() ? (
          <div className="px-3 py-4 text-sm text-gray-500 text-center">
            No actions available
          </div>
        ) : (
          <>
            {shouldShowAssignDriver() && availableStatuses.length > 0 && (
              <div className="px-3 py-2 text-xs text-gray-500 border-b">
                Status Changes
              </div>
            )}
            {availableStatuses.map((status) => (
              <DropdownMenuItem
                key={status}
                onClick={() => handleStatusUpdate(status)}
                disabled={isUpdating === status}
                className="flex items-center justify-between py-2"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${statusColors[status]}`}
                  />
                  <div>
                    <div className="font-medium text-sm">
                      {statusLabels[status]}
                    </div>
                    <div className="text-xs text-gray-500">
                      Change status to this
                    </div>
                  </div>
                </div>
                {isUpdating === status && (
                  <Loader2 className="h-3 w-3 animate-spin" />
                )}
              </DropdownMenuItem>
            ))}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default StatusUpdateDropdown;
