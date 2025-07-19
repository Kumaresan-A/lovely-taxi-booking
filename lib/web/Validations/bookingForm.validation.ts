import { FEATURE_FLAGS } from "@/config/featureFlag.constant";
import { z } from "zod";

const locationSchema = z.object({
  lat: z.number({
    required_error: "Latitude is required",
    invalid_type_error: "Latitude must be a number"
  }),
  lng: z.number({
    required_error: "Longitude is required",
    invalid_type_error: "Longitude must be a number"
  })
});

export const FORM_SCHEMA = z.object({
    id: z.number().optional(),
    customer_name: z.string().min(2, {
      message: "Full name must be at least 2 characters.",
    }),
    customer_phone: z.string().min(10, {
      message: "Please enter a valid 10-digit mobile number.",
    }).max(15, {
      message: "Mobile number is too long.",
    }),
    pickup_location: FEATURE_FLAGS.ENABLE_PLACE_AUTOCOMPLETE
      ? locationSchema.refine(
          (loc) => !isNaN(loc.lat) && !isNaN(loc.lng) && loc.lat !== 0 && loc.lng !== 0,
          { message: "Please select a valid pickup address from the suggestions." }
        )
      : locationSchema,
    pickup_address: z.string().min(2, {
      message: "Pickup address must be at least 2 characters.",
    }),
    dropoff_location: FEATURE_FLAGS.ENABLE_PLACE_AUTOCOMPLETE
      ? locationSchema.refine(
          (loc) => !isNaN(loc.lat) && !isNaN(loc.lng) && loc.lat !== 0 && loc.lng !== 0,
          { message: "Please select a valid dropoff address from the suggestions." }
        )
      : locationSchema,
    dropoff_address: z.string().min(2, {
      message: "Dropoff address must be at least 2 characters.",
    }),
    booking_time: z.string({
      required_error: "Booking time is required.",
    })
    .refine((val) => {
      const date = new Date(val);
      return !isNaN(date.getTime());
    }, {
      message: "Invalid date/time format"
    })
    .refine((val) => {
      const selectedDate = new Date(val);
      const now = new Date();
      return selectedDate > now;
    }, {
      message: "Booking time must be in the future"
    }),
    status: z.string().default('pending'),
    vehicle_type: z.string().optional()
});

export const getFormInitialValue = () => {
  // Get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    if (typeof window === 'undefined') return '';
    const now = new Date();
    return now.toISOString().split('T')[0];
  };

  // Get current time + 5 minutes in HH:MM format (24h)
  const getFutureTime = () => {
    if (typeof window === 'undefined') return '';
    const now = new Date();
    // Add 5 minutes to current time
    const futureTime = new Date(now.getTime() + 5 * 60000);
    const hours = String(futureTime.getHours()).padStart(2, '0');
    const minutes = String(futureTime.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const currentDate = getCurrentDate();
  const currentTime = getFutureTime(); // This will be 5 minutes in the future

  return {
    id: 0,
    customer_name: "",
    customer_phone: "",
    pickup_location: { lat: 0, lng: 0 },
    pickup_address: "",
    dropoff_location: { lat: 0, lng: 0 },
    dropoff_address: "",
    booking_date: currentDate,
    booking_time_only: currentTime,
    booking_time: currentDate && currentTime ? `${currentDate}T${currentTime}` : '',
    status: "pending",
    vehicle_type: ""
  };
}
