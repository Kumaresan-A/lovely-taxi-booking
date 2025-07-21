import { z } from 'zod';

// Base schema for booking validation
export const bookingSchema = z.object({
  id: z.number().int().optional(),
  customerId: z.number().int().positive(),
  driverId: z.number().int().positive().optional().nullable(),
  pickupLocation: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  pickupAddress: z.string().min(1, 'Pickup address is required'),
  dropoffLocation: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  dropoffAddress: z.string().min(1, 'Dropoff address is required'),
  bookingTime: z.date(),
  status: z.enum(['pending', 'assigned', 'in_progress', 'completed', 'cancelled', 'rejected']).default('pending'),
  fareAmount: z.number().positive().optional(),
  distance: z.number().positive().optional(),
  notes: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Schema for creating a new booking
export const insertBookingSchema = bookingSchema.pick({
  customerId: true,
  pickupLocation: true,
  pickupAddress: true,
  dropoffLocation: true,
  dropoffAddress: true,
  bookingTime: true,
  notes: true,
  distance: true,
});

export type NewBooking = z.infer<typeof bookingSchema>;

// Schema for selecting a booking
export const selectBookingSchema = bookingSchema.pick({
  id: true,
  customerId: true,
  driverId: true,
  pickupLocation: true,
  pickupAddress: true,
  dropoffLocation: true,
  dropoffAddress: true,
  bookingTime: true,
  status: true,
  fareAmount: true,
  distance: true,
  notes: true,
  createdAt: true,
  updatedAt: true,
});

// Schema for updating a booking
export const updateBookingSchema = bookingSchema.partial().pick({
  driverId: true,
  status: true,
  fareAmount: true,
  notes: true,
});

export type Booking = z.infer<typeof selectBookingSchema>;
