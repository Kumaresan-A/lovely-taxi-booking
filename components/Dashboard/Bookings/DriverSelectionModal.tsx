import { Loader2, MapPin, Star, User, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getUsers } from "@/lib/web/services/userService";
import type { IBookingListTypes } from "@/src/types/web/bookingPage.types";
import type { IUserTypes } from "@/src/types/web/user.types";

import { isDriverAvailable } from "../../../lib/web/constants/booking.constants";
import DriverStatusBadge from "../Drivers/DriverStatusBadge";

interface DriverSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDriverSelect: (driver: IUserTypes) => void;
  booking: IBookingListTypes | null;
}

const DriverSelectionModal: React.FC<DriverSelectionModalProps> = ({
  isOpen,
  onClose,
  onDriverSelect,
  booking,
}) => {
  const [drivers, setDrivers] = useState<IUserTypes[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAssigning, setIsAssigning] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchAvailableDrivers();
    }
  }, [isOpen]);

  const fetchAvailableDrivers = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getUsers({
        role: "driver",
        page: 1,
        limit: 50, // Get more drivers for selection
      });

      if (response.data?.success) {
        const allDrivers = response.data.data || [];
        // Filter to show only available drivers, but include others with status
        setDrivers(allDrivers);
      } else {
        throw new Error("Failed to fetch drivers");
      }
    } catch (err: any) {
      setError(err.message || "Failed to load drivers");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDriverSelect = async (driver: IUserTypes) => {
    if (!isDriverAvailable(driver)) {
      toast.error("This driver is not available for assignment");
      return;
    }

    setIsAssigning(driver.id);

    try {
      await onDriverSelect(driver);
      toast.success(`Driver ${driver.name} assigned successfully`);
      onClose();
    } catch (err: any) {
      toast.error(err.message || "Failed to assign driver");
    } finally {
      setIsAssigning(null);
    }
  };

  const availableDrivers = drivers.filter(isDriverAvailable);
  const unavailableDrivers = drivers.filter(
    (driver) => !isDriverAvailable(driver),
  );

  const DriverCard: React.FC<{ driver: IUserTypes; isAvailable: boolean }> = ({
    driver,
    isAvailable,
  }) => (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Profile Image Placeholder */}
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-gray-500" />
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">{driver.name}</h3>
            <p className="text-sm text-gray-500">{driver.email}</p>
            <p className="text-sm text-gray-500">
              {driver.phone || "No phone"}
            </p>
          </div>
        </div>

        <DriverStatusBadge driver={driver} size="sm" />
      </div>

      {/* Rating and Stats */}
      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span>4.5</span> {/* Placeholder rating */}
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>125 trips</span> {/* placeholder trip count */}
        </div>
      </div>

      {/* Action Button */}
      {isAvailable ? (
        <Button
          onClick={() => handleDriverSelect(driver)}
          disabled={isAssigning === driver.id}
          className="w-full"
        >
          {isAssigning === driver.id ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Assigning...
            </>
          ) : (
            "Select Driver"
          )}
        </Button>
      ) : (
        <div className="w-full text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {driver.trip_status === "on_trip"
              ? "On Trip"
              : driver.status !== "active"
                ? "Account Inactive"
                : "Not Available"}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Select Driver for Assignment
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
          <DialogDescription>
            {booking && (
              <div className="text-sm text-gray-600 mt-2">
                <p>
                  <strong>Trip:</strong> {booking.pickup_address} →{" "}
                  {booking.dropoff_address}
                </p>
                <p>
                  <strong>Customer:</strong> {booking.customer_name}
                </p>
              </div>
            )}
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2">Loading drivers...</span>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-500 mb-4">{error}</p>
            <Button onClick={fetchAvailableDrivers} variant="outline">
              Try Again
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Available Drivers */}
            {availableDrivers.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3 text-green-700">
                  Available Drivers ({availableDrivers.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableDrivers.map((driver) => (
                    <DriverCard
                      key={driver.id}
                      driver={driver}
                      isAvailable={true}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Unavailable Drivers */}
            {unavailableDrivers.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-500">
                  Unavailable Drivers ({unavailableDrivers.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {unavailableDrivers.map((driver) => (
                    <DriverCard
                      key={driver.id}
                      driver={driver}
                      isAvailable={false}
                    />
                  ))}
                </div>
              </div>
            )}

            {drivers.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <User className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No drivers found</p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DriverSelectionModal;
