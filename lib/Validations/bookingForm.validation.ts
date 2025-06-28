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
    }),
    status: z.string().default('pending'),
    vehicle_type: z.string().optional()
});

export const FROM_INTIAL_VALUE: z.infer<typeof FORM_SCHEMA> = {
    id: 0,
    pickup_location: { lat: 0, lng: 0 },
    pickup_address: "",
    dropoff_location: { lat: 0, lng: 0 },
    dropoff_address: "",
    booking_time: "",
    status: "pending",
    vehicle_type: ""
};
