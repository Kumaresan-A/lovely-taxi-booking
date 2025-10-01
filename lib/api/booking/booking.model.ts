import { desc, eq } from "drizzle-orm";
import { IBooking } from "../../../src/types/api/bookingApi.types";
import { TRIP_TYPES } from "../../web/constants/booking.constants";
import { db } from "../db/connection";
import { bookings } from "../db/tables/bookings.table";

const toPointText = (coords?: { lat: number; lng: number } | null) =>
  coords ? `POINT(${coords.lat} ${coords.lng})` : "";

const fromPointText = (text?: unknown): { lat: number; lng: number } | null => {
  if (text == null) return null;
  const str =
    typeof text === "string"
      ? text
      : (() => {
          try {
            // Handle Buffer or other primitive-like values
            return String(text);
          } catch {
            return "";
          }
        })();
  if (!str) return null;
  // Accept both whitespace and comma separators inside POINT()
  const match = str.match(/POINT\s*\(\s*([-\d\.]+)[,\s]+([-\d\.]+)\s*\)/i);
  if (!match) return null;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
  return { lat, lng };
};

export const createBooking = async (
  bookingData: Omit<IBooking, "id" | "created_at" | "updated_at">
) => {
  const insertData: typeof bookings.$inferInsert = {
    customer_name: bookingData.customer_name ?? null,
    customer_phone: bookingData.customer_phone ?? null,
    customer_id: bookingData.customer_id ?? null,
    pickup_location: toPointText(bookingData.pickup_location),
    pickup_address: bookingData.pickup_address ?? "",
    dropoff_location: toPointText(bookingData.dropoff_location),
    dropoff_address: bookingData.dropoff_address ?? "",
    pickup_datetime: (bookingData.pickup_datetime as any) ?? null,
    return_datetime: (bookingData.return_datetime as any) ?? null,
    trip_type: (bookingData.trip_type as any) ?? TRIP_TYPES.one_way.id,
    local_hours: bookingData.local_hours ?? null,
    status: (bookingData.status as any) ?? "pending",
    vehicle_type: bookingData.vehicle_type ?? null,
    fare_amount:
      (bookingData.fare_amount as any) ?? (bookingData.price as any) ?? null,
    price: (bookingData.price as any) ?? null,
    distance: bookingData.distance ?? null,
    notes: bookingData.notes ?? null,
    created_at: (bookingData as any).created_at ?? (new Date() as any),
    updated_at: (bookingData as any).updated_at ?? (new Date() as any),
  };
  const insertedId = await db
    .insert(bookings)
    .values(insertData)
    .$returningId();
  return { id: insertedId } as any;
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
  bookingData: Partial<IBooking>
): Promise<boolean> => {
  const updateData: Record<string, any> = {};

  if (bookingData.customer_name !== undefined)
    updateData.customer_name = bookingData.customer_name;
  if (bookingData.customer_phone !== undefined)
    updateData.customer_phone = bookingData.customer_phone;
  if (bookingData.customer_id !== undefined)
    updateData.customer_id = bookingData.customer_id;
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

  const result = await db
    .update(bookings)
    .set(updateData)
    .where(eq(bookings.id, id));
  // drizzle returns { rowsAffected } in mysql2 driver
  // @ts-expect-error driver specific
  return Boolean(result?.rowsAffected ?? result);
};

export const deleteBooking = async (id: number): Promise<boolean> => {
  const result = await db.delete(bookings).where(eq(bookings.id, id));
  // @ts-expect-error driver specific
  return Boolean(result?.rowsAffected ?? result);
};

export const getBookings = async (): Promise<IBooking[]> => {
  const rows = await db
    .select()
    .from(bookings)
    .orderBy(desc(bookings.created_at));
  return rows.map((row) => ({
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
  }));
};
