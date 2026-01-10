import { FEATURE_FLAGS } from "@/config/featureFlag.constant";
import { z } from "zod";

import { TRIP_TYPES } from "../../constants/booking.constants";

const coerceNumber = (value: unknown) => {
  if (value === null || value === undefined) {
    return value;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") {
      return undefined;
    }

    const parsed = Number(trimmed);
    return Number.isNaN(parsed) ? value : parsed;
  }

  return value;
};

const preprocessCoordinate = (value: unknown) => {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") {
      return 0;
    }

    const parsed = Number(trimmed);
    return Number.isNaN(parsed) ? value : parsed;
  }

  return value;
};

const baseLocationSchema = z.object({
  lat: z.preprocess(
    preprocessCoordinate,
    z.number({
      required_error: "Latitude is required",
      invalid_type_error: "Latitude must be a number",
    })
  ),
  lng: z.preprocess(
    preprocessCoordinate,
    z.number({
      required_error: "Longitude is required",
      invalid_type_error: "Longitude must be a number",
    })
  ),
});

const createLocationSchema = (message: string) =>
  FEATURE_FLAGS.ENABLE_PLACE_AUTOCOMPLETE
    ? baseLocationSchema.refine(
        (loc) =>
          typeof loc.lat === "number" &&
          typeof loc.lng === "number" &&
          !Number.isNaN(loc.lat) &&
          !Number.isNaN(loc.lng) &&
          loc.lat !== 0 &&
          loc.lng !== 0,
        { message }
      )
    : baseLocationSchema;

const optionalPositiveNumberSchema = z.preprocess(
  (value) => {
    if (value === null) return null;
    if (value === undefined || value === "") return undefined;
    if (typeof value === "string" && value.trim() === "") return undefined;
    return coerceNumber(value);
  },
  z.number().positive().optional().nullable()
);

const localHoursSchema = z.preprocess(
  (value) => {
    if (value === undefined || value === "") return undefined;
    if (value === null) return null;
    if (typeof value === "string" && value.trim() === "") return undefined;
    return coerceNumber(value);
  },
  z.number().min(1).max(24).optional().nullable()
);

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
  pickupLocation: createLocationSchema(
    "Please select a valid pickup address from the suggestions."
  ),
  pickupAddress: z.string().min(2, {
    message: "Pickup address must be at least 2 characters.",
  }),
  dropoffLocation: createLocationSchema(
    "Please select a valid dropoff address from the suggestions."
  ),
  dropoffAddress: z.string().min(2, {
    message: "Dropoff address must be at least 2 characters.",
  }),
  pickupDateTime: z.string().optional(),
  bookingDate: z.string().optional(),
  bookingTime: z.string().optional(),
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
  distance: optionalPositiveNumberSchema,
  fareAmount: optionalPositiveNumberSchema,
  price: optionalPositiveNumberSchema,
  notes: z.string().optional().nullable(),
});

const getDateFromParts = (date?: string | null, time?: string | null) => {
  if (!date || !time) return null;
  const parsed = new Date(`${date}T${time}`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export const UNIFIED_BOOKING_SCHEMA = baseBookingSchema
  .extend({
    returnDateTime: z.string().optional(),
    returnDate: z.string().optional(),
    returnTime: z.string().optional(),
    localHours: localHoursSchema,
  })
  .refine(
    (data) => {
      const hasPickupDateTime =
        typeof data.pickupDateTime === "string" &&
        data.pickupDateTime.trim() !== "";
      const hasPickupDateAndTime =
        typeof data.bookingDate === "string" &&
        typeof data.bookingTime === "string" &&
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
      const now = new Date();

      if (data.pickupDateTime) {
        const pickupDate = new Date(data.pickupDateTime);
        return !Number.isNaN(pickupDate.getTime()) && pickupDate > now;
      }

      if (data.bookingDate && data.bookingTime) {
        const pickupDate = getDateFromParts(data.bookingDate, data.bookingTime);
        return pickupDate !== null && pickupDate > now;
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
      if (data.tripType === TRIP_TYPES.round_trip.id) {
        const hasReturnDateTime =
          typeof data.returnDateTime === "string" &&
          data.returnDateTime.trim() !== "";
        const hasReturnDateAndTime =
          typeof data.returnDate === "string" &&
          typeof data.returnTime === "string" &&
          data.returnDate.trim() !== "" &&
          data.returnTime.trim() !== "";

        if (!hasReturnDateTime && !hasReturnDateAndTime) {
          return false;
        }

        if (!hasReturnDateTime && (data.returnDate || data.returnTime)) {
          return (
            typeof data.returnDate === "string" &&
            data.returnDate.trim() !== "" &&
            typeof data.returnTime === "string" &&
            data.returnTime.trim() !== ""
          );
        }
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
      const now = new Date();

      if (data.tripType === TRIP_TYPES.round_trip.id) {
        if (data.returnDateTime) {
          const returnDate = new Date(data.returnDateTime);
          return !Number.isNaN(returnDate.getTime()) && returnDate > now;
        }

        if (data.returnDate && data.returnTime) {
          const returnDate = getDateFromParts(
            data.returnDate,
            data.returnTime
          );
          return returnDate !== null && returnDate > now;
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
      if (data.tripType === TRIP_TYPES.local.id) {
        return (
          typeof data.localHours === "number" &&
          !Number.isNaN(data.localHours) &&
          data.localHours >= 1 &&
          data.localHours <= 24
        );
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
      if (data.tripType === TRIP_TYPES.round_trip.id) {
        let pickupDate: Date | null = null;
        let returnDate: Date | null = null;

        if (data.pickupDateTime) {
          const parsedPickup = new Date(data.pickupDateTime);
          pickupDate = Number.isNaN(parsedPickup.getTime())
            ? null
            : parsedPickup;
        } else if (data.bookingDate && data.bookingTime) {
          pickupDate = getDateFromParts(data.bookingDate, data.bookingTime);
        }

        if (data.returnDateTime) {
          const parsedReturn = new Date(data.returnDateTime);
          returnDate = Number.isNaN(parsedReturn.getTime())
            ? null
            : parsedReturn;
        } else if (data.returnDate && data.returnTime) {
          returnDate = getDateFromParts(data.returnDate, data.returnTime);
        }

        if (pickupDate && returnDate) {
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

export const getUnifiedBookingFormInitialValue = () => {
  const getCurrentDate = () => {
    if (typeof window === "undefined") return "";
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const getFutureTime = () => {
    if (typeof window === "undefined") return "";
    const now = new Date();
    const futureTime = new Date(now.getTime() + 15 * 60000);
    const minutes = futureTime.getMinutes();
    const roundedMinutes = Math.round(minutes / 15) * 15;

    let hours = futureTime.getHours();
    let finalMinutes = roundedMinutes;

    if (roundedMinutes === 60) {
      hours += 1;
      finalMinutes = 0;
    }

    if (hours === 24) {
      hours = 0;
    }

    return `${String(hours).padStart(2, "0")}:${String(finalMinutes).padStart(
      2,
      "0"
    )}`;
  };

  const currentDate = getCurrentDate();
  const currentTime = getFutureTime();

  return {
    id: 0,
    customerId: undefined,
    driverId: undefined,
    tripType: TRIP_TYPES.one_way.id,
    customerName: "",
    customerPhone: "",
    pickupLocation: { lat: 0, lng: 0 },
    pickupAddress: "",
    dropoffLocation: { lat: 0, lng: 0 },
    dropoffAddress: "",
    pickupDateTime:
      currentDate && currentTime ? `${currentDate}T${currentTime}` : "",
    bookingDate: currentDate,
    bookingTime: currentTime,
    returnDateTime: "",
    returnDate: "",
    returnTime: "",
    localHours: undefined,
    status: "pending",
    vehicleType: "",
    distance: undefined,
    fareAmount: undefined,
    price: undefined,
    notes: "",
  };
};
