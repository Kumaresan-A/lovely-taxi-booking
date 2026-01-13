import { z } from "zod";

import { TRIP_TYPES } from "../../constants/booking.constants";

const locationSchema = z.object({
  lat: z
    .number({
      required_error: "Latitude is required",
      invalid_type_error: "Latitude must be a number",
    })
    .optional(),
  lng: z
    .number({
      required_error: "Longitude is required",
      invalid_type_error: "Longitude must be a number",
    })
    .optional(),
});

export const CREATE_BOOKING_SCHEMA = z.object({
  id: z.number().optional(),
  tripType: z.enum(
    [TRIP_TYPES.one_way.id, TRIP_TYPES.round_trip.id, TRIP_TYPES.local.id],
    {
      required_error: "Please select a trip type",
    }
  ),
  customer_name: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  customer_phone: z
    .string()
    .min(10, {
      message: "Please enter a valid 10-digit mobile number.",
    })
    .max(15, {
      message: "Mobile number is too long.",
    }),
  pickup_location: locationSchema.nullable(),
  pickup_address: z.string().min(2, {
    message: "Pickup address must be at least 2 characters.",
  }),
  dropoff_location: locationSchema.nullable(),
  dropoff_address: z.string().min(2, {
    message: "Dropoff address must be at least 2 characters.",
  }),
  pickup_datetime: z
    .string({
      required_error: "Pickup datetime is required.",
    })
    .refine(
      (val) => {
        const date = new Date(val);
        return !isNaN(date.getTime());
      },
      {
        message: "Invalid date/time format",
      }
    )
    .refine(
      (val) => {
        const selectedDate = new Date(val);
        const now = new Date();
        return selectedDate > now;
      },
      {
        message: "Pickup datetime must be in the future",
      }
    ),
  return_datetime: z.string().optional(),
  local_hours: z.number().min(1).max(24).optional().nullable(),
  status: z
    .enum([
      "pending",
      "assigned",
      "in_progress",
      "completed",
      "cancelled",
      "rejected",
    ] as const)
    .optional()
    .default("pending"),
  vehicle_type: z.string().optional(),
  fare_amount: z.number().positive().optional().nullable(),
  price: z.number().positive().optional().nullable(),
  distance: z.number().positive().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export const getCreateBookingFormInitialValue = () => {
  // Get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    if (typeof window === "undefined") return "";
    const now = new Date();
    return now.toISOString().split("T")[0];
  };

  // Get current time + 5 minutes in HH:MM format (24h)
  const getFutureTime = () => {
    if (typeof window === "undefined") return "";
    const now = new Date();
    // Add 5 minutes to current time
    const futureTime = new Date(now.getTime() + 5 * 60000);
    const hours = String(futureTime.getHours()).padStart(2, "0");
    const minutes = String(futureTime.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const currentDate = getCurrentDate();
  const currentTime = getFutureTime(); // This will be 5 minutes in the future

  return {
    id: 0,
    tripType: TRIP_TYPES.one_way.id,
    customer_name: "",
    customer_phone: "",
    pickup_location: { lat: 0, lng: 0 },
    pickup_address: "",
    dropoff_location: { lat: 0, lng: 0 },
    dropoff_address: "",
    pickup_datetime:
      currentDate && currentTime ? `${currentDate}T${currentTime}` : "",
    return_datetime: "",
    local_hours: null,
    status: "pending",
    vehicle_type: "",
    fare_amount: null,
    price: null,
    distance: null,
    notes: "",
  };
};
