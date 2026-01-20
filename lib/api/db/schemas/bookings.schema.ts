import { z } from "zod";

import { TRIP_TYPES } from "../../../web/constants/booking.constants";

// Base schema for booking validation
export const bookingSchema = z.object({
  id: z.number().int().optional(),
  customerId: z.number().int().positive().optional(),
  driverId: z.number().int().positive().optional().nullable(),
  tripType: z
    .enum([
      TRIP_TYPES.one_way.id,
      TRIP_TYPES.round_trip.id,
      TRIP_TYPES.local.id,
    ])
    .default(TRIP_TYPES.one_way.id),
  customerName: z.string().min(2, "Customer name is required"),
  customerPhone: z.string().min(10, "Valid phone number is required"),
  pickupLocation: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  pickupAddress: z.string().min(1, "Pickup address is required"),
  dropoffLocation: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  dropoffAddress: z.string().min(1, "Dropoff address is required"),
  returnDate: z.string().optional().nullable(),
  returnTime: z.string().optional().nullable(),
  localHours: z
    .number()
    .int()
    .min(1, "Local hours must be at least 1")
    .max(24, "Local hours cannot exceed 24")
    .optional()
    .nullable(),
  bookingDate: z.string().min(1, "Booking date is required"),
  bookingTime: z.string().min(1, "Booking time is required"),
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
  vehicleType: z.string().optional().nullable(),
  fareAmount: z.number().positive().optional().nullable(),
  price: z.number().positive().optional().nullable(),
  distance: z.number().positive().optional().nullable(),
  notes: z.string().optional().nullable(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Schema for creating a new booking
export const insertBookingSchema = bookingSchema.pick({
  customerId: true,
  tripType: true,
  customerName: true,
  customerPhone: true,
  pickupLocation: true,
  pickupAddress: true,
  dropoffLocation: true,
  dropoffAddress: true,
  returnDate: true,
  returnTime: true,
  localHours: true,
  bookingDate: true,
  bookingTime: true,
  status: true,
  vehicleType: true,
  fareAmount: true,
  price: true,
  distance: true,
  notes: true,
});

export type NewBooking = z.infer<typeof bookingSchema>;

// Schema for selecting a booking
export const selectBookingSchema = bookingSchema.pick({
  id: true,
  customerId: true,
  driverId: true,
  tripType: true,
  customerName: true,
  customerPhone: true,
  pickupLocation: true,
  pickupAddress: true,
  dropoffLocation: true,
  dropoffAddress: true,
  returnDate: true,
  returnTime: true,
  localHours: true,
  bookingDate: true,
  bookingTime: true,
  status: true,
  vehicleType: true,
  fareAmount: true,
  price: true,
  distance: true,
  notes: true,
  createdAt: true,
  updatedAt: true,
});

// Schema for updating a booking
export const updateBookingSchema = bookingSchema.partial().pick({
  driverId: true,
  tripType: true,
  returnDate: true,
  returnTime: true,
  localHours: true,
  bookingDate: true,
  status: true,
  vehicleType: true,
  fareAmount: true,
  price: true,
  distance: true,
  notes: true,
});

export type Booking = z.infer<typeof selectBookingSchema>;
