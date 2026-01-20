import { z } from "zod";

import { FEATURE_FLAGS } from "@/config/featureFlag.constant";

import type { ITripTypeEnum } from "../../../src/types/web/bookingPage.types";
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
  // Support both approaches: combined datetime and separate date/time
  pickupDateTime: z.string().optional(), // Combined datetime field - validation handled in refine
  bookingDate: z.string().optional(), // Separate date field
  bookingTime: z.string().optional(), // Separate time field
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
  distance: z.number().positive().optional().nullable(),
  fareAmount: z.number().positive().optional().nullable(),
  notes: z.string().optional().nullable(),
});

// Conditional validation based on trip type
export const FORM_SCHEMA = baseBookingSchema
  .extend({
    returnDateTime: z.string().optional(), // Combined datetime field
    returnDate: z.string().optional(), // Separate date field
    returnTime: z.string().optional(), // Separate time field
    localHours: z.number().min(1).max(24).optional(),
  })
  .refine(
    (data) => {
      // Validate that either combined datetime or separate date/time is provided for pickup
      const hasPickupDateTime =
        data.pickupDateTime && data.pickupDateTime.trim() !== "";
      const hasPickupDateAndTime =
        data.bookingDate &&
        data.bookingTime &&
        data.bookingDate.trim() !== "" &&
        data.bookingTime.trim() !== "";

      return hasPickupDateTime || hasPickupDateAndTime;
    },
    {
      message: "Pickup date and time are required",
      path: ["pickupDateTime"],
    }
  )
  .refine(
    (data) => {
      // Validate pickup datetime is in the future
      if (data.pickupDateTime) {
        const pickupDate = new Date(data.pickupDateTime);
        const now = new Date();
        return !isNaN(pickupDate.getTime()) && pickupDate > now;
      } else if (data.bookingDate && data.bookingTime) {
        const pickupDate = new Date(`${data.bookingDate}T${data.bookingTime}`);
        const now = new Date();
        return !isNaN(pickupDate.getTime()) && pickupDate > now;
      }
      return true;
    },
    {
      message: "Pickup datetime must be in the future",
      path: ["pickupDateTime"],
    }
  )
  .refine(
    (data) => {
      // For round trip, return date and time are required
      if (data.tripType === "round_trip") {
        const hasReturnDateTime =
          data.returnDateTime && data.returnDateTime.trim() !== "";
        const hasReturnDateAndTime =
          data.returnDate &&
          data.returnTime &&
          data.returnDate.trim() !== "" &&
          data.returnTime.trim() !== "";

        // For round trips, we need either the combined field or both separate fields
        if (!hasReturnDateTime && !hasReturnDateAndTime) {
          return false;
        }

        // If we have separate fields but not combined, validate that both are present
        if (!hasReturnDateTime && (data.returnDate || data.returnTime)) {
          return (
            data.returnDate &&
            data.returnTime &&
            data.returnDate.trim() !== "" &&
            data.returnTime.trim() !== ""
          );
        }

        return true;
      }
      return true;
    },
    {
      message: "Return date and time are required for round trips",
      path: ["returnDateTime"],
    }
  )

  .refine(
    (data) => {
      // Validate return datetime is in the future
      if (data.tripType === "round_trip") {
        if (data.returnDateTime) {
          const returnDate = new Date(data.returnDateTime);
          const now = new Date();
          return !isNaN(returnDate.getTime()) && returnDate > now;
        } else if (data.returnDate && data.returnTime) {
          const returnDate = new Date(`${data.returnDate}T${data.returnTime}`);
          const now = new Date();
          return !isNaN(returnDate.getTime()) && returnDate > now;
        }
      }
      return true;
    },
    {
      message: "Return datetime must be in the future",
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
      if (data.tripType === "round_trip") {
        let pickupDate: Date | null = null;
        let returnDate: Date | null = null;

        // Try to get pickup date from combined field
        if (data.pickupDateTime) {
          pickupDate = new Date(data.pickupDateTime);
        } else if (data.bookingDate && data.bookingTime) {
          // Combine separate date and time
          pickupDate = new Date(`${data.bookingDate}T${data.bookingTime}`);
        }

        // Try to get return date from combined field
        if (data.returnDateTime) {
          returnDate = new Date(data.returnDateTime);
        } else if (data.returnDate && data.returnTime) {
          // Combine separate date and time
          returnDate = new Date(`${data.returnDate}T${data.returnTime}`);
        }

        if (
          pickupDate &&
          returnDate &&
          !isNaN(pickupDate.getTime()) &&
          !isNaN(returnDate.getTime())
        ) {
          return returnDate > pickupDate;
        }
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
    // Use timezone-safe date formatting to avoid UTC conversion issues
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Get current time + 15 minutes rounded to nearest 15-minute interval in HH:MM format (24h)
  const getFutureTime = () => {
    if (typeof window === "undefined") return "";
    const now = new Date();
    // Add 15 minutes to current time
    const futureTime = new Date(now.getTime() + 15 * 60000);

    // Round to nearest 15-minute interval
    const minutes = futureTime.getMinutes();
    const roundedMinutes = Math.round(minutes / 15) * 15;

    // Handle hour overflow when minutes round to 60
    let hours = futureTime.getHours();
    let finalMinutes = roundedMinutes;

    if (roundedMinutes === 60) {
      hours += 1;
      finalMinutes = 0;
    }

    // Handle day overflow when hours round to 24
    if (hours === 24) {
      hours = 0;
    }

    return `${String(hours).padStart(2, "0")}:${String(finalMinutes).padStart(2, "0")}`;
  };

  const currentDate = getCurrentDate();
  const currentTime = getFutureTime(); // This will be 15 minutes in the future, rounded to nearest 15-minute interval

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
    // Support both approaches - start with default values
    pickupDateTime: `${currentDate}T${currentTime}`, // Set combined field with default values
    bookingDate: currentDate,
    bookingTime: currentTime,
    returnDateTime: "",
    returnDate: "",
    returnTime: "",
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
