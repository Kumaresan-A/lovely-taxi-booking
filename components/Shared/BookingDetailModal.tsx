"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Eye, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { SharedModal } from "@/components/Shared/Modal/SharedModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import useAddBooking from "@/components/Operations/Dashboard/addBookingOperation";
import useEditBooking from "@/components/Operations/Dashboard/editBookingOperation";
import { TRIP_TYPES } from "@/lib/web/constants/booking.constants";
import {
  UNIFIED_BOOKING_SCHEMA,
  getUnifiedBookingFormInitialValue,
} from "@/lib/web/Validations/dashboard/unifiedBooking.validation";
import { convertApiBookingToFormData } from "@/lib/web/Validations/editBookingForm.validation";
import { IBookingListTypes } from "@/src/types/web/bookingPage.types";

interface IBookingDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  booking?: IBookingListTypes;
  mode: "view" | "edit" | "add";
}

const BookingDetailModal = ({
  isOpen,
  onClose,
  onSuccess,
  booking,
  mode,
}: IBookingDetailModalProps) => {
  const [currentMode, setCurrentMode] = useState<"view" | "edit" | "add">(mode);

  const {
    isLoading: editLoading,
    error: editError,
    isSuccess: editSuccess,
    addEditBooking,
    resetState: resetEditState,
  } = useEditBooking();
  const {
    isLoading: addLoading,
    error: addError,
    isSuccess: addSuccess,
    addBooking,
    resetState: resetAddState,
  } = useAddBooking();

  const isLoading = editLoading || addLoading;
  const error = editError || addError;
  const isSuccess = editSuccess || addSuccess;

  const form = useForm<any>({
    resolver: zodResolver(UNIFIED_BOOKING_SCHEMA),
    defaultValues:
      currentMode === "add"
        ? getUnifiedBookingFormInitialValue()
        : convertApiBookingToFormData(booking),
  });

  // Update form when booking changes or mode changes
  useEffect(() => {
    if (currentMode === "add") {
      form.reset(getUnifiedBookingFormInitialValue());
    } else if (booking) {
      form.reset(convertApiBookingToFormData(booking));
    }
  }, [booking, currentMode, form]);

  // Handle mode change
  useEffect(() => {
    setCurrentMode(mode);
  }, [mode]);

  // Handle success
  useEffect(() => {
    if (isSuccess) {
      onSuccess();
      onClose();
      resetEditState();
      resetAddState();
    }
  }, [isSuccess, onSuccess, onClose, resetEditState, resetAddState]);

  const handleSubmit = async (data: any) => {
    if (currentMode === "edit") {
      await addEditBooking(booking?.id || 0, data);
    } else if (currentMode === "add") {
      await addBooking(data);
    }
  };

  const handleModeToggle = () => {
    if (currentMode === "view") {
      setCurrentMode("edit");
    } else {
      setCurrentMode("view");
      if (booking) {
        form.reset(convertApiBookingToFormData(booking));
      }
    }
  };

  const handleClose = () => {
    if (currentMode === "edit") {
      setCurrentMode("view");
      if (booking) {
        form.reset(convertApiBookingToFormData(booking));
      }
    } else if (currentMode === "add") {
      form.reset(getUnifiedBookingFormInitialValue());
    }
    onClose();
    resetEditState();
    resetAddState();
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      assigned: "bg-blue-100 text-blue-800",
      in_progress: "bg-orange-100 text-orange-800",
      completed: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
      rejected: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getTripTypeLabel = (tripType: string) => {
    const tripTypeMap: Record<string, string> = {
      one_way: "One Way",
      round_trip: "Round Trip",
      local: "Local",
    };
    return tripTypeMap[tripType] || tripType;
  };

  const formatDateTime = (dateTime: string) => {
    if (!dateTime) return "Not specified";
    return new Date(dateTime).toLocaleString();
  };

  const formatDate = (date: string) => {
    if (!date) return "Not specified";
    return new Date(date).toLocaleDateString();
  };

  const formatTime = (time: string) => {
    if (!time) return "Not specified";
    return time;
  };

  // Helper function to safely display error messages
  const getErrorMessage = (error: any) => {
    return error?.message ? String(error.message) : "Invalid input";
  };

  const getModalTitle = () => {
    switch (currentMode) {
      case "view":
        return "Booking Details";
      case "edit":
        return "Edit Booking";
      case "add":
        return "Add New Booking";
      default:
        return "Booking";
    }
  };

  const getActionButtonText = () => {
    switch (currentMode) {
      case "view":
        return (
          <>
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </>
        );
      case "edit":
        return (
          <>
            <Eye className="h-4 w-4 mr-2" />
            View
          </>
        );
      case "add":
        return null; // No toggle button for add mode
      default:
        return null;
    }
  };

  return (
    <SharedModal
      title={getModalTitle()}
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
      className="max-w-4xl w-[95vw]"
      footer={
        currentMode === "edit" || currentMode === "add" ? (
          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="destructive"
              onClick={() => handleClose()}
              disabled={isLoading}
            >
              Close
            </Button>
            <Button
              type="button"
              disabled={isLoading}
              className="min-w-[100px]"
              onClick={form.handleSubmit(handleSubmit)}
            >
              {isLoading ? (
                "Saving..."
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  {currentMode === "add" ? "Create Booking" : "Save Changes"}
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-end mb-4">
            {getActionButtonText() && (
              <Button onClick={handleModeToggle} disabled={isLoading}>
                {getActionButtonText()}
              </Button>
            )}
          </div>
        )
      }
    >
      <div className="py-4">
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm font-medium mb-2">
              Please fix the following errors:
            </p>
            <ul className="text-red-600 text-sm space-y-1">
              {Object.keys(form.formState.errors).map((fieldName) => {
                const fieldError = form.formState.errors[fieldName];
                if (fieldError) {
                  const fieldLabels: Record<string, string> = {
                    customerName: "Customer Name",
                    customerPhone: "Customer Phone",
                    pickupAddress: "Pickup Address",
                    dropoffAddress: "Dropoff Address",
                    pickupLocation: "Pickup Location",
                    dropoffLocation: "Dropoff Location",
                    pickupDateTime: "Pickup Date & Time",
                    returnDateTime: "Return Date & Time",
                    localHours: "Local Hours",
                    fareAmount: "Fare Amount",
                    price: "Price",
                    distance: "Distance",
                    tripType: "Trip Type",
                    status: "Status",
                    vehicleType: "Vehicle Type",
                    notes: "Notes",
                  };

                  const label = fieldLabels[fieldName] || fieldName;
                  const message = getErrorMessage(fieldError);

                  return (
                    <li key={fieldName} className="flex items-start">
                      <span className="text-red-500 mr-1">•</span>
                      <span>
                        <strong>{label}:</strong> {message}
                      </span>
                    </li>
                  );
                }
                return null;
              })}
            </ul>
          </div>
        )}

        <form className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerName">Customer Name</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.customer_name}
                  </p>
                ) : (
                  <Input
                    {...form.register("customerName")}
                    placeholder="Customer name"
                  />
                )}
                {form.formState.errors.customerName && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.customerName)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="customerPhone">Customer Phone</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.customer_phone}
                  </p>
                ) : (
                  <Input
                    {...form.register("customerPhone")}
                    placeholder="Customer phone"
                  />
                )}
                {form.formState.errors.customerPhone && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.customerPhone)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="tripType">Trip Type</Label>
                {currentMode === "view" ? (
                  <Badge variant="secondary">
                    {getTripTypeLabel(booking?.trip_type || "")}
                  </Badge>
                ) : (
                  <Select
                    value={form.watch("tripType")}
                    onValueChange={(value) => form.setValue("tripType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select trip type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(TRIP_TYPES).map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {form.formState.errors.tripType && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.tripType)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                {currentMode === "view" ? (
                  <Badge className={getStatusColor(booking?.status || "")}>
                    {booking?.status?.replace("_", " ").toUpperCase()}
                  </Badge>
                ) : (
                  <Select
                    value={form.watch("status")}
                    onValueChange={(value) => form.setValue("status", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="assigned">Assigned</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                {form.formState.errors.status && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.status)}
                  </p>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Location Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">
              Location Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupAddress">Pickup Address</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.pickup_address}
                  </p>
                ) : (
                  <Input
                    {...form.register("pickupAddress")}
                    placeholder="Pickup address"
                  />
                )}
                {form.formState.errors.pickupAddress && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.pickupAddress)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="dropoffAddress">Dropoff Address</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.dropoff_address}
                  </p>
                ) : (
                  <Input
                    {...form.register("dropoffAddress")}
                    placeholder="Dropoff address"
                  />
                )}
                {form.formState.errors.dropoffAddress && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.dropoffAddress)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="pickupLocation">Pickup Coordinates</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.pickup_location
                      ? `Lat: ${booking.pickup_location.lat}, Lng: ${booking.pickup_location.lng}`
                      : "Not specified"}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="string"
                      step="any"
                      placeholder="Latitude"
                      {...form.register("pickupLocation.lat")}
                      defaultValue=""
                    />
                    <Input
                      type="string"
                      step="any"
                      placeholder="Longitude"
                      {...form.register("pickupLocation.lng")}
                      defaultValue=""
                    />
                  </div>
                )}
                {form.formState.errors.pickupLocation && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.pickupLocation)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="dropoffLocation">Dropoff Coordinates</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.dropoff_location
                      ? `Lat: ${booking.dropoff_location.lat}, Lng: ${booking.dropoff_location.lng}`
                      : "Not specified"}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="number"
                      step="any"
                      placeholder="Latitude"
                      {...form.register("dropoffLocation.lat")}
                      defaultValue=""
                    />
                    <Input
                      type="number"
                      step="any"
                      placeholder="Longitude"
                      {...form.register("dropoffLocation.lng")}
                      defaultValue=""
                    />
                  </div>
                )}
                {form.formState.errors.dropoffLocation && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.dropoffLocation)}
                  </p>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Date and Time Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">
              Date and Time Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupDateTime">Pickup Date & Time</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {formatDateTime(booking?.pickup_datetime || "")}
                  </p>
                ) : (
                  <Input
                    type="datetime-local"
                    {...form.register("pickupDateTime")}
                  />
                )}
                {form.formState.errors.pickupDateTime && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.pickupDateTime)}
                  </p>
                )}
              </div>

              {form.watch("tripType") === "round_trip" && (
                <div className="space-y-2">
                  <Label htmlFor="returnDateTime">Return Date & Time</Label>
                  {currentMode === "view" ? (
                    <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                      {formatDateTime(booking?.return_datetime || "")}
                    </p>
                  ) : (
                    <Input
                      type="datetime-local"
                      {...form.register("returnDateTime")}
                    />
                  )}
                  {form.formState.errors.returnDateTime && (
                    <p className="text-sm text-red-600">
                      {getErrorMessage(form.formState.errors.returnDateTime)}
                    </p>
                  )}
                </div>
              )}

              {form.watch("tripType") === "local" && (
                <div className="space-y-2">
                  <Label htmlFor="localHours">Local Hours</Label>
                  {currentMode === "view" ? (
                    <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                      {booking?.local_hours || "Not specified"}
                    </p>
                  ) : (
                    <Input
                      type="number"
                      min="1"
                      max="24"
                      {...form.register("localHours")}
                      placeholder="Hours (1-24)"
                    />
                  )}
                  {form.formState.errors.localHours && (
                    <p className="text-sm text-red-600">
                      {getErrorMessage(form.formState.errors.localHours)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Additional Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">
              Additional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleType">Vehicle Type</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.vehicle_type || "Not specified"}
                  </p>
                ) : (
                  <Input
                    {...form.register("vehicleType")}
                    placeholder="Vehicle type"
                  />
                )}
                {form.formState.errors.vehicleType && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.vehicleType)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="fareAmount">Fare Amount</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.fare_amount || booking?.price || "Not specified"}
                  </p>
                ) : (
                  <Input
                    type="number"
                    step="0.01"
                    {...form.register("fareAmount")}
                    placeholder="Fare amount"
                  />
                )}
                {form.formState.errors.fareAmount && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.fareAmount)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="distance">Distance</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border">
                    {booking?.distance || "Not specified"}
                  </p>
                ) : (
                  <Input
                    type="number"
                    step="0.01"
                    {...form.register("distance")}
                    placeholder="Distance"
                  />
                )}
                {form.formState.errors.distance && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.distance)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                {currentMode === "view" ? (
                  <p className="text-sm text-gray-700 p-2 bg-gray-50 rounded border min-h-[40px]">
                    {booking?.notes || "No notes"}
                  </p>
                ) : (
                  <Textarea
                    {...form.register("notes")}
                    placeholder="Additional notes"
                    rows={3}
                  />
                )}
                {form.formState.errors.notes && (
                  <p className="text-sm text-red-600">
                    {getErrorMessage(form.formState.errors.notes)}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Note: Save/Cancel buttons are in the modal footer */}
        </form>
      </div>
    </SharedModal>
  );
};

export default BookingDetailModal;
