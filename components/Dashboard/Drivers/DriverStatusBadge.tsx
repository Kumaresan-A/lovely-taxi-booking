import type { IUserTypes } from "@/src/types/web/user.types";
import React from "react";
import {
  DRIVER_TRIP_STATUS_COLORS,
  DRIVER_TRIP_STATUS_LABELS,
} from "../../../lib/web/constants/booking.constants";

// Account status colors
const accountStatusColors: Record<string, string> = {
  active: "bg-blue-100 text-blue-800",
  inactive: "bg-yellow-100 text-yellow-800",
  suspended: "bg-red-100 text-red-800",
};

interface DriverStatusBadgeProps {
  driver: IUserTypes;
  showAccountStatus?: boolean;
  size?: "sm" | "md";
}

const DriverStatusBadge: React.FC<DriverStatusBadgeProps> = ({
  driver,
  showAccountStatus = false,
  size = "md",
}) => {
  const sizeClasses = {
    sm: "px-1.5 py-0.5 text-xs",
    md: "px-2 py-1 text-xs font-medium",
  };

  const tripStatusColor =
    DRIVER_TRIP_STATUS_COLORS[driver.trip_status] ||
    "bg-gray-100 text-gray-800";
  const tripStatusLabel =
    DRIVER_TRIP_STATUS_LABELS[driver.trip_status] || driver.trip_status;
  const accountStatusColor =
    accountStatusColors[driver.status] || "bg-gray-100 text-gray-800";

  return (
    <div className="flex flex-col gap-1">
      {/* Primary: Trip Status */}
      <span
        className={`inline-flex items-center rounded-full capitalize ${sizeClasses[size]} ${tripStatusColor}`}
      >
        {tripStatusLabel}
      </span>

      {/* Secondary: Account Status (if enabled) */}
      {showAccountStatus && (
        <span
          className={`inline-flex items-center rounded-full capitalize ${sizeClasses.sm} ${accountStatusColor}`}
          title={`Account: ${driver.status}`}
        >
          {driver.status}
        </span>
      )}
    </div>
  );
};

export default DriverStatusBadge;
