import { FEATURE_FLAGS } from "@/config/featureFlag.constant";
import { z } from "zod";
import { ITripTypeEnum } from "../../../src/types/web/bookingPage.types";
import { TRIP_TYPES } from "../constants/booking.constants";

const locationSchema = z.object({
  lat: z.number({
    required_error: "Latitude is required",
    invalid_type_error: "Latitude must be a number",
  }),
  lng: z.number({
    required_error: "Longitude is required",
    invalid_type_error: "Longitude must be a number",
  }),
});

// Base schema for common fields
const baseBookingSchema = z.object({
  id: z.number().optional(),
  customerId: z.number().int().positive().optional(),
  driverId: z.number().int().positive().optional().nullable(),
  tripType: z.enum(
    [TRIP_TYPES.one_way.id, TRIP_TYPES.round_trip.id, TRIP_TYPES.local.id],
    {
      required_error: "Please select a trip type",
    }
  ),
  customerName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  customerPhone: z
    .string()
    .min(10, {
      message: "Please enter a valid 10-digit mobile number.",
    })
    .max(15, {
      message: "Mobile number is too long.",
    }),
  pickupLocation: FEATURE_FLAGS.ENABLE_PLACE_AUTOCOMPLETE
    ? locationSchema.refine(
        (loc) =>
          !isNaN(loc.lat) && !isNaN(loc.lng) && loc.lat !== 0 && loc.lng !== 0,
        {
          message: "Please select a valid pickup address from the suggestions.",
        }
      )
    : locationSchema,
  pickupAddress: z.string().min(2, {
    message: "Pickup address must be at least 2 characters.",
  }),
  dropoffLocation: FEATURE_FLAGS.ENABLE_PLACE_AUTOCOMPLETE
    ? locationSchema.refine(
        (loc) =>
          !isNaN(loc.lat) && !isNaN(loc.lng) && loc.lat !== 0 && loc.lng !== 0,
        {
          message:
            "Please select a valid dropoff address from the suggestions.",
        }
      )
    : locationSchema,
  dropoffAddress: z.string().min(2, {
    message: "Dropoff address must be at least 2 characters.",
  }),
  pickupDateTime: z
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
  status: z
    .enum([
      "pending",
      "assigned",
      "in_progress",
      "completed",
      "cancelled",
      "rejected",
    ])
    .default("pending"),
  vehicleType: z.string().optional(),
  distance: z.number().positive().optional(),
  fareAmount: z.number().positive().optional(),
  notes: z.string().optional(),
});

// Conditional validation based on trip type
export const FORM_SCHEMA = baseBookingSchema
  .extend({
    returnDateTime: z.string().optional(),
    localHours: z.number().min(1).max(24).optional(),
  })
  .refine(
    (data) => {
      // For round trip, return datetime is required
      if (data.tripType === "round_trip") {
        return data.returnDateTime;
      }
      return true;
    },
    {
      message: "Return datetime is required for round trips",
      path: ["returnDateTime"],
    }
  )
  .refine(
    (data) => {
      // For local trip, hours are required
      if (data.tripType === "local") {
        return data.localHours && data.localHours >= 1 && data.localHours <= 24;
      }
      return true;
    },
    {
      message: "Hours are required for local trips (1-24 hours)",
      path: ["localHours"],
    }
  )
  .refine(
    (data) => {
      // For round trip, return datetime must be after pickup datetime
      if (
        data.tripType === "round_trip" &&
        data.returnDateTime &&
        data.pickupDateTime
      ) {
        const pickupDate = new Date(data.pickupDateTime);
        const returnDate = new Date(data.returnDateTime);
        return returnDate > pickupDate;
      }
      return true;
    },
    {
      message: "Return datetime must be after pickup datetime",
      path: ["returnDateTime"],
    }
  );

export const getFormInitialValue = () => {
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
    customerId: undefined,
    driverId: undefined,
    tripType: TRIP_TYPES.one_way.id as ITripTypeEnum,
    customerName: "",
    customerPhone: "",
    pickupLocation: { lat: 0, lng: 0 },
    pickupAddress: "",
    dropoffLocation: { lat: 0, lng: 0 },
    dropoffAddress: "",
    pickupDateTime:
      currentDate && currentTime ? `${currentDate}T${currentTime}` : "",
    returnDateTime: "",
    localHours: undefined,
    distance: undefined,
    status: "pending" as
      | "pending"
      | "assigned"
      | "in_progress"
      | "completed"
      | "cancelled"
      | "rejected",
    vehicleType: "",
    fareAmount: undefined,
    notes: "",
  };
};
