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
};
