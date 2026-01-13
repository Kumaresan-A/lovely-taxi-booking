import { z } from "zod";

import { FEATURE_FLAGS } from "@/config/featureFlag.constant";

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

// Base schema for editing bookings - more flexible than creation
const baseEditBookingSchema = z.object({
  id: z.number().optional(),
  customerId: z.number().int().positive().optional().nullable(),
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
  pickupDateTime: z.string().optional(), // Combined datetime field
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

// Edit booking validation schema - more flexible for updates
export const EDIT_BOOKING_SCHEMA = baseEditBookingSchema
  .extend({
    returnDateTime: z.string().optional(), // Combined datetime field
    returnDate: z.string().optional(), // Separate date field
    returnTime: z.string().optional(), // Separate time field
    localHours: z.number().min(1).max(24).optional().nullable(),
  })
  .refine(
    (data) => {
      // For edit mode, we're more flexible - just ensure basic validation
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
      // For round trip, return date and time are required
      if (data.tripType === "round_trip") {
        const hasReturnDateTime =
          data.returnDateTime && data.returnDateTime.trim() !== "";
        const hasReturnDateAndTime =
          data.returnDate &&
          data.returnTime &&
          data.returnDate.trim() !== "" &&
          data.returnTime.trim() !== "";

        return hasReturnDateTime || hasReturnDateAndTime;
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
  );

// Helper function to convert API booking data to form data
export const convertApiBookingToFormData = (apiBooking: any) => {
  // Parse pickup datetime
  let pickupDateTime = "";
  let bookingDate = "";
  let bookingTime = "";

  if (apiBooking.pickup_datetime) {
    const pickupDate = new Date(apiBooking.pickup_datetime);
    pickupDateTime = pickupDate.toISOString().slice(0, 16); // YYYY-MM-DDTHH:MM format
    bookingDate = pickupDate.toISOString().split("T")[0]; // YYYY-MM-DD format
    bookingTime = pickupDate.toTimeString().slice(0, 5); // HH:MM format
  }

  // Parse return datetime
  let returnDateTime = "";
  let returnDate = "";
  let returnTime = "";

  if (apiBooking.return_datetime) {
    const returnDateObj = new Date(apiBooking.return_datetime);
    returnDateTime = returnDateObj.toISOString().slice(0, 16);
    returnDate = returnDateObj.toISOString().split("T")[0];
    returnTime = returnDateObj.toTimeString().slice(0, 5);
  }

  return {
    id: apiBooking.id,
    customerId: apiBooking.customer_id,
    driverId: apiBooking.driver_id,
    tripType: apiBooking.trip_type,
    customerName: apiBooking.customer_name,
    customerPhone: apiBooking.customer_phone,
    pickupLocation: apiBooking.pickup_location || { lat: 0, lng: 0 },
    pickupAddress: apiBooking.pickup_address,
    dropoffLocation: apiBooking.dropoff_location || { lat: 0, lng: 0 },
    dropoffAddress: apiBooking.dropoff_address,
    pickupDateTime,
    bookingDate,
    bookingTime,
    returnDateTime,
    returnDate,
    returnTime,
    localHours: apiBooking.local_hours,
    status: apiBooking.status,
    vehicleType: apiBooking.vehicle_type,
    distance: apiBooking.distance,
    fareAmount: apiBooking.fare_amount || apiBooking.price,
    notes: apiBooking.notes,
  };
};

// Helper function to convert form data back to API format
export const convertFormDataToApiFormat = (formData: any) => {
  return {
    trip_type: formData.tripType,
    customer_name: formData.customerName,
    customer_phone: formData.customerPhone,
    pickup_location: formData.pickupLocation,
    pickup_address: formData.pickupAddress,
    dropoff_location: formData.dropoffLocation,
    dropoff_address: formData.dropoffAddress,
    pickup_datetime: formData.pickupDateTime,
    return_datetime: formData.returnDateTime,
    local_hours: formData.localHours,
    status: formData.status,
    vehicle_type: formData.vehicleType,
    fare_amount: formData.fareAmount,
    price: formData.fareAmount,
    distance: formData.distance,
    notes: formData.notes,
  };
};
