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
    full_name: z.string().min(2, {
      message: "Full name must be at least 2 characters.",
    }),
    mobile_number: z.string().min(10, {
      message: "Please enter a valid 10-digit mobile number.",
    }).max(15, {
      message: "Mobile number is too long.",
    }),
    pickup_location: locationSchema.refine(
      (loc) => !isNaN(loc.lat) && !isNaN(loc.lng),
      { message: "Valid pickup location coordinates are required" }
    ),
    pickup_address: z.string().min(2, {
      message: "Pickup address must be at least 2 characters.",
    }),
    dropoff_location: locationSchema.refine(
      (loc) => !isNaN(loc.lat) && !isNaN(loc.lng),
      { message: "Valid dropoff location coordinates are required" }
    ),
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

export const FROM_INTIAL_VALUE: z.infer<typeof FORM_SCHEMA> = {
    id: 0,
    full_name: "",
    mobile_number: "",
    pickup_location: { lat: 0, lng: 0 },
    pickup_address: "",
    dropoff_location: { lat: 0, lng: 0 },
    dropoff_address: "",
    booking_time: "",
    status: "pending",
    vehicle_type: ""
};
