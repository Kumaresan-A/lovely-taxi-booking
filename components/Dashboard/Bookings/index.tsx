"use client";

import { format } from "date-fns";
import {
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Trash,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteBooking } from "@/lib/web/services/bookingService";
import type { IBookingListTypes } from "@/src/types/web/bookingPage.types";
import type { IPaginationResponse } from "@/src/types/web/user.types";

import {
  BOOKING_STATUS,
  TRIP_TYPES,
} from "../../../lib/web/constants/booking.constants";
import BookingDetailModal from "../../Shared/BookingDetailModal";
import ErrorModal from "../../Shared/ErrorModal";

import { DeleteBookingConfirmation } from "./DeleteBookingConfirmation";

interface IBookingsComponentProps {
  bookings: IBookingListTypes[];
  isLoading: boolean;
  error: string | null;
  pagination: IPaginationResponse;
  onRefresh: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

const statusColors: Record<string, string> = {
  [BOOKING_STATUS.PENDING]: "bg-yellow-100 text-yellow-800",
  [BOOKING_STATUS.ASSIGNED]: "bg-blue-100 text-blue-800",
  [BOOKING_STATUS.IN_PROGRESS]: "bg-purple-100 text-purple-800",
  [BOOKING_STATUS.COMPLETED]: "bg-green-100 text-green-800",
  [BOOKING_STATUS.CANCELLED]: "bg-red-100 text-red-800",
};

const BookingsComponent: React.FC<IBookingsComponentProps> = ({
  bookings,
  isLoading,
  error: initialError,
  pagination,
  onRefresh,
  onPageChange,
  onLimitChange,
}) => {
  const [selectedBooking, setSelectedBooking] = useState<
    IBookingListTypes | undefined
  >();
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: "view" | "edit" | "add";
  }>({
    isOpen: false,
    mode: "view",
  });

  const [apiError, setApiError] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    isOpen: boolean;
    bookingId: number | null;
  }>({
    isOpen: false,
    bookingId: null,
  });

  const handleAddClick = () => {
    setSelectedBooking(undefined);
    setModalState({ isOpen: true, mode: "add" });
  };

  const handleViewClick = (booking: IBookingListTypes) => {
    setSelectedBooking(booking);
    setModalState({ isOpen: true, mode: "view" });
  };

  const handleEditClick = (booking: IBookingListTypes) => {
    setSelectedBooking(booking);
    setModalState({ isOpen: true, mode: "edit" });
  };

  const handleDeleteClick = (id: number) => {
    setDeleteConfirmation({
      isOpen: true,
      bookingId: id,
    });
  };

  const handleDelete = async () => {
    const id = deleteConfirmation.bookingId;
    if (!id) return;

    setIsDeleting(id);
    try {
      await deleteBooking(id.toString());
      toast.success("Booking deleted successfully");
      onRefresh();
      setDeleteConfirmation({ isOpen: false, bookingId: null });
    } catch (error) {
      console.error("Error deleting booking:", error);
      setApiError({
        title: "Error",
        message: "Failed to delete booking",
      });
    } finally {
      setIsDeleting(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin">
          <RefreshCw className="h-8 w-8 text-gray-400" />
        </div>
      </div>
    );
  }

  if (initialError) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-500 mb-4">{initialError}</p>
          <Button onClick={onRefresh} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Bookings</h2>
        <div className="flex gap-2">
          <Button onClick={handleAddClick} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Booking
          </Button>
          <Button onClick={onRefresh} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      <Table
        data={bookings}
        columns={[
          {
            key: "id",
            header: "ID",
            className: "font-medium",
          },
          {
            key: "customer_name",
            header: "Customer Name",
            className: "font-medium",
          },
          {
            key: "customer_phone",
            header: "Phone",
          },
          {
            key: "booking_time",
            header: "Booking Time",
            render: (booking: IBookingListTypes) => (
              <span>{format(new Date(booking.pickup_datetime), "PPp")}</span>
            ),
          },
          {
            key: "pickup_address",
            header: "Pickup",
            render: (booking: IBookingListTypes) => (
              <span className="truncate max-w-[200px] block">
                {booking.pickup_address}
              </span>
            ),
          },
          {
            key: "dropoff_address",
            header: "Dropoff",
            render: (booking: IBookingListTypes) => (
              <span className="truncate max-w-[200px] block">
                {booking.dropoff_address}
              </span>
            ),
          },
          {
            key: "trip_type",
            header: "Trip Type",
            render: (booking: IBookingListTypes) => (
              <span
                className="truncate max-w-[200px] block cursor-default"
                title={
                  booking.trip_type === TRIP_TYPES.one_way.id
                    ? "One Way"
                    : booking.trip_type === TRIP_TYPES.round_trip.id
                      ? "Round Trip"
                      : "Local"
                }
              >
                {booking.trip_type === TRIP_TYPES.one_way.id
                  ? "🚗"
                  : booking.trip_type === TRIP_TYPES.round_trip.id
                    ? "🔄"
                    : "🏠"}
              </span>
            ),
          },
          {
            key: "status",
            header: "Status",
            render: (booking: IBookingListTypes) => (
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                  statusColors[booking.status?.toLowerCase()] ||
                  "bg-gray-100 text-gray-800"
                }`}
              >
                {booking.status}
              </span>
            ),
          },
          {
            key: "actions",
            header: "",
            className: "text-right",
            render: (booking: IBookingListTypes) => (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleViewClick(booking)}>
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleEditClick(booking)}>
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-red-600"
                    onClick={() => handleDeleteClick(booking.id)}
                  >
                    {isDeleting === booking.id ? (
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Trash className="h-4 w-4 mr-2" />
                    )}
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ),
          },
        ]}
        pagination={{
          ...pagination,
          onPageChange,
          onLimitChange,
        }}
      />

      {modalState.isOpen && (
        <BookingDetailModal
          isOpen={modalState.isOpen}
          onClose={() => {
            setModalState({ isOpen: false, mode: "view" });
            setSelectedBooking(undefined);
          }}
          onSuccess={onRefresh}
          booking={selectedBooking}
          mode={modalState.mode}
        />
      )}

      <DeleteBookingConfirmation
        isOpen={deleteConfirmation.isOpen}
        isDisabled={isDeleting === deleteConfirmation.bookingId}
        onConfirm={handleDelete}
        isDeleting={isDeleting === deleteConfirmation.bookingId}
        deleteConfirmation={deleteConfirmation}
        onCancel={() =>
          setDeleteConfirmation({ isOpen: false, bookingId: null })
        }
      />

      <ErrorModal
        isOpen={!!apiError}
        onClose={() => setApiError(null)}
        title={apiError?.title || "Error"}
        errorMessage={apiError?.message || "An unknown error occurred"}
      />
    </div>
  );
};

export default BookingsComponent;
