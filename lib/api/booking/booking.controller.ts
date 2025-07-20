import { IBooking } from '@/src/types/api/bookingApi.types';
import { NextApiRequest, NextApiResponse } from 'next';
import { createBooking as createBookingModel, deleteBooking, getBookings, updateBooking } from './booking.model';

type CreateBookingData = Omit<IBooking, 'id' | 'created_at' | 'updated_at'>;
type UpdateBookingData = Partial<Omit<IBooking, 'id' | 'created_at' | 'updated_at'>>;

export const validateBookingInput = (bookingData: Omit<IBooking, 'id' | 'created_at' | 'updated_at'>) => {
  if (!bookingData.pickup_location || !bookingData.dropoff_location) {
    const error = new Error('Pickup and dropoff locations are required');
    (error as any).status = 400;
    throw error;
  }

  function isNil(value: any) {
    return value === undefined || value === null;
  }
  if (
    isNil(bookingData.pickup_location.lat) ||
    isNil(bookingData.pickup_location.lng) ||
    isNil(bookingData.dropoff_location.lat) ||
    isNil(bookingData.dropoff_location.lng)
  ) {
    const error = new Error('Both latitude and longitude are required for locations');
    (error as any).status = 400;
    throw error;
  }

  if (bookingData.customer_phone && !/^\d{10,15}$/.test(bookingData.customer_phone)) {
    const error = new Error('Invalid phone number format. Please enter 10-15 digits');
    (error as any).status = 400;
    throw error;
  }

  if (bookingData.fare_amount && bookingData.fare_amount < 0) {
    const error = new Error('Fare amount cannot be negative');
    (error as any).status = 400;
    throw error;
  }

  if (bookingData.distance && bookingData.distance < 0) {
    const error = new Error('Distance cannot be negative');
    (error as any).status = 400;
    throw error;
  }
};

// API-focused controller for bookings
export async function createBookingFromApi(requestData: IBooking): Promise<IBooking> {
  // Validate required fields
  const requiredFields: (keyof IBooking)[] = [
    'pickup_location',
    'pickup_address',
    'dropoff_location',
    'dropoff_address',
    'booking_time',
    'status'
  ];
  const missingFields: string[] = requiredFields.filter(field => !requestData[field]);

  // Additional type checks for location objects
  if (requestData.pickup_location && (typeof requestData.pickup_location.lat !== 'number' || typeof requestData.pickup_location.lng !== 'number')) {
    missingFields.push('pickup_location (lat/lng)');
  }
  if (requestData.dropoff_location && (typeof requestData.dropoff_location.lat !== 'number' || typeof requestData.dropoff_location.lng !== 'number')) {
    missingFields.push('dropoff_location (lat/lng)');
  }
  if (missingFields.length > 0) {
    const error = new Error(`Missing or invalid required fields: ${missingFields.join(', ')}`);
    (error as any).status = 400;
    throw error;
  }
  // Parse and validate the date and time
  let bookingTime: Date;
  try {
    bookingTime = new Date(requestData.booking_time);
    if (typeof requestData.booking_time === 'string' && requestData.booking_time.includes(':')) {
      const [hours, minutes] = requestData.booking_time.split(':');
      bookingTime.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);
    }
    if (bookingTime < new Date()) {
      const error = new Error('Booking time must be in the future');
      (error as any).status = 400;
      throw error;
    }
  } catch {
    const error = new Error('Invalid date or time format');
    (error as any).status = 400;
    throw error;
  }
  // Prepare booking data for model
  const bookingData = {
    customer_name: requestData.customer_name,
    customer_phone: requestData.customer_phone,
    pickup_location: requestData.pickup_location,
    pickup_address: requestData.pickup_address,
    dropoff_location: requestData.dropoff_location,
    dropoff_address: requestData.dropoff_address,
    booking_time: requestData.booking_time,
    status: requestData.status,
    vehicle_type: requestData.vehicle_type,
    fare_amount: requestData.fare_amount,
    price: requestData.price,
    distance: requestData.distance,
    notes: requestData.notes,
  };

  // Use existing validation for additional checks
  validateBookingInput(bookingData);
  // Call the model for DB operation
  return await createBookingModel(bookingData);
}

// GET bookings controller
export async function getBookingsFromApi(params: Record<string, any> = {}): Promise<IBooking[]> {
  // You may add any param validation here if needed
  // For now, just call the model
  return await getBookings(params) as IBooking[];
}

// UPDATE booking controller
export async function updateBookingFromApi(id: number, updateData: any): Promise<IBooking> {
  if (!id || isNaN(Number(id))) {
    const error = new Error('Booking ID is required');
    (error as any).status = 400;
    throw error;
  }
  // Optionally validate updateData fields here
  // If updating locations, validate them
  if (updateData.pickup_location || updateData.dropoff_location) {
    // You may want to fetch the current booking for full validation
    // For now, just check lat/lng shape
    if (updateData.pickup_location && (typeof updateData.pickup_location.lat !== 'number' || typeof updateData.pickup_location.lng !== 'number')) {
      const error = new Error('pickup_location (lat/lng) must be numbers');
      (error as any).status = 400;
      throw error;
    }
    if (updateData.dropoff_location && (typeof updateData.dropoff_location.lat !== 'number' || typeof updateData.dropoff_location.lng !== 'number')) {
      const error = new Error('dropoff_location (lat/lng) must be numbers');
      (error as any).status = 400;
      throw error;
    }
  }
  // Call the model
  return await updateBooking(Number(id), updateData);
}

// DELETE booking controller
export async function deleteBookingFromApi(id: number): Promise<void> {
  if (!id || isNaN(Number(id))) {
    const error = new Error('Booking ID is required');
    (error as any).status = 400;
    throw error;
  }
  await deleteBooking(Number(id));
}

export const createBooking = async (bookingData: CreateBookingData): Promise<IBooking> => {
  try {
    validateBookingInput(bookingData);
    return await createBookingModel(bookingData);
  } catch (error) {
    // Re-throw the error to be handled by the API route
    throw error;
  }
};

export const getBookingsList = async (filters: Record<string, any> = {}): Promise<IBooking[]> => {
  try {
    const result = await getBookings(filters);
    // Convert database result to IBooking[]
    const bookings: IBooking[] = [];

    if (Array.isArray(result)) {
      result.forEach(item => {
        if ('id' in item) { // Basic check if it looks like a booking
          bookings.push(item as unknown as IBooking);
        }
      });
    } else if (result && 'id' in result) {
      bookings.push(result as unknown as IBooking);
    }

    return bookings;
  } catch (error) {
    console.error('Error fetching bookings:', error);
    const err = new Error('Failed to fetch bookings');
    (err as any).status = 500;
    throw err;
  }
};

export const updateBookingEntry = async (id: number, updateData: UpdateBookingData): Promise<IBooking> => {
  try {
    if (!id || isNaN(Number(id))) {
      const error = new Error('Valid booking ID is required');
      (error as any).status = 400;
      throw error;
    }

    // If updating locations, validate them
    if (updateData.pickup_location || updateData.dropoff_location) {
      const bookings = await getBookingsList({ id: Number(id) });
    const currentBooking = bookings[0];
      if (!currentBooking) {
        const error = new Error('Booking not found');
        (error as any).status = 404;
        throw error;
      }
      const dataToValidate = { ...currentBooking, ...updateData };
      validateBookingInput(dataToValidate as Omit<IBooking, 'id' | 'created_at' | 'updated_at'>);
    }

    return await updateBooking(Number(id), updateData);
  } catch (error) {
    // Re-throw the error to be handled by the API route
    throw error;
  }
};

export const removeBooking = async (id: number): Promise<void> => {
  try {
    if (!id || isNaN(Number(id))) {
      const error = new Error('Valid booking ID is required');
      (error as any).status = 400;
      throw error;
    }

    const deleted = await deleteBooking(Number(id));
    if (!deleted) {
      const error = new Error('Booking not found');
      (error as any).status = 404;
      throw error;
    }
  } catch (error) {
    console.error('Error deleting booking:', error);
    const err = new Error('Failed to delete booking');
    (err as any).status = 500;
    throw err;
  }
};

export const createBookingController = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const bookingData = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const createdBooking = await createBooking(bookingData);
    return res.status(201).json(createdBooking);
  } catch (error) {
    const status = (error as any).status || 500;
    const message = error instanceof Error ? error.message : 'An unknown error occurred';
    return res.status(status).json({ error: message });
  }
};

export const getBookingsController = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const query = req.query || {};
    const bookings = await getBookingsList(query);
    return res.json(bookings);
  } catch (error) {
    const status = (error as any).status || 500;
    const message = error instanceof Error ? error.message : 'An unknown error occurred';
    return res.status(status).json({ error: message });
  }
};

export const updateBookingController = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { id } = req.query;
    const updateData = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const updatedBooking = await updateBookingEntry(Number(id), updateData);
    return res.json(updatedBooking);
  } catch (error) {
    const status = (error as any).status || 500;
    const message = error instanceof Error ? error.message : 'An unknown error occurred';
    return res.status(status).json({ error: message });
  }
};

export const deleteBookingController = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { id } = req.query;
    if (!id || Array.isArray(id)) {
      return res.status(400).json({ error: 'Invalid booking ID' });
    }
    await removeBooking(Number(id));
    res.status(204).end();
  } catch (error) {
    const status = (error as any).status || 500;
    const message = error instanceof Error ? error.message : 'An unknown error occurred';
    return res.status(status).json({ error: message });
  }
};
