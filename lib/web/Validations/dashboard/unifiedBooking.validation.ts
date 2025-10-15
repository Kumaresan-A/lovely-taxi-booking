import { z } from "zod";
import { TRIP_TYPES } from "../../constants/booking.constants";

// Helper function to convert string to number safely
const stringToNumber = (val: string | number | null | undefined) => {
  if (val === null || val === undefined || val === "") return null;
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (trimmed === "") return null;
    const num = parseFloat(trimmed);
    return isNaN(num) ? null : num;
  }
  return null;
};

// Helper to preprocess null values to empty strings
const preprocessNullToString = (val: any) => {
  if (val === null || val === undefined) return "";
  return val;
};

const locationSchema = z.object({
  lat: z
    .union([z.string(), z.number()])
    .transform((val) => {
      if (typeof val === "string") {
        if (val === "" || val === "0") return 0;
        const num = parseFloat(val);
        return isNaN(num) ? 0 : num;
      }
      return val;
    })
    .pipe(
      z.number({
        required_error: "Latitude is required",
        invalid_type_error: "Latitude must be a valid number",
      })
    ),
  lng: z
    .union([z.string(), z.number()])
    .transform((val) => {
      if (typeof val === "string") {
        if (val === "" || val === "0") return 0;
        const num = parseFloat(val);
        return isNaN(num) ? 0 : num;
      }
      return val;
    })
    .pipe(
      z.number({
        required_error: "Longitude is required",
        invalid_type_error: "Longitude must be a valid number",
      })
    ),
});

// Unified schema for both add and edit booking modes
export const UNIFIED_BOOKING_SCHEMA = z
  .object({
    id: z.number().optional(),
    tripType: z.enum(
      [TRIP_TYPES.one_way.id, TRIP_TYPES.round_trip.id, TRIP_TYPES.local.id],
      {
        required_error: "Please select a trip type",
        invalid_type_error: "Please select a valid trip type",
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
    pickupLocation: locationSchema.optional(),
    pickupAddress: z.string().min(2, {
      message: "Pickup address must be at least 2 characters.",
    }),
    dropoffLocation: locationSchema.optional(),
    dropoffAddress: z.string().min(2, {
      message: "Dropoff address must be at least 2 characters.",
    }),
    pickupDateTime: z
      .string({
        required_error: "Pickup date and time is required.",
        invalid_type_error: "Please enter a valid pickup date and time",
      })
      .refine(
        (val) => {
          const date = new Date(val);
          return !isNaN(date.getTime());
        },
        {
          message: "Please enter a valid date and time",
        }
      ),
    returnDateTime: z.string().optional(),
    localHours: z
      .preprocess(preprocessNullToString, z.string())
      .transform((val) => {
        if (val === "") return null;
        const num = parseFloat(val);
        return isNaN(num) ? null : num;
      })
      .pipe(
        z
          .number()
          .min(1, "Local hours must be between 1 and 24 for local trips")
          .max(24, "Local hours must be between 1 and 24 for local trips")
          .optional()
          .nullable()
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
    fareAmount: z
      .preprocess(preprocessNullToString, z.string())
      .transform((val) => {
        if (val === "") return null;
        const num = parseFloat(val);
        return isNaN(num) ? null : num;
      })
      .pipe(
        z
          .number()
          .positive("Fare amount must be a positive number")
          .optional()
          .nullable()
      ),
    price: z
      .preprocess(preprocessNullToString, z.string())
      .transform((val) => {
        if (val === "") return null;
        const num = parseFloat(val);
        return isNaN(num) ? null : num;
      })
      .pipe(
        z
          .number()
          .positive("Price must be a positive number")
          .optional()
          .nullable()
      ),
    distance: z
      .preprocess(preprocessNullToString, z.string())
      .transform((val) => {
        if (val === "") return null;
        const num = parseFloat(val);
        return isNaN(num) ? null : num;
      })
      .pipe(
        z
          .number()
          .positive("Distance must be a positive number")
          .optional()
          .nullable()
      ),
    notes: z.string().optional().nullable(),
  })
  .superRefine((data, ctx) => {
    if (data.tripType === TRIP_TYPES.local.id) {
      if (data.localHours === null || data.localHours === undefined) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Local hours must be between 1 and 24 for local trips",
          path: ["localHours"],
        });
      }
    }
  });

export const getUnifiedBookingFormInitialValue = () => {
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
    customerName: "",
    customerPhone: "",
    pickupLocation: { lat: 0, lng: 0 },
    pickupAddress: "",
    dropoffLocation: { lat: 0, lng: 0 },
    dropoffAddress: "",
    pickupDateTime:
      currentDate && currentTime ? `${currentDate}T${currentTime}` : "",
    returnDateTime: "",
    localHours: "",
    status: "pending",
    vehicleType: "",
    fareAmount: "",
    price: "",
    distance: "",
    notes: "",
  };
};
