import { IBooking } from "../../../src/types/api/bookingApi.types";
import { TRIP_TYPES } from "../../web/constants/booking.constants";
import { pool } from "../db/connection";

export const createBooking = async (
  bookingData: Omit<IBooking, "id" | "created_at" | "updated_at">
) => {
  const [result] = await pool.execute(
    `INSERT INTO bookings (
      customer_name, customer_phone, pickup_location, pickup_address,
      dropoff_location, dropoff_address, pickup_datetime, return_datetime,
      trip_type, local_hours, status,
      vehicle_type, fare_amount, price, distance, notes
    ) VALUES (?, ?, ST_GeomFromText(?), ?, ST_GeomFromText(?), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      bookingData.customer_name ?? null,
      bookingData.customer_phone ?? null,
      `POINT(${bookingData.pickup_location?.lat} ${bookingData.pickup_location?.lng})`,
      bookingData.pickup_address ?? null,
      `POINT(${bookingData.dropoff_location?.lat} ${bookingData.dropoff_location?.lng})`,
      bookingData.dropoff_address ?? null,
      bookingData.pickup_datetime || null,
      bookingData.return_datetime || null,
      bookingData.trip_type ?? TRIP_TYPES.one_way.id,
      bookingData.local_hours ?? null,
      bookingData.status ?? "pending",
      bookingData.vehicle_type ?? null,
      bookingData.fare_amount ?? null,
      bookingData.price ?? null,
      bookingData.distance ?? null,
      bookingData.notes ?? null,
    ]
  );

  return result;
};

export const getBookingById = async (id: number): Promise<IBooking | null> => {
  const [rows] = await pool.execute(
    `SELECT
      id, customer_id, customer_name, customer_phone,
      ST_X(pickup_location) as pickup_lat, ST_Y(pickup_location) as pickup_lng,
      pickup_address, ST_X(dropoff_location) as dropoff_lat, ST_Y(dropoff_location) as dropoff_lng,
      dropoff_address, pickup_datetime, return_datetime, trip_type, local_hours,
      status, vehicle_type,
      fare_amount, price, distance, notes, created_at, updated_at
    FROM bookings WHERE id = ?`,
    [id]
  );

  const row = (rows as any[])[0];
  if (!row) return null;

  return {
    id: row.id,
    customer_id: row.customer_id,
    customer_name: row.customer_name,
    customer_phone: row.customer_phone,
    pickup_location:
      row.pickup_lat && row.pickup_lng
        ? { lat: row.pickup_lat, lng: row.pickup_lng }
        : null,
    pickup_address: row.pickup_address,
    dropoff_location:
      row.dropoff_lat && row.dropoff_lng
        ? { lat: row.dropoff_lat, lng: row.dropoff_lng }
        : null,
    dropoff_address: row.dropoff_address,
    trip_type: row.trip_type,
    pickup_datetime: row.pickup_datetime,
    return_datetime: row.return_datetime,
    local_hours: row.local_hours,
    status: row.status,
    vehicle_type: row.vehicle_type,
    fare_amount: row.fare_amount,
    price: row.price,
    distance: row.distance,
    notes: row.notes,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
};

export const updateBooking = async (
  id: number,
  bookingData: Partial<IBooking>
): Promise<boolean> => {
  const updateFields: string[] = [];
  const updateValues: any[] = [];

  if (bookingData.customer_name !== undefined) {
    updateFields.push("customer_name = ?");
    updateValues.push(bookingData.customer_name);
  }
  if (bookingData.customer_phone !== undefined) {
    updateFields.push("customer_phone = ?");
    updateValues.push(bookingData.customer_phone);
  }
  if (bookingData.pickup_location !== undefined) {
    updateFields.push("pickup_location = ST_GeomFromText(?)");
    updateValues.push(
      `POINT(${bookingData.pickup_location?.lat} ${bookingData.pickup_location?.lng})`
    );
  }
  if (bookingData.pickup_address !== undefined) {
    updateFields.push("pickup_address = ?");
    updateValues.push(bookingData.pickup_address);
  }
  if (bookingData.dropoff_location !== undefined) {
    updateFields.push("dropoff_location = ST_GeomFromText(?)");
    updateValues.push(
      `POINT(${bookingData.dropoff_location?.lat} ${bookingData.dropoff_location?.lng})`
    );
  }
  if (bookingData.dropoff_address !== undefined) {
    updateFields.push("dropoff_address = ?");
    updateValues.push(bookingData.dropoff_address);
  }
  if (bookingData.trip_type !== undefined) {
    updateFields.push("trip_type = ?");
    updateValues.push(bookingData.trip_type);
  }
  if (bookingData.pickup_datetime !== undefined) {
    updateFields.push("pickup_datetime = ?");
    updateValues.push(bookingData.pickup_datetime);
  }
  if (bookingData.return_datetime !== undefined) {
    updateFields.push("return_datetime = ?");
    updateValues.push(bookingData.return_datetime);
  }
  if (bookingData.local_hours !== undefined) {
    updateFields.push("local_hours = ?");
    updateValues.push(bookingData.local_hours);
  }
  if (bookingData.status !== undefined) {
    updateFields.push("status = ?");
    updateValues.push(bookingData.status);
  }
  if (bookingData.vehicle_type !== undefined) {
    updateFields.push("vehicle_type = ?");
    updateValues.push(bookingData.vehicle_type);
  }
  if (bookingData.fare_amount !== undefined) {
    updateFields.push("fare_amount = ?");
    updateValues.push(bookingData.fare_amount);
  }
  if (bookingData.price !== undefined) {
    updateFields.push("price = ?");
    updateValues.push(bookingData.price);
  }
  if (bookingData.distance !== undefined) {
    updateFields.push("distance = ?");
    updateValues.push(bookingData.distance);
  }
  if (bookingData.notes !== undefined) {
    updateFields.push("notes = ?");
    updateValues.push(bookingData.notes);
  }

  if (updateFields.length === 0) return false;

  updateValues.push(id);
  const [result] = await pool.execute(
    `UPDATE bookings SET ${updateFields.join(", ")} WHERE id = ?`,
    updateValues
  );

  return (result as any).affectedRows > 0;
};

export const deleteBooking = async (id: number): Promise<boolean> => {
  const [result] = await pool.execute("DELETE FROM bookings WHERE id = ?", [
    id,
  ]);
  return (result as any).affectedRows > 0;
};

export const getBookings = async (): Promise<IBooking[]> => {
  const [rows] = await pool.execute(
    `SELECT
      id, customer_id, customer_name, customer_phone,
      ST_X(pickup_location) as pickup_lat, ST_Y(pickup_location) as pickup_lng,
      pickup_address, ST_X(dropoff_location) as dropoff_lat, ST_Y(dropoff_location) as dropoff_lng,
      dropoff_address, pickup_datetime, return_datetime, trip_type, local_hours,
      status, vehicle_type,
      fare_amount, price, distance, notes, created_at, updated_at
    FROM bookings ORDER BY created_at DESC`
  );

  return (rows as any[]).map((row) => ({
    id: row.id,
    customer_id: row.customer_id,
    customer_name: row.customer_name,
    customer_phone: row.customer_phone,
    pickup_location:
      row.pickup_lat && row.pickup_lng
        ? { lat: row.pickup_lat, lng: row.pickup_lng }
        : null,
    pickup_address: row.pickup_address,
    dropoff_location:
      row.dropoff_lat && row.dropoff_lng
        ? { lat: row.dropoff_lat, lng: row.dropoff_lng }
        : null,
    dropoff_address: row.dropoff_address,
    trip_type: row.trip_type,
    pickup_datetime: row.pickup_datetime,
    return_datetime: row.return_datetime,
    local_hours: row.local_hours,
    status: row.status,
    vehicle_type: row.vehicle_type,
    fare_amount: row.fare_amount,
    price: row.price,
    distance: row.distance,
    notes: row.notes,
    created_at: row.created_at,
    updated_at: row.updated_at,
  }));
};
