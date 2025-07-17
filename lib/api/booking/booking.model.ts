
import type { IBooking } from '../../../src/types/api/bookingApi.types';
import pool from '../db/connection';

export const createBooking = async (bookingData: Omit<IBooking, 'id' | 'created_at' | 'updated_at'>) => {
  const [result] = await pool.execute(
    `INSERT INTO bookings (
      pickup_location, pickup_address, dropoff_location, dropoff_address,
      booking_time, status, fare_amount, distance, notes,
      customer_name, customer_phone, vehicle_type
    ) VALUES (ST_GeomFromText(?), ?, ST_GeomFromText(?), ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      `POINT(${bookingData.pickup_location.lat} ${bookingData.pickup_location.lng})`,
      bookingData.pickup_address,
      `POINT(${bookingData.dropoff_location.lat} ${bookingData.dropoff_location.lng})`,
      bookingData.dropoff_address,
      bookingData.booking_time || new Date().toISOString(),
      bookingData.status || 'pending',
      bookingData.fare_amount || bookingData.price || 0,
      bookingData.distance || 0,
      bookingData.notes || null,
      bookingData.customer_name || 'Guest',
      bookingData.customer_phone || '0000000000',
      bookingData.vehicle_type || 'standard'
    ]
  );

  const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [(result as any).insertId]);
  return (rows as IBooking[])[0];
};

export const getBookings = async (params: Record<string, any> = {}) => {
  let query = 'SELECT * FROM bookings WHERE 1=1';
  const queryParams: any[] = [];

  if (params.status) {
    query += ' AND status = ?';
    queryParams.push(params.status);
  }

  if (params.customer_phone) {
    query += ' AND customer_phone = ?';
    queryParams.push(params.customer_phone);
  }

  if (params.id) {
    query += ' AND id = ?';
    queryParams.push(Number(params.id));
  }

  query += ' ORDER BY booking_time DESC';

  const [rows] = await pool.query(query, queryParams);
  return rows;
};

export const updateBooking = async (id: number, bookingData: Partial<IBooking>) => {
  const fieldsToUpdate = [];
  const values = [];

  // Handle location updates if present
  if (bookingData.pickup_location) {
    fieldsToUpdate.push('pickup_location = ST_GeomFromText(?)');
    values.push(`POINT(${bookingData.pickup_location.lat} ${bookingData.pickup_location.lng})`);
  }

  if (bookingData.dropoff_location) {
    fieldsToUpdate.push('dropoff_location = ST_GeomFromText(?)');
    values.push(`POINT(${bookingData.dropoff_location.lat} ${bookingData.dropoff_location.lng})`);
  }

  // Handle other fields
  for (const [key, value] of Object.entries(bookingData)) {
    if (value !== undefined && !['pickup_location', 'dropoff_location'].includes(key)) {
      fieldsToUpdate.push(`${key} = ?`);
      values.push(value);
    }
  }

  if (fieldsToUpdate.length === 0) {
    throw new Error('No valid fields to update');
  }

  values.push(id);

  await pool.execute(
    `UPDATE bookings SET ${fieldsToUpdate.join(', ')} WHERE id = ?`,
    values
  );

  const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [id]);
  return (rows as IBooking[])[0];
};

export const deleteBooking = async (id: number) => {
  await pool.execute('DELETE FROM bookings WHERE id = ?', [id]);
  return true;
};
