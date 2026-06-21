import { desc, eq, sql } from "drizzle-orm";

import type { IBooking } from "../../../src/types/api/bookingApi.types";
import { BOOKING_STATUS } from "../../web/constants/booking.constants";
import { db } from "../db/connection";
import { bookings } from "../db/tables/bookings.table";
import { users } from "../db/tables";

const toPointText = (coords?: { lat: number; lng: number } | null) => {
  if (!coords) return null;
  // Ensure coordinates are numbers and format as WKT POINT(lng lat)
  const lng = Number(coords.lng);
  const lat = Number(coords.lat);
  if (isNaN(lat) || isNaN(lng)) return null;
  return `POINT(${lng} ${lat})`;
};

export const fromPointText = (
  text?: unknown,
): { lat: number; lng: number } | null => {
  if (!text) return null;

  if (typeof text === "string") {
    // Handle string format: POINT(lng lat)
    const match = text.match(/POINT\(([^)]+)\)/);
    if (match) {
      const [lng, lat] = match[1].split(" ").map(Number);
      if (!isNaN(lat) && !isNaN(lng)) {
        return { lat, lng };
      }
    }

    // Handle raw coordinates: lng,lat
    const coords = text.split(",").map(Number);
    if (coords.length === 2 && !coords.some(isNaN)) {
      return { lat: coords[1], lng: coords[0] };
    }
  }

  return null;
};

const parseDateTimeForInsert = (value: unknown): Date | null => {
  if (!value) return null;
  if (value instanceof Date) return value;
  if (typeof value === "string") return new Date(value);
  return null;
};

export const createBooking = async (
  bookingData: Omit<IBooking, "id" | "created_at" | "updated_at">,
) => {
  const insertData = {
    customer_name: bookingData.customer_name,
    customer_phone: bookingData.customer_phone,
    customer_id: bookingData.customer_id,
    pickup_location: toPointText(bookingData.pickup_location),
    pickup_address: bookingData.pickup_address,
    dropoff_location: toPointText(bookingData.dropoff_location),
    dropoff_address: bookingData.dropoff_address,
    pickup_datetime:
      parseDateTimeForInsert(bookingData.pickup_datetime) || new Date(),
    return_datetime: parseDateTimeForInsert(bookingData.return_datetime),
    trip_type: bookingData.trip_type
      ? ["one_way", "round_trip", "hourly"].includes(bookingData.trip_type)
        ? bookingData.trip_type
        : "one_way"
      : "one_way",
    local_hours: bookingData.local_hours ?? null,
    status: Object.values(BOOKING_STATUS).includes(bookingData.status)
      ? (bookingData.status as any)
      : BOOKING_STATUS.PENDING,
    vehicle_type: bookingData.vehicle_type ?? null,
    fare_amount:
      (bookingData.fare_amount as any) ?? (bookingData.price as any) ?? null,
    price: (bookingData.price as any) ?? null,
    distance: bookingData.distance ?? null,
    notes: bookingData.notes ?? null,
    created_at: new Date(),
    updated_at: new Date(),
  };

  try {
    console.log("Inserting booking with data:", {
      ...insertData,
      // Don't log the full location data to keep logs clean
      pickup_location: insertData.pickup_location ? "[POINT_DATA]" : null,
      dropoff_location: insertData.dropoff_location ? "[POINT_DATA]" : null,
    });

    // Insert the booking using Drizzle's query builder with raw SQL for geometry fields
    const [result] = await db.insert(bookings).values({
      ...insertData,
      // Use raw SQL for geometry fields
      pickup_location: sql`ST_GeomFromText(${insertData.pickup_location})`,
      dropoff_location: sql`ST_GeomFromText(${insertData.dropoff_location})`,
    });

    // For MySQL with Drizzle, the result should contain insertId
    const insertedId = result ? (result as any).insertId : null;

    if (!insertedId) {
      throw new Error(
        `Failed to create booking: No insert ID returned from database. Result: ${JSON.stringify(result)}`,
      );
    }
    return { id: insertedId };
  } catch (error: any) {
    console.error("Database insert error:", {
      message: error.message,
      code: error.code,
      sql: error.sql,
      sqlMessage: error.sqlMessage,
      stack: error.stack,
      error: error.toString(),
      errorName: error.name,
      errorStack: error.stack?.split("\n"),
    });

    // Re-throw with more context
    const errorMessage =
      error.sqlMessage || error.message || "Unknown database error";
    throw new Error(`Database insert failed: ${errorMessage}`, {
      cause: error,
    });
  }
};

export const getBookingById = async (id: number): Promise<IBooking | null> => {
  const row = await db.query.bookings.findFirst({ where: eq(bookings.id, id) });
  if (!row) return null;
  return {
    id: row.id,
    customer_id: row.customer_id ?? undefined,
    customer_name: row.customer_name ?? "",
    customer_phone: row.customer_phone ?? "",
    pickup_location: fromPointText(row.pickup_location),
    pickup_address: row.pickup_address ?? "",
    dropoff_location: fromPointText(row.dropoff_location),
    dropoff_address: row.dropoff_address ?? "",
    trip_type: row.trip_type as any,
    pickup_datetime: (row.pickup_datetime as any) ?? undefined,
    return_datetime: (row.return_datetime as any) ?? undefined,
    local_hours: row.local_hours ?? undefined,
    status: row.status as any,
    vehicle_type: row.vehicle_type ?? undefined,
    fare_amount: row.fare_amount ? Number(row.fare_amount) : undefined,
    price: row.price ? Number(row.price) : undefined,
    distance: row.distance ?? undefined,
    notes: row.notes ?? undefined,
    created_at: (row.created_at as any) ?? undefined,
    updated_at: (row.updated_at as any) ?? undefined,
  };
};

export const updateBooking = async (
  id: number,
  bookingData: Partial<IBooking>,
): Promise<boolean> => {
  const updateData: Record<string, any> = {};

  if (bookingData.customer_name !== undefined)
    updateData.customer_name = bookingData.customer_name;
  if (bookingData.customer_phone !== undefined)
    updateData.customer_phone = bookingData.customer_phone;
  if (bookingData.customer_id !== undefined)
    updateData.customer_id = bookingData.customer_id;
  if (bookingData.driver_id !== undefined)
    updateData.driver_id = bookingData.driver_id;
  if (bookingData.pickup_location !== undefined)
    updateData.pickup_location = toPointText(bookingData.pickup_location);
  if (bookingData.pickup_address !== undefined)
    updateData.pickup_address = bookingData.pickup_address;
  if (bookingData.dropoff_location !== undefined)
    updateData.dropoff_location = toPointText(bookingData.dropoff_location);
  if (bookingData.dropoff_address !== undefined)
    updateData.dropoff_address = bookingData.dropoff_address;
  if (bookingData.trip_type !== undefined)
    updateData.trip_type = bookingData.trip_type as any;
  if (bookingData.pickup_datetime !== undefined)
    updateData.pickup_datetime = bookingData.pickup_datetime as any;
  if (bookingData.return_datetime !== undefined)
    updateData.return_datetime = bookingData.return_datetime as any;
  if (bookingData.local_hours !== undefined)
    updateData.local_hours = bookingData.local_hours;
  if (bookingData.status !== undefined)
    updateData.status = bookingData.status as any;
  if (bookingData.vehicle_type !== undefined)
    updateData.vehicle_type = bookingData.vehicle_type;
  if (bookingData.fare_amount !== undefined)
    updateData.fare_amount = bookingData.fare_amount as any;
  if (bookingData.price !== undefined)
    updateData.price = bookingData.price as any;
  if (bookingData.distance !== undefined)
    updateData.distance = bookingData.distance;
  if (bookingData.notes !== undefined) updateData.notes = bookingData.notes;
  // always bump updated_at when updating
  updateData.updated_at = new Date() as any;

  if (Object.keys(updateData).length === 0) return false;

  // Get current booking to check for driver status updates
  const currentBooking = await getBookingById(id);

  const result = await db
    .update(bookings)
    .set(updateData)
    .where(eq(bookings.id, id));

  // Handle driver status updates based on booking changes
  await handleDriverStatusUpdate(currentBooking, bookingData);

  // drizzle returns { rowsAffected } in mysql2 driver
  // @ts-expect-error driver specific
  return Boolean(result?.rowsAffected ?? result);
};

export const deleteBooking = async (id: number): Promise<boolean> => {
  // Get current booking to free up driver if assigned
  const currentBooking = await getBookingById(id);

  const result = await db.delete(bookings).where(eq(bookings.id, id));

  // Free up driver if booking was deleted
  if (currentBooking?.driver_id) {
    await updateDriverStatus(currentBooking.driver_id, "available");
  }

  // @ts-expect-error driver specific
  return Boolean(result?.rowsAffected ?? result);
};

// Helper function to handle driver status updates
const handleDriverStatusUpdate = async (
  currentBooking: IBooking | null,
  bookingData: Partial<IBooking>,
): Promise<void> => {
  if (!currentBooking) return;

  // Handle driver assignment changes
  if (
    bookingData.driver_id !== undefined &&
    bookingData.driver_id !== currentBooking.driver_id
  ) {
    // Free up previous driver
    if (currentBooking.driver_id) {
      await updateDriverStatus(currentBooking.driver_id, "available");
    }

    // Assign new driver if status is being set to assigned
    if (
      bookingData.driver_id &&
      bookingData.status === BOOKING_STATUS.ASSIGNED
    ) {
      await updateDriverStatus(bookingData.driver_id, "on_trip");
    }
  }

  // Handle status changes for existing driver
  if (bookingData.status !== undefined && currentBooking.driver_id) {
    let newDriverStatus: "available" | "on_trip" | "off_duty" = "available";

    switch (bookingData.status) {
      case BOOKING_STATUS.COMPLETED:
      case BOOKING_STATUS.CANCELLED:
      case BOOKING_STATUS.REJECTED:
        newDriverStatus = "available";
        break;
      case BOOKING_STATUS.ASSIGNED:
      case BOOKING_STATUS.IN_PROGRESS:
        newDriverStatus = "on_trip";
        break;
      default:
        newDriverStatus = "available";
    }

    await updateDriverStatus(currentBooking.driver_id, newDriverStatus);
  }
};

// Helper function to update driver status
const updateDriverStatus = async (
  driverId: number,
  status: "available" | "on_trip" | "off_duty",
): Promise<void> => {
  try {
    await db
      .update(users)
      .set({ trip_status: status })
      .where(eq(users.id, driverId));
  } catch (error) {
    console.error(
      `Failed to update driver ${driverId} status to ${status}:`,
      error,
    );
    // Don't throw error to avoid breaking booking operations
  }
};

export const getBookings = async (): Promise<IBooking[]> => {
  const rows = await db
    .select()
    .from(bookings)
    .orderBy(desc(bookings.created_at));
  return rows.map((row) => ({
    id: row.id,
    customer_id: row.customer_id ?? undefined,
    driver_id: row.driver_id ?? undefined,
    customer_name: row.customer_name ?? "",
    customer_phone: row.customer_phone ?? "",
    pickup_location: fromPointText(row.pickup_location),
    pickup_address: row.pickup_address ?? "",
    dropoff_location: fromPointText(row.dropoff_location),
    dropoff_address: row.dropoff_address ?? "",
    trip_type: row.trip_type as any,
    pickup_datetime: (row.pickup_datetime as any) ?? undefined,
    return_datetime: (row.return_datetime as any) ?? undefined,
    local_hours: row.local_hours ?? undefined,
    status: row.status as any,
    vehicle_type: row.vehicle_type ?? undefined,
    fare_amount: row.fare_amount ? Number(row.fare_amount) : undefined,
    price: row.price ? Number(row.price) : undefined,
    distance: row.distance ?? undefined,
    notes: row.notes ?? undefined,
    created_at: (row.created_at as any) ?? undefined,
    updated_at: (row.updated_at as any) ?? undefined,
  }));
};
