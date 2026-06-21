import type { ITripTypeEnum } from "../../../src/types/web/bookingPage.types";

export const TRIP_TYPES: Record<
  ITripTypeEnum,
  { id: ITripTypeEnum; name: string }
> = {
  one_way: {
    id: "one_way",
    name: "One Way",
  },
  round_trip: {
    id: "round_trip",
    name: "Round Trip",
  },
  local: {
    id: "local",
    name: "Local",
  },
};

export const BOOKING_FORM_TABS = [
  { id: TRIP_TYPES.one_way.id, label: TRIP_TYPES.one_way.name, icon: "🚗" },
  {
    id: TRIP_TYPES.round_trip.id,
    label: TRIP_TYPES.round_trip.name,
    icon: "🔄",
  },
  { id: TRIP_TYPES.local.id, label: TRIP_TYPES.local.name, icon: "🏠" },
];

export const BOOKING_STATUS = {
  PENDING: "pending",
  ASSIGNED: "assigned",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  REJECTED: "rejected",
} as const;

// Driver trip status constants
export const DRIVER_TRIP_STATUS = {
  AVAILABLE: "available",
  ON_TRIP: "on_trip",
  OFF_DUTY: "off_duty",
} as const;

// Driver trip status color mappings
export const DRIVER_TRIP_STATUS_COLORS: Record<string, string> = {
  [DRIVER_TRIP_STATUS.AVAILABLE]: "bg-green-100 text-green-800",
  [DRIVER_TRIP_STATUS.ON_TRIP]: "bg-red-100 text-red-800",
  [DRIVER_TRIP_STATUS.OFF_DUTY]: "bg-gray-100 text-gray-800",
};

// Driver trip status labels
export const DRIVER_TRIP_STATUS_LABELS: Record<string, string> = {
  [DRIVER_TRIP_STATUS.AVAILABLE]: "Available",
  [DRIVER_TRIP_STATUS.ON_TRIP]: "On Trip",
  [DRIVER_TRIP_STATUS.OFF_DUTY]: "Off Duty",
};

// Driver availability check - returns true if driver can be assigned to trips
export const isDriverAvailable = (driver: {
  trip_status: string;
  status: string;
}): boolean => {
  return (
    driver.trip_status === DRIVER_TRIP_STATUS.AVAILABLE &&
    driver.status === "active"
  );
};

// Driver deletion check - returns true if driver can be deleted
export const canDeleteDriver = (driver: {
  trip_status: string;
  status: string;
}): boolean => {
  return (
    driver.trip_status === DRIVER_TRIP_STATUS.AVAILABLE &&
    driver.status === "active"
  );
};
