import { IBooking } from "../../../src/types/api/bookingApi.types";
import { TRIP_TYPES } from "../../web/constants/booking.constants";
import {
  createBooking,
  deleteBooking,
  getBookingById,
  getBookings,
  updateBooking,
} from "./booking.model";

export async function createBookingFromApi(
  requestData: IBooking
): Promise<IBooking> {
  // Validate required fields
  const requiredFields: (keyof IBooking)[] = [
    "trip_type",
    "customer_name",
    "customer_phone",
    "pickup_location",
    "pickup_address",
    "dropoff_location",
    "dropoff_address",
    "pickup_datetime",
    "status",
  ];

  // Check for missing required fields
  for (const field of requiredFields) {
    if (!requestData[field]) {
      throw new Error(`${field} is required`);
    }
  }

  // Additional validation for trip-specific fields
  if (requestData.trip_type === "round_trip") {
    if (!requestData.return_datetime) {
      throw new Error("Return datetime is required for round trips");
    }
  }

  if (requestData.trip_type === "local") {
    if (
      !requestData.local_hours ||
      requestData.local_hours < 1 ||
      requestData.local_hours > 24
    ) {
      throw new Error("Local hours must be between 1 and 24 for local trips");
    }
  }

  // Prepare booking data for model
  const bookingData = {
    trip_type: requestData.trip_type || TRIP_TYPES.one_way.id,
    customer_name: requestData.customer_name,
    customer_phone: requestData.customer_phone,
    pickup_location: requestData.pickup_location,
    pickup_address: requestData.pickup_address,
    dropoff_location: requestData.dropoff_location,
    dropoff_address: requestData.dropoff_address,
    pickup_datetime: requestData.pickup_datetime,
    return_datetime: requestData.return_datetime,
    local_hours: requestData.local_hours,
    status: requestData.status,
    vehicle_type: requestData.vehicle_type,
    fare_amount: requestData.fare_amount,
    price: requestData.price,
    distance: requestData.distance,
    notes: requestData.notes,
  };

  try {
    const result = await createBooking(bookingData);
    const insertId = (result as any).insertId;

    if (insertId) {
      const createdBooking = await getBookingById(insertId);
      if (createdBooking) {
        return createdBooking;
      }
    }

    throw new Error("Failed to create booking");
  } catch (error) {
    console.error("Error creating booking:", error);
    throw error;
  }
}

export async function getBookingByIdFromApi(
  id: number
): Promise<IBooking | null> {
  try {
    return await getBookingById(id);
  } catch (error) {
    console.error("Error getting booking by ID:", error);
    throw error;
  }
}

export async function updateBookingFromApi(
  id: number,
  requestData: Partial<IBooking>
): Promise<IBooking | null> {
  try {
    const success = await updateBooking(id, requestData);
    if (success) {
      return await getBookingById(id);
    }
    return null;
  } catch (error) {
    console.error("Error updating booking:", error);
    throw error;
  }
}

export async function deleteBookingFromApi(id: number): Promise<boolean> {
  try {
    return await deleteBooking(id);
  } catch (error) {
    console.error("Error deleting booking:", error);
    throw error;
  }
}

export async function getBookingsFromApi(): Promise<IBooking[]> {
  try {
    return await getBookings();
  } catch (error) {
    console.error("Error getting bookings:", error);
    throw error;
  }
}
